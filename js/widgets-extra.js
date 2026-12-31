/* Amalia's Magic Math Kingdom — Tactile Interactive Mechanics Library (v16) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  // ---- REUSABLE BIG NUMPAD (>=72px buttons, >=28px digits) ----
  function mountInlineNumPad(container, opts) {
    const o = opts || {};
    let val = "";
    const maxLen = o.maxLen || 5;
    const prefix = o.prefix || "";
    const suffix = o.suffix || "";
    const allowColon = !!o.allowColon;

    function draw() {
      const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", allowColon ? ":" : "C", "0", "⌫"];
      container.innerHTML =
        '<div class="max-w-sm mx-auto space-y-3">' +
          '<div class="flex items-center justify-center gap-2 bg-purple-50 border-3 border-purple-300 rounded-2xl py-3 px-4">' +
            '<span class="font-display font-bold text-3xl sm:text-4xl text-purple-950 tracking-wide" id="np-display" style="font-size:2rem">' +
              (val ? (prefix + val + suffix) : '<span class="text-purple-300">' + prefix + '?' + suffix + '</span>') +
            '</span>' +
          '</div>' +
          '<div class="grid grid-cols-3 gap-2">' +
            keys.map((k) =>
              '<button type="button" class="np-key min-h-[72px] min-w-[72px] rounded-2xl font-display font-bold text-3xl border-2 shadow-sm transition-transform active:scale-95 ' +
              (k === "⌫" || k === "C" ? 'bg-amber-100 border-amber-300 text-amber-950' : 'bg-white border-purple-200 text-purple-950') +
              '" data-k="' + k + '">' + k + '</button>'
            ).join("") +
          '</div>' +
          '<button type="button" id="np-submit" class="btn-magic w-full min-h-[72px] bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">' + (o.cta || "Check ✓") + '</button>' +
        '</div>';

      container.querySelectorAll(".np-key").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.k;
        if (k === "C") val = "";
        else if (k === "⌫") val = val.slice(0, -1);
        else if (val.length < maxLen) val += k;
        if (o.onPlaySfx) o.onPlaySfx("pop");
        draw();
      }));

      container.querySelector("#np-submit").addEventListener("click", () => {
        if (!val) { if (o.onEmpty) o.onEmpty(); return; }
        if (o.onSubmit) o.onSubmit(val);
      });
    }
    draw();
  }

  function mountNumPad(container, q, api) {
    container.innerHTML =
      '<div class="space-y-4">' +
        (q.visualHtml || "") +
        '<div id="np-host"></div>' +
      '</div>';
    if (Art) Art.wireCPAInteractions(container, api);
    mountInlineNumPad(container.querySelector("#np-host"), {
      prefix: q.prefix || "",
      suffix: q.suffix || "",
      allowColon: !!q.allowColon,
      maxLen: q.maxLen || 5,
      cta: q.cta || "Check ✓",
      onPlaySfx: (s) => api.playSfx(s),
      onEmpty: () => api.softWrong("Type your answer on the keypad!"),
      onSubmit: (v) => {
        const cleanAns = String(q.answer).replace(/[^0-9:]/g, "");
        const ok = typeof q.validate === "function" ? q.validate(v) : (v === String(q.answer) || v === cleanAns);
        if (ok) api.pass("Awesome! " + (q.prefix || "") + v + (q.suffix || "") + " is right!");
        else api.softWrong();
      }
    });
  }

  // ---- 1. FLAGSHIP CPA SINGAPORE BAR MODEL (Crystal Tower L4 & Story Bars) ----
  function mountSingaporeBarCPA(container, q, api) {
    const itemId = q.itemId || "crystal";
    const blueItem = q.blueItem || "crystal-blue";
    const pinkItem = q.pinkItem || "crystal-pink";
    let barBuilt = false;
    let bluePlaced = false;
    let pinkPlaced = false;

    function draw() {
      const sceneHtml =
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          Art.renderCPAQuantity(blueItem, q.partA, {
            label: q.labelA || "Blue Box",
            boxClass: "bg-sky-50 border-sky-300",
            badgeClass: "bg-sky-600 text-white"
          }) +
          (q.findPart
            ? '<div class="cpa-box rounded-3xl border-2 border-dashed border-pink-400 bg-pink-50/70 p-4 flex flex-col items-center justify-center gap-2">' +
                '<div class="font-display font-bold text-lg text-pink-900">' + (q.labelB || "Pink Box") + '</div>' +
                '<div class="flex items-center gap-2">' + Art.icon(pinkItem, 44) + '<span class="font-display font-bold text-4xl text-pink-700">?</span></div>' +
                '<div class="font-display font-bold text-base text-purple-800 bg-white px-3 py-1 rounded-full border border-purple-200">Total: ' + q.whole + '</div>' +
              '</div>'
            : Art.renderCPAQuantity(pinkItem, q.partB, {
                label: q.labelB || "Pink Box",
                boxClass: "bg-pink-50 border-pink-300",
                badgeClass: "bg-pink-600 text-white"
              })) +
        '</div>';

      const wA = Math.max(25, Math.min(75, Math.round((q.partA / q.whole) * 100)));
      const wB = 100 - wA;

      const barHtml =
        '<div class="bg-white rounded-3xl border-2 border-purple-200 p-4 space-y-3">' +
          '<div class="text-center font-display font-bold text-xl text-purple-900">Total: ' + (q.findPart ? q.whole : (barBuilt ? "?" : "…")) + '</div>' +
          '<div class="flex rounded-2xl overflow-hidden border-3 border-purple-400 h-16 font-display font-bold text-2xl">' +
            '<button type="button" id="bar-slot-a" class="flex items-center justify-center transition-all ' + (bluePlaced ? 'bg-sky-300 text-sky-950' : 'bg-sky-50 text-sky-600 tap-glow') + '" style="width:' + wA + '%">' +
              (bluePlaced ? q.partA : '+ ' + q.partA) +
            '</button>' +
            '<button type="button" id="bar-slot-b" class="flex items-center justify-center border-l-3 border-purple-400 transition-all ' + (pinkPlaced ? 'bg-pink-300 text-pink-950' : 'bg-pink-50 text-pink-600 tap-glow') + '" style="width:' + wB + '%">' +
              (pinkPlaced ? (q.findPart ? "?" : q.partB) : (q.findPart ? '+ ?' : '+ ' + q.partB)) +
            '</button>' +
          '</div>' +
        '</div>';

      container.innerHTML =
        '<div class="space-y-4">' +
          sceneHtml +
          barHtml +
          (barBuilt ? '<div id="sbar-np"></div>' : '<div class="text-center font-display font-bold text-lg text-purple-700">👆 Tap both bars to build your model!</div>') +
        '</div>';

      Art.wireCPAInteractions(container, api);

      const ba = container.querySelector("#bar-slot-a");
      const bb = container.querySelector("#bar-slot-b");
      if (ba) ba.addEventListener("click", () => {
        bluePlaced = true;
        barBuilt = bluePlaced && pinkPlaced;
        api.playSfx("hop");
        draw();
      });
      if (bb) bb.addEventListener("click", () => {
        pinkPlaced = true;
        barBuilt = bluePlaced && pinkPlaced;
        api.playSfx("hop");
        draw();
      });

      if (barBuilt) {
        mountInlineNumPad(container.querySelector("#sbar-np"), {
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type the missing number!"),
          onSubmit: (v) => {
            if (String(v) === String(q.answer)) api.pass("Amazing bar model! " + v + "!");
            else api.softWrong();
          }
        });
      }
    }
    draw();
  }

  // ---- 2. VERTICAL ERROR DETECTIVE (Tap wrong digit & fix it!) ----
  function mountErrorDetective(container, q, api) {
    const digits = String(q.wrongAns).padStart(3, "0").split("");
    const realDigits = String(q.answer).padStart(3, "0").split("");
    let selectedCol = -1;

    function draw() {
      const colNames = ["H", "T", "O"];
      const ansRow = digits.map((d, i) =>
        '<button type="button" class="ed-dig w-16 h-16 rounded-2xl border-3 font-display text-4xl font-bold flex items-center justify-center transition-all ' +
        (selectedCol === i ? 'bg-amber-200 border-amber-500 ring-4 ring-amber-200 text-amber-950' : 'bg-rose-50 border-rose-300 text-rose-800 tap-glow') +
        '" data-i="' + i + '">' + d + '</button>'
      ).join("");

      const picker = selectedCol >= 0
        ? '<div class="flex flex-wrap justify-center gap-2 mt-2">' +
            [0,1,2,3,4,5,6,7,8,9].map((n) =>
              '<button type="button" class="ed-pick w-14 h-14 rounded-2xl bg-white border-2 border-purple-300 font-display text-2xl font-bold text-purple-950 shadow-sm" data-n="' + n + '">' + n + '</button>'
            ).join("") +
          '</div>'
        : '<div class="text-center font-display font-bold text-lg text-rose-700">👆 Tap the wrong digit to fix it!</div>';

      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="inline-block bg-white rounded-3xl border-3 border-violet-300 px-8 py-4 shadow-sm">' +
            '<div class="flex items-center justify-center gap-2 mb-2">' + Art.icon(q.petIcon || "bunny", 40) + '<span class="font-display font-bold text-xl text-purple-900">' + q.petName + '</span></div>' +
            '<div class="grid grid-cols-3 gap-2 text-xs font-extrabold text-purple-400 mb-1">' + colNames.map((c) => '<span>' + c + '</span>').join("") + '</div>' +
            '<div class="font-display text-4xl font-bold text-purple-950 tracking-widest text-right">' + q.top + '</div>' +
            '<div class="font-display text-4xl font-bold text-purple-950 tracking-widest text-right border-b-4 border-purple-700 pb-2 mb-2">' + q.sym + ' ' + q.bot + '</div>' +
            '<div class="flex justify-center gap-2">' + ansRow + '</div>' +
          '</div>' +
          picker +
          '<div><button type="button" id="ed-check" class="btn-magic px-10 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Fix ✓</button></div>' +
        '</div>';

      container.querySelectorAll(".ed-dig").forEach((b) => b.addEventListener("click", () => {
        selectedCol = Number(b.dataset.i);
        api.playSfx("pop");
        draw();
      }));
      container.querySelectorAll(".ed-pick").forEach((b) => b.addEventListener("click", () => {
        digits[selectedCol] = b.dataset.n;
        api.playSfx("hop");
        draw();
      }));
      container.querySelector("#ed-check").addEventListener("click", () => {
        const val = Number(digits.join(""));
        if (val === Number(q.answer)) api.pass("Great detective! Fixed to " + q.answer + "!");
        else api.softWrong("Check the " + (realDigits[0] !== digits[0] ? "Hundreds" : realDigits[1] !== digits[1] ? "Tens" : "Ones") + " digit!");
      });
    }
    draw();
  }

  // ---- 3. ANIMATED TILTING BALANCE / WEIGHT SCALE ----
  function mountWeightScale(container, q, api) {
    const weights = q.weights || [500, 200, 100, 50, 10, 1];
    const unit = q.unit || "";
    const placed = [];

    function sumRight() { return (q.rightBase || 0) + placed.reduce((a, b) => a + b, 0); }

    function draw() {
      const right = sumRight();
      const left = q.leftTotal;
      const diff = right - left;
      const angle = Math.max(-14, Math.min(14, diff === 0 ? 0 : (diff > 0 ? 10 : -10)));
      const level = diff === 0;

      const tray = placed.length
        ? placed.map((v, i) => '<button type="button" class="ws-rm px-3 py-2 rounded-xl bg-amber-100 border-2 border-amber-400 font-display font-bold text-lg text-amber-950" data-i="' + i + '">' + v + unit + ' ✕</button>').join("")
        : '<span class="text-purple-400 font-bold text-base">Tap weights below</span>';

      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="bg-gradient-to-b from-purple-50 to-white rounded-3xl p-4 border-2 ' + (level ? 'border-emerald-400 bg-emerald-50/40' : 'border-purple-200') + '">' +
            '<svg viewBox="0 0 320 120" class="w-full max-w-md mx-auto">' +
              '<polygon points="150,115 170,115 160,55" fill="#7c3aed"/>' +
              '<g transform="rotate(' + angle + ' 160 55)">' +
                '<rect x="30" y="50" width="260" height="8" rx="4" fill="' + (level ? '#10b981' : '#9333ea') + '"/>' +
                '<rect x="24" y="18" width="96" height="32" rx="10" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5"/>' +
                '<text x="72" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#4c1d95" font-family="Fredoka,sans-serif">' + left + unit + '</text>' +
                '<rect x="200" y="18" width="96" height="32" rx="10" fill="' + (level ? '#d1fae5' : '#fef3c7') + '" stroke="' + (level ? '#059669' : '#d97706') + '" stroke-width="2.5"/>' +
                '<text x="248" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#78350f" font-family="Fredoka,sans-serif">' + right + unit + '</text>' +
              '</g>' +
            '</svg>' +
            '<div class="font-display font-bold text-xl ' + (level ? 'text-emerald-700' : 'text-purple-800') + '">' + (level ? '✨ Balanced!' : (right < left ? 'Too light — add more!' : 'Too heavy — tap a weight to remove!')) + '</div>' +
          '</div>' +
          '<div class="min-h-[52px] flex flex-wrap justify-center gap-2">' + tray + '</div>' +
          '<div class="flex flex-wrap justify-center gap-2">' +
            weights.map((w) => '<button type="button" class="ws-add btn-magic min-w-[78px] min-h-[72px] px-4 bg-white border-3 border-violet-300 text-purple-950 text-xl" data-w="' + w + '">+' + w + unit + '</button>').join("") +
          '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="ws-clear" class="px-5 py-3 rounded-2xl bg-purple-100 font-display font-bold text-lg text-purple-900">Clear</button>' +
            '<button type="button" id="ws-check" class="btn-magic px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".ws-add").forEach((b) => b.addEventListener("click", () => {
        if (placed.length < 16) { placed.push(Number(b.dataset.w)); api.playSfx("coin"); draw(); }
      }));
      container.querySelectorAll(".ws-rm").forEach((b) => b.addEventListener("click", () => {
        placed.splice(Number(b.dataset.i), 1); api.playSfx("cut"); draw();
      }));
      container.querySelector("#ws-clear").addEventListener("click", () => { placed.length = 0; draw(); });
      container.querySelector("#ws-check").addEventListener("click", () => {
        if (sumRight() === left) api.pass("Perfectly balanced at " + left + unit + "!");
        else api.softWrong("Right pan is " + sumRight() + unit + ". Make it match " + left + unit + "!");
      });
    }
    draw();
  }

  // ---- 4. HOLD-TO-POUR MAGIC JUICE PITCHER ----
  function mountPourJuice(container, q, api) {
    let cur = q.startMl || 0;
    const maxMl = q.maxMl || 1000;
    const targetMl = q.targetMl;
    const step = q.stepMl || 50;
    let holdTimer = null;

    function draw() {
      const pct = Math.min(100, Math.round((cur / maxMl) * 100));
      const targetPct = Math.min(100, Math.round((targetMl / maxMl) * 100));
      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="flex justify-center items-end gap-6">' +
            '<div class="relative w-36 h-52 rounded-b-3xl border-4 border-sky-700 bg-white overflow-hidden shadow-inner">' +
              '<div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-orange-500 to-amber-300 transition-all duration-150" style="height:' + pct + '%"></div>' +
              '<div class="absolute left-0 right-0 border-t-4 border-dashed border-emerald-600" style="bottom:' + targetPct + '%"></div>' +
              '<div class="absolute inset-0 flex flex-col justify-between py-2 px-2 text-xs font-extrabold text-sky-950 text-left"><span>1 L (1000)</span><span>3/4 (750)</span><span>1/2 (500)</span><span>1/4 (250)</span></div>' +
            '</div>' +
            '<div class="text-left space-y-2">' +
              '<div class="font-display text-3xl font-bold text-purple-950">' + cur + ' mL</div>' +
              '<div class="font-display text-lg font-bold text-emerald-700">Goal: ' + (q.goalLabel || (targetMl + ' mL')) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="pj-pour" class="touch-stage btn-magic px-7 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xl tap-glow">🫗 Hold to Pour (+' + step + ')</button>' +
            '<button type="button" id="pj-empty" class="btn-magic px-5 py-4 bg-sky-100 text-sky-900 text-lg">Empty</button>' +
            '<button type="button" id="pj-check" class="btn-magic px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check ✓</button>' +
          '</div>' +
        '</div>';

      const pourBtn = container.querySelector("#pj-pour");
      const pourOnce = () => {
        if (cur < maxMl) {
          cur = Math.min(maxMl, cur + step);
          api.playSfx("pop");
          draw();
        }
      };
      pourBtn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        pourOnce();
        holdTimer = setInterval(pourOnce, 220);
      });
      const stop = () => { if (holdTimer) { clearInterval(holdTimer); holdTimer = null; } };
      pourBtn.addEventListener("pointerup", stop);
      pourBtn.addEventListener("pointerleave", stop);
      pourBtn.addEventListener("pointercancel", stop);

      container.querySelector("#pj-empty").addEventListener("click", () => { cur = 0; api.playSfx("cut"); draw(); });
      container.querySelector("#pj-check").addEventListener("click", () => {
        if (cur === targetMl) api.pass("Yummy! Exact " + (q.goalLabel || (targetMl + " mL")) + "!");
        else api.softWrong("You poured " + cur + " mL. Aim right for the green line (" + targetMl + " mL)!");
      });
    }
    draw();
  }

  // ---- 5. INTERACTIVE MAGIC CALENDAR ----
  function mountMagicCalendar(container, q, api) {
    let selected = q.startDay;

    function draw() {
      let cells = "";
      for (let d = 1; d <= 31; d++) {
        const isStart = d === q.startDay;
        const isSel = d === selected;
        cells += '<button type="button" class="cal-d min-h-[50px] rounded-xl font-display font-bold text-lg border-2 transition-all ' +
          (isSel ? 'bg-indigo-600 text-white border-indigo-800 scale-105' : isStart ? 'bg-amber-100 border-amber-400 text-amber-950' : 'bg-white border-indigo-100 text-purple-950') +
          '" data-d="' + d + '">' + d + (isStart ? '⭐' : '') + '</button>';
      }
      container.innerHTML =
        '<div class="space-y-3 text-center">' +
          '<div class="flex justify-center gap-2">' +
            '<button type="button" id="cal-p7" class="btn-magic px-5 py-2 bg-indigo-500 text-white text-lg">+7 Days (1 Week) ↓</button>' +
            '<button type="button" id="cal-p1" class="btn-magic px-5 py-2 bg-sky-500 text-white text-lg">+1 Day →</button>' +
            '<button type="button" id="cal-rst" class="px-4 py-2 rounded-2xl bg-purple-100 font-bold text-purple-900">Reset</button>' +
          '</div>' +
          '<div class="grid grid-cols-7 gap-1.5 max-w-md mx-auto bg-indigo-50 p-3 rounded-3xl border-2 border-indigo-200">' + cells + '</div>' +
          '<div class="font-display text-2xl font-bold text-indigo-950">Picked: May ' + selected + '</div>' +
          '<button type="button" id="cal-chk" class="btn-magic px-9 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Date ✓</button>' +
        '</div>';

      container.querySelectorAll(".cal-d").forEach((b) => b.addEventListener("click", () => { selected = Number(b.dataset.d); api.playSfx("pop"); draw(); }));
      container.querySelector("#cal-p7").addEventListener("click", () => { if (selected + 7 <= 31) { selected += 7; api.playSfx("hop"); draw(); } });
      container.querySelector("#cal-p1").addEventListener("click", () => { if (selected + 1 <= 31) { selected += 1; api.playSfx("hop"); draw(); } });
      container.querySelector("#cal-rst").addEventListener("click", () => { selected = q.startDay; draw(); });
      container.querySelector("#cal-chk").addEventListener("click", () => {
        if (selected === q.targetDay) api.pass("Hooray! May " + selected + " is Festival Day!");
        else api.softWrong("You picked May " + selected + ". Start at May " + q.startDay + " and jump +" + q.jump + " days!");
      });
    }
    draw();
  }

  // ---- 6. INTERACTIVE ANIMAL TANGRAM (Place & Rotate pieces into silhouette!) ----
  function mountTangram(container, q, api) {
    const slots = q.slots.map((s) => Object.assign({}, s, { placed: false, rot: s.startRot || 90 }));
    let activeIdx = 0;

    function shapePath(kind) {
      if (kind === "tri") return '<polygon points="0,-28 28,24 -28,24" fill="#f472b6" stroke="#831843" stroke-width="3"/>';
      if (kind === "sq") return '<rect x="-24" y="-24" width="48" height="48" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>';
      return '<rect x="-34" y="-20" width="68" height="40" rx="4" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>';
    }

    function draw() {
      const svgSlots = slots.map((s, i) =>
        '<g class="tg-slot cursor-pointer" data-i="' + i + '" transform="translate(' + s.x + ',' + s.y + ') rotate(' + (s.placed ? s.rot : 0) + ')">' +
          (s.placed ? shapePath(s.kind) : '<circle cx="0" cy="0" r="28" fill="#e0f2fe" stroke="#0891b2" stroke-width="3" stroke-dasharray="6 4"/><text x="0" y="6" text-anchor="middle" font-size="14" font-weight="800" fill="#0e7490">' + (i + 1) + '</text>') +
        '</g>'
      ).join("");

      const tray = slots.map((s, i) =>
        '<button type="button" class="tg-pick btn-magic px-4 py-3 text-lg ' +
        (s.placed ? 'bg-emerald-100 border-2 border-emerald-400 text-emerald-900' : activeIdx === i ? 'bg-amber-200 border-3 border-amber-500 text-amber-950' : 'bg-white border-2 border-cyan-300 text-cyan-950') +
        '" data-i="' + i + '">' + s.label + (s.placed ? ' ✓' : '') + '</button>'
      ).join("");

      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<svg viewBox="0 0 260 190" class="w-full max-w-sm mx-auto bg-cyan-50 rounded-3xl border-3 border-cyan-300 shadow-inner">' + svgSlots + '</svg>' +
          '<div class="flex flex-wrap justify-center gap-2">' + tray + '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="tg-rot" class="btn-magic px-6 py-3 bg-amber-400 text-amber-950 text-xl">🔄 Rotate Piece</button>' +
            '<button type="button" id="tg-check" class="btn-magic px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Tangram ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".tg-pick").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.i);
        activeIdx = i;
        slots[i].placed = true;
        api.playSfx("pop");
        draw();
      }));
      container.querySelectorAll(".tg-slot").forEach((g) => g.addEventListener("click", () => {
        const i = Number(g.dataset.i);
        activeIdx = i;
        if (!slots[i].placed) slots[i].placed = true;
        else slots[i].rot = (slots[i].rot + 45) % 360;
        api.playSfx("hop");
        draw();
      }));
      container.querySelector("#tg-rot").addEventListener("click", () => {
        if (slots[activeIdx]) {
          slots[activeIdx].placed = true;
          slots[activeIdx].rot = (slots[activeIdx].rot + 45) % 360;
          api.playSfx("hop");
          draw();
        }
      });
      container.querySelector("#tg-check").addEventListener("click", () => {
        const allPlaced = slots.every((s) => s.placed);
        const allAligned = slots.every((s) => (s.rot % s.symMod) === (s.targetRot % s.symMod));
        if (allPlaced && allAligned) api.pass("Awesome tangram! Your " + q.animal + " fits!");
        else if (!allPlaced) api.softWrong("Place all pieces into the glowing circles first!");
        else api.softWrong("Tap Rotate Piece to line up the angles!");
      });
    }
    draw();
  }

  // ---- 7. INTERACTIVE BEAD NECKLACE / PATTERN BUILDER ----
  function mountBeadNecklace(container, q, api) {
    const filled = [];
    const need = q.missingCount || 2;

    function draw() {
      const chain = q.shown.concat(Array.from({ length: need }, (_, i) => filled[i] || "?"));
      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="flex flex-wrap justify-center items-center gap-2 bg-orange-50 p-4 rounded-3xl border-2 border-orange-300">' +
            chain.map((s, i) => '<div class="w-16 h-16 rounded-full border-3 flex items-center justify-center text-3xl ' + (i >= q.shown.length ? (s === "?" ? 'bg-amber-100 border-dashed border-amber-500 font-display font-bold text-amber-800 tap-glow' : 'bg-emerald-100 border-emerald-500') : 'bg-white border-orange-300 shadow-sm') + '">' + s + '</div>').join("") +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            q.palette.map((b) => '<button type="button" class="bd-add btn-magic w-20 h-20 bg-white border-3 border-purple-300 text-4xl" data-b="' + b + '">' + b + '</button>').join("") +
          '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="bd-undo" class="px-5 py-3 rounded-2xl bg-purple-100 font-display font-bold text-lg text-purple-900">↶ Undo</button>' +
            '<button type="button" id="bd-chk" class="btn-magic px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".bd-add").forEach((b) => b.addEventListener("click", () => {
        if (filled.length < need) { filled.push(b.dataset.b); api.playSfx("pop"); draw(); }
      }));
      container.querySelector("#bd-undo").addEventListener("click", () => { filled.pop(); draw(); });
      container.querySelector("#bd-chk").addEventListener("click", () => {
        if (filled.length < need) { api.softWrong("Fill all " + need + " empty beads!"); return; }
        const ok = filled.every((v, i) => v === q.expected[i]);
        if (ok) api.pass("Sparkling necklace! Pattern complete!");
        else api.softWrong("Say the pattern out loud and check the last beads!");
      });
    }
    draw();
  }

  // ---- 8. INTERACTIVE SOCK PAIRER (Even & Odd) ----
  function mountSockPairer(container, q, api) {
    const ones = q.num % 10;
    const totalPairs = Math.floor(ones / 2);
    let paired = 0;
    let choice = null;

    function draw() {
      const unpaired = ones - paired * 2;
      let pairsHtml = "";
      for (let i = 0; i < paired; i++) pairsHtml += '<span class="px-3 py-2 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-3xl">🧦🧦</span>';
      let looseHtml = "";
      for (let i = 0; i < unpaired; i++) looseHtml += '<button type="button" class="sk-loose w-16 h-16 rounded-2xl bg-white border-2 border-sky-300 text-3xl shadow-sm tap-glow">🧦</button>';

      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="font-display text-5xl font-bold text-purple-950">' + q.num + ' <span class="text-xl text-sky-600">(ones = ' + ones + ')</span></div>' +
          '<div class="bg-sky-50 rounded-3xl p-4 border-2 border-sky-200 space-y-3">' +
            (pairsHtml ? '<div class="flex flex-wrap justify-center gap-2">' + pairsHtml + '</div>' : '') +
            '<div class="flex flex-wrap justify-center gap-2">' + (looseHtml || '<span class="font-display font-bold text-emerald-700 text-xl">All paired! 0 left over!</span>') + '</div>' +
            (unpaired >= 2 ? '<button type="button" id="sk-pair" class="btn-magic px-6 py-3 bg-sky-500 text-white text-xl">Pair 2 Socks 🧦🧦</button>' : '') +
          '</div>' +
          '<div class="flex justify-center gap-4">' +
            '<button type="button" class="sk-ans btn-magic px-8 py-4 text-2xl bg-emerald-500 text-white" data-a="even">EVEN ✓</button>' +
            '<button type="button" class="sk-ans btn-magic px-8 py-4 text-2xl bg-fuchsia-500 text-white" data-a="odd">ODD ✓</button>' +
          '</div>' +
        '</div>';

      const pb = container.querySelector("#sk-pair");
      if (pb) pb.addEventListener("click", () => { paired++; api.playSfx("pop"); draw(); });
      container.querySelectorAll(".sk-loose").forEach((b) => b.addEventListener("click", () => {
        if (unpaired >= 2) { paired++; api.playSfx("pop"); draw(); }
      }));
      container.querySelectorAll(".sk-ans").forEach((b) => b.addEventListener("click", () => {
        const isEven = q.num % 2 === 0;
        const ok = (b.dataset.a === "even") === isEven;
        if (ok) api.pass("Yes! " + q.num + " is " + (isEven ? "EVEN" : "ODD") + "!");
        else api.softWrong("Pair all the socks first — " + (isEven ? "0 socks are left over (EVEN)!" : "1 sock is left alone (ODD)!"));
      }));
    }
    draw();
  }

  // ---- 9. SECRET NUMBER CHART ELIMINATOR ----
  function mountSecretGrid(container, q, api) {
    const crossed = new Set();
    let picked = null;

    function draw() {
      const nums = [];
      for (let n = q.low; n <= q.high; n++) nums.push(n);
      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="bg-sky-50 border-2 border-sky-300 rounded-3xl p-4 max-w-md mx-auto text-left space-y-1 text-lg font-bold text-purple-950">' +
            '<div>🦉 Between <strong>' + q.low + '</strong> and <strong>' + q.high + '</strong></div>' +
            '<div>🦉 Ones digit = <strong>' + q.ones + '</strong></div>' +
            '<div>🦉 I am <strong>' + q.parity + '</strong></div>' +
          '</div>' +
          '<div class="grid grid-cols-4 sm:grid-cols-6 gap-2 max-w-lg mx-auto">' +
            nums.map((n) => '<button type="button" class="sg-num min-h-[60px] rounded-2xl font-display font-bold text-2xl border-2 transition-all ' +
              (picked === n ? 'bg-amber-300 border-amber-600 text-amber-950 scale-105' : crossed.has(n) ? 'bg-slate-100 text-slate-300 line-through border-slate-200' : 'bg-white border-sky-300 text-purple-950') +
              '" data-n="' + n + '">' + n + '</button>').join("") +
          '</div>' +
          '<button type="button" id="sg-chk" class="btn-magic px-9 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Found It! ✓</button>' +
        '</div>';

      container.querySelectorAll(".sg-num").forEach((b) => b.addEventListener("click", () => {
        const n = Number(b.dataset.n);
        if (picked === n) { picked = null; crossed.add(n); }
        else { crossed.delete(n); picked = n; }
        api.playSfx("pop");
        draw();
      }));
      container.querySelector("#sg-chk").addEventListener("click", () => {
        if (picked === q.target) api.pass("Hoot hoot! " + q.target + " is the secret number!");
        else api.softWrong("Check all 3 clues and tap the exact matching number!");
      });
    }
    draw();
  }

  // ---- 10. PAPERCLIP MEASURER ----
  function mountClipMeasure(container, q, api) {
    let clips = 0;

    function draw() {
      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="bg-white rounded-3xl p-5 border-2 border-lime-300 max-w-md mx-auto space-y-3">' +
            '<div class="h-7 rounded-full bg-gradient-to-r from-violet-500 to-amber-400 shadow" style="width:' + (q.targetClips * 30) + 'px"></div>' +
            '<div class="flex items-center min-h-[40px] gap-0">' + Array(clips).fill('<span class="inline-block w-[30px] text-2xl text-center">📎</span>').join("") + '</div>' +
          '</div>' +
          '<div class="font-display text-3xl font-bold text-purple-950">' + clips + ' paperclips</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="cm-sub" class="btn-magic px-6 py-3 bg-rose-100 text-rose-800 text-2xl">− 📎</button>' +
            '<button type="button" id="cm-add" class="btn-magic px-7 py-3 bg-lime-400 text-lime-950 text-2xl tap-glow">+ 📎 Add Clip</button>' +
            '<button type="button" id="cm-chk" class="btn-magic px-8 py-3 bg-emerald-500 text-white text-2xl">Check ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelector("#cm-add").addEventListener("click", () => { if (clips < 14) { clips++; api.playSfx("pop"); draw(); } });
      container.querySelector("#cm-sub").addEventListener("click", () => { if (clips > 0) { clips--; api.playSfx("cut"); draw(); } });
      container.querySelector("#cm-chk").addEventListener("click", () => {
        if (clips === q.targetClips) api.pass("Exact! " + clips + " paperclips long!");
        else api.softWrong("Line up the clips right to the end of the wand!");
      });
    }
    draw();
  }

  // ---- 11. NUMBER LINE ESTIMATOR SLIDER ----
  function mountEstimateSlider(container, q, api) {
    let val = q.minVal || 2000;

    function draw() {
      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="font-display text-3xl font-bold text-amber-950 bg-amber-50 rounded-2xl py-3 border-2 border-amber-300">' + q.exprLabel + '</div>' +
          '<div class="max-w-md mx-auto bg-white rounded-3xl p-5 border-2 border-purple-200 space-y-3">' +
            '<div class="font-display text-4xl font-bold text-fuchsia-700">' + H.fmtCOP(val) + '</div>' +
            '<input type="range" id="est-range" class="touch-stage w-full h-10 accent-purple-600" min="' + (q.minVal || 2000) + '" max="' + (q.maxVal || 10000) + '" step="1000" value="' + val + '"/>' +
            '<div class="flex justify-between text-sm font-bold text-purple-600"><span>' + H.fmtCOP(q.minVal || 2000) + '</span><span>' + H.fmtCOP(q.maxVal || 10000) + '</span></div>' +
          '</div>' +
          '<button type="button" id="est-chk" class="btn-magic px-9 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Estimate ✓</button>' +
        '</div>';

      container.querySelector("#est-range").addEventListener("input", (e) => {
        val = Number(e.target.value);
        api.playSfx("hop");
        draw();
      });
      container.querySelector("#est-chk").addEventListener("click", () => {
        if (val === q.target) api.pass("Great estimate! About " + H.fmtCOP(val) + "!");
        else api.softWrong("Round each price to the nearest $1,000 and slide to their sum!");
      });
    }
    draw();
  }

  // ---- 12. INTERACTIVE CLOCK COUNT-BY-5S ----
  function mountClockSkip5(container, q, api) {
    let tapped = 0;
    const goalSteps = q.minute / 5;

    function draw() {
      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div>' + H.renderClockSVG(q.hour, q.minute, 200) + '</div>' +
          '<div class="font-display text-3xl font-bold text-indigo-950">' + q.hour + ':' + String(tapped * 5).padStart(2, "0") + '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="c5-step" class="btn-magic px-7 py-4 bg-indigo-500 text-white text-2xl tap-glow">+5 min (' + (tapped * 5) + ')</button>' +
            '<button type="button" id="c5-rst" class="px-5 py-4 rounded-2xl bg-purple-100 font-bold text-lg text-purple-900">Reset</button>' +
            '<button type="button" id="c5-chk" class="btn-magic px-8 py-4 bg-emerald-500 text-white text-2xl">Check ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelector("#c5-step").addEventListener("click", () => {
        tapped = (tapped + 1) % 12;
        api.playSfx("hop");
        api.speak(String(tapped * 5));
        draw();
      });
      container.querySelector("#c5-rst").addEventListener("click", () => { tapped = 0; draw(); });
      container.querySelector("#c5-chk").addEventListener("click", () => {
        if (tapped === goalSteps) api.pass("Spot on! " + q.hour + ":" + String(q.minute).padStart(2, "0") + "!");
        else api.softWrong("Count by 5s from 12 around to the pink minute hand!");
      });
    }
    draw();
  }

  // ---- 13. INTERACTIVE 3D SHADOW BOX (Count Faces & Pick Shadow!) ----
  function mountShadowBox3D(container, q, api) {
    let faces = 0;
    let shadow = null;

    function draw() {
      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="bg-cyan-50 rounded-3xl p-4 border-2 border-cyan-300 max-w-md mx-auto">' +
            '<div class="text-6xl">' + q.emoji + '</div>' +
            '<div class="font-display text-2xl font-bold text-cyan-950 mt-1">' + q.name + '</div>' +
          '</div>' +
          '<div class="flex items-center justify-center gap-4">' +
            '<span class="font-display font-bold text-xl text-purple-950">Flat Faces:</span>' +
            '<button type="button" id="sb-sub" class="btn-magic w-16 h-16 bg-rose-100 text-rose-800 text-2xl">−</button>' +
            '<span class="font-display text-4xl font-bold text-purple-950 w-12">' + faces + '</span>' +
            '<button type="button" id="sb-add" class="btn-magic w-16 h-16 bg-cyan-500 text-white text-2xl">+</button>' +
          '</div>' +
          '<div class="flex justify-center gap-3">' +
            ["Square ⬜", "Circle ⚪", "Triangle 🔺"].map((sh) =>
              '<button type="button" class="sb-sh btn-magic px-5 py-3 text-lg ' + (shadow === sh ? 'bg-amber-300 border-3 border-amber-500 text-amber-950' : 'bg-white border-2 border-cyan-300 text-cyan-950') + '" data-s="' + sh + '">' + sh + '</button>'
            ).join("") +
          '</div>' +
          '<button type="button" id="sb-chk" class="btn-magic px-9 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check 3D Solid ✓</button>' +
        '</div>';

      container.querySelector("#sb-add").addEventListener("click", () => { if (faces < 8) { faces++; api.playSfx("pop"); draw(); } });
      container.querySelector("#sb-sub").addEventListener("click", () => { if (faces > 0) { faces--; api.playSfx("cut"); draw(); } });
      container.querySelectorAll(".sb-sh").forEach((b) => b.addEventListener("click", () => { shadow = b.dataset.s; api.playSfx("hop"); draw(); }));
      container.querySelector("#sb-chk").addEventListener("click", () => {
        if (faces === q.flatFaces && shadow === q.shadow) api.pass("3D Pro! " + q.name + " has " + q.flatFaces + " flat faces!");
        else api.softWrong("Check how many flat faces (" + q.flatFaces + ") and which shadow shape it casts!");
      });
    }
    draw();
  }

  // ---- 14. HIDDEN SHAPES GARDEN SCENE ----
  function mountShapeHunterScene(container, q, api) {
    const found = new Set();

    function draw() {
      const shapesSvg = q.shapes.map((s, i) => {
        const hit = found.has(i);
        return '<g class="sh-item cursor-pointer" data-i="' + i + '" transform="translate(' + s.x + ',' + s.y + ')">' +
          '<polygon points="' + s.pts + '" fill="' + (hit ? '#10b981' : s.color) + '" stroke="' + (hit ? '#065f46' : '#3b0764') + '" stroke-width="3.5"/>' +
          (hit ? '<text x="0" y="6" text-anchor="middle" font-size="18" fill="#fff" font-weight="800">✓</text>' : '') +
        '</g>';
      }).join("");

      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<svg viewBox="0 0 320 190" class="w-full max-w-md mx-auto bg-gradient-to-b from-sky-100 to-emerald-100 rounded-3xl border-3 border-cyan-300 shadow">' + shapesSvg + '</svg>' +
          '<div class="font-display text-2xl font-bold text-cyan-950">Found: ' + found.size + ' / ' + q.targetCount + '</div>' +
        '</div>';

      container.querySelectorAll(".sh-item").forEach((g) => g.addEventListener("click", () => {
        const i = Number(g.dataset.i);
        const s = q.shapes[i];
        if (s.sides === q.targetSides) {
          found.add(i);
          api.playSfx("sparkle");
          draw();
          if (found.size === q.targetCount) api.pass("Eagle eyes! Found every " + q.targetName + "!");
        } else {
          api.softWrong("That shape has " + s.sides + " sides! Find shapes with " + q.targetSides + " sides.");
        }
      }));
    }
    draw();
  }

  // ---- 15. INTERACTIVE DOMINO CHAIN ----
  function mountDominoChain(container, q, api) {
    const picked = [];

    function draw() {
      container.innerHTML =
        '<div class="space-y-4 text-center">' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            q.tiles.map((t, i) => {
              const p = picked.indexOf(i);
              return '<button type="button" class="dm-t btn-magic px-5 py-4 text-xl ' + (p >= 0 ? 'bg-emerald-200 border-3 border-emerald-600 text-emerald-950' : 'bg-white border-3 border-purple-300 text-purple-950') + '" data-i="' + i + '">' + t.label + (p >= 0 ? ' #' + (p + 1) : '') + '</button>';
            }).join("") +
          '</div>' +
          '<button type="button" id="dm-chk" class="btn-magic px-9 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Connect Chain ✓</button>' +
        '</div>';

      container.querySelectorAll(".dm-t").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.i);
        const p = picked.indexOf(i);
        if (p >= 0) picked.splice(p, 1); else picked.push(i);
        api.playSfx("pop");
        draw();
      }));
      container.querySelector("#dm-chk").addEventListener("click", () => {
        const ok = picked.length === 2 && q.tiles[picked[0]].val === q.target && q.tiles[picked[1]].val === q.target;
        if (ok) api.pass("Domino chain linked! Both equal " + q.target + "!");
        else api.softWrong("Tap the TWO domino tiles that both equal " + q.target + "!");
      });
    }
    draw();
  }


  // =========================================================================
  // 20X COMMON QUALITY WIDGETS & FIRST-TIME ANIMATED HAND DEMO
  // =========================================================================

  // ---- 1. FIRST-TIME ANIMATED HAND DEMO (NO TINY TEXT!) ----
  const HAND_STORAGE_KEY = "amalia_seen_demos_v16";
  function hasSeenDemo(key) {
    if (!key) return false;
    try {
      const seen = JSON.parse(localStorage.getItem(HAND_STORAGE_KEY) || "{}");
      return !!seen[key];
    } catch (e) { return false; }
  }
  function markDemoSeen(key) {
    if (!key) return;
    try {
      const seen = JSON.parse(localStorage.getItem(HAND_STORAGE_KEY) || "{}");
      seen[key] = 1;
      localStorage.setItem(HAND_STORAGE_KEY, JSON.stringify(seen));
    } catch (e) {}
  }

  function showHandDemo(fromEl, toEl, opts) {
    const o = opts || {};
    if (!fromEl || typeof document === "undefined") return;
    if (o.demoKey && !o.force && hasSeenDemo(o.demoKey)) return;
    if (o.demoKey) markDemoSeen(o.demoKey);

    const r1 = fromEl.getBoundingClientRect();
    const r2 = toEl ? toEl.getBoundingClientRect() : r1;
    if (r1.width === 0 && r1.height === 0) return;

    document.querySelectorAll(".amalia-hand-demo").forEach((el) => el.remove());
    const hand = document.createElement("div");
    hand.className = "amalia-hand-demo";
    hand.setAttribute("aria-hidden", "true");
    hand.textContent = "👆";
    const startX = r1.left + r1.width / 2;
    const startY = r1.top + r1.height / 2;
    const endX = r2.left + r2.width / 2;
    const endY = r2.top + r2.height / 2;
    hand.style.cssText =
      "position:fixed;left:" + startX + "px;top:" + startY + "px;z-index:9999;pointer-events:none;" +
      "font-size:48px;transform:translate(-30%,-15%);filter:drop-shadow(0 6px 10px rgba(0,0,0,0.28));" +
      "transition:left 0.9s cubic-bezier(0.22,1,0.36,1), top 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.25s ease, opacity 0.3s ease;";
    document.body.appendChild(hand);

    let step = 0;
    const loops = o.loops || 2;
    function runLoop() {
      if (!hand.parentNode) return;
      hand.style.left = startX + "px";
      hand.style.top = startY + "px";
      hand.style.transform = "translate(-30%,-15%) scale(1)";
      setTimeout(() => {
        if (!hand.parentNode) return;
        hand.style.transform = "translate(-30%,-15%) scale(0.86)";
        if (toEl && toEl !== fromEl) {
          hand.style.left = endX + "px";
          hand.style.top = endY + "px";
        }
      }, 280);
      setTimeout(() => {
        if (!hand.parentNode) return;
        hand.style.transform = "translate(-30%,-15%) scale(1)";
        step++;
        if (step < loops) setTimeout(runLoop, 380);
        else {
          hand.style.opacity = "0";
          setTimeout(() => { if (hand.parentNode) hand.parentNode.removeChild(hand); }, 320);
        }
      }, 1280);
    }
    requestAnimationFrame(runLoop);
  }

  // ---- 2. GENERIC DRAG & SNAP (Pointer Drag + Tap-Piece-Then-Tap-Target) ----
  function mountDragSnap(container, opts, api) {
    const o = opts || {};
    const pieces = (o.pieces || []).map((p, idx) => Object.assign({ _idx: idx }, p));
    const slots = (o.slots || []).map((s, idx) => Object.assign({ _idx: idx, placed: null }, s));
    let selectedPieceIdx = null;
    let demoShown = false;

    function draw() {
      const placedIds = new Set(slots.filter((s) => s.placed !== null).map((s) => s.placed));
      container.innerHTML =
        '<div class="space-y-5">' +
          (o.headerHtml || "") +
          '<div class="flex flex-wrap items-center justify-center gap-4">' +
            slots.map((s) => {
              const p = s.placed !== null ? pieces[s.placed] : null;
              return (
                '<button type="button" class="ds-slot min-w-[96px] min-h-[84px] px-4 py-3 rounded-3xl border-3 flex flex-col items-center justify-center gap-1 transition-all ' +
                (p ? 'bg-emerald-50 border-emerald-500 text-emerald-950 shadow-md' : (selectedPieceIdx !== null ? 'bg-amber-50 border-amber-500 border-dashed tap-glow' : 'bg-purple-50/70 border-purple-300 border-dashed text-purple-700')) +
                '" data-slot="' + s._idx + '">' +
                  (s.label ? '<span class="text-lg font-extrabold opacity-80">' + H.escapeHtml(s.label) + '</span>' : '') +
                  '<span class="font-display font-bold text-3xl">' + (p ? (p.html || H.escapeHtml(p.label)) : '?') + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-3 p-3 rounded-3xl bg-purple-50/60 border-2 border-purple-200">' +
            pieces.map((p) => {
              const used = placedIds.has(p._idx);
              const sel = selectedPieceIdx === p._idx;
              return (
                '<button type="button" class="ds-piece min-w-[84px] min-h-[76px] px-5 py-3 rounded-2xl border-3 font-display font-bold text-3xl shadow-sm transition-transform ' +
                (used ? 'opacity-30 pointer-events-none bg-slate-100 border-slate-200' : sel ? 'bg-amber-200 border-amber-500 text-amber-950 scale-105 ring-4 ring-amber-300' : 'bg-white border-purple-300 text-purple-950 hover:scale-105') +
                '" style="touch-action:none" data-piece="' + p._idx + '">' +
                  (p.html || H.escapeHtml(p.label)) +
                '</button>'
              );
            }).join("") +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<button type="button" class="ds-reset min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Reset</button>' +
            '<button type="button" class="ds-check btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">' + (o.cta || "Check ✓") + '</button>' +
          '</div>' +
        '</div>';

      // Tap fallback + Pointer Drag
      container.querySelectorAll(".ds-piece").forEach((el) => {
        const pIdx = Number(el.dataset.piece);
        let ghost = null;
        let dragged = false;
        let startX = 0, startY = 0;

        el.addEventListener("pointerdown", (e) => {
          startX = e.clientX; startY = e.clientY; dragged = false;
          el.setPointerCapture(e.pointerId);
        });
        el.addEventListener("pointermove", (e) => {
          if (!el.hasPointerCapture(e.pointerId)) return;
          if (!dragged && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
            dragged = true;
            ghost = el.cloneNode(true);
            ghost.style.cssText = "position:fixed;pointer-events:none;z-index:9998;opacity:0.9;transform:translate(-50%,-50%) scale(1.08);left:" + e.clientX + "px;top:" + e.clientY + "px;";
            document.body.appendChild(ghost);
          }
          if (ghost) { ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px"; }
        });
        el.addEventListener("pointerup", (e) => {
          if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
          ghost = null;
          if (dragged) {
            const hit = document.elementFromPoint(e.clientX, e.clientY);
            const slotEl = hit && hit.closest ? hit.closest(".ds-slot") : null;
            if (slotEl) {
              const sIdx = Number(slotEl.dataset.slot);
              slots[sIdx].placed = pIdx;
              selectedPieceIdx = null;
              if (api) api.playSfx("snap");
              if (o.onChange) o.onChange(slots, pieces);
              draw();
              return;
            }
          } else {
            selectedPieceIdx = (selectedPieceIdx === pIdx) ? null : pIdx;
            if (api) api.playSfx("pop");
            draw();
          }
        });
      });

      container.querySelectorAll(".ds-slot").forEach((el) => {
        el.addEventListener("click", () => {
          const sIdx = Number(el.dataset.slot);
          if (selectedPieceIdx !== null) {
            slots[sIdx].placed = selectedPieceIdx;
            selectedPieceIdx = null;
            if (api) api.playSfx("snap");
            if (o.onChange) o.onChange(slots, pieces);
            draw();
          } else if (slots[sIdx].placed !== null) {
            slots[sIdx].placed = null;
            if (api) api.playSfx("pop");
            if (o.onChange) o.onChange(slots, pieces);
            draw();
          }
        });
      });

      container.querySelector(".ds-reset").addEventListener("click", () => {
        slots.forEach((s) => { s.placed = null; });
        selectedPieceIdx = null;
        if (api) api.playSfx("pop");
        if (o.onChange) o.onChange(slots, pieces);
        draw();
      });

      container.querySelector(".ds-check").addEventListener("click", () => {
        if (o.onCheck) o.onCheck(slots, pieces);
      });

      if (!demoShown && o.demoKey) {
        demoShown = true;
        const firstP = container.querySelector(".ds-piece");
        const firstS = container.querySelector(".ds-slot");
        if (firstP && firstS) setTimeout(() => showHandDemo(firstP, firstS, { demoKey: o.demoKey }), 450);
      }
    }
    draw();
  }

  // ---- 3. INTERACTIVE BAR MODEL (Amalia stretches bar & fills numbers + live equation) ----
  function mountBarModel(container, opts, api) {
    const o = opts || {};
    const whole = Number(o.whole) || 100;
    const partA = Number(o.partA) || 60;
    const partB = whole - partA;
    const unknown = o.unknown || "partB"; // "partB" | "whole" | "partA"
    let splitPct = o.initialPct || 50;
    let typed = "";
    let activeField = unknown;

    function draw() {
      const targetVal = unknown === "whole" ? whole : (unknown === "partA" ? partA : partB);
      const eqText = unknown === "whole"
        ? partA + " + " + partB + " = " + (typed || "?")
        : whole + " − " + (unknown === "partA" ? (typed || "?") : partA) + " = " + (unknown === "partB" ? (typed || "?") : partB);

      container.innerHTML =
        '<div class="space-y-4">' +
          // Whole bar header
          '<div class="rounded-3xl bg-white border-3 border-purple-200 p-4 shadow-sm space-y-3">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="font-display font-bold text-xl text-purple-900">' + H.escapeHtml(o.wholeLabel || "Whole") + '</span>' +
              '<span class="px-4 py-1.5 rounded-2xl border-3 font-display font-bold text-3xl ' +
                (unknown === "whole" ? 'bg-amber-100 border-amber-500 text-amber-950' : 'bg-purple-100 border-purple-300 text-purple-950') + '">' +
                (unknown === "whole" ? (typed || "?") : whole) +
              '</span>' +
            '</div>' +
            // Stretchable split bar
            '<div class="relative w-full h-24 rounded-3xl overflow-hidden border-3 border-purple-400 flex shadow-inner select-none" id="bm-track" style="touch-action:none">' +
              '<div class="h-full bg-gradient-to-r from-sky-400 to-blue-500 text-white flex flex-col items-center justify-center px-2 transition-all" style="width:' + splitPct + '%">' +
                '<span class="font-display font-bold text-lg leading-tight truncate">' + H.escapeHtml(o.partALabel || "Part 1") + '</span>' +
                '<span class="font-display font-bold text-3xl">' + (unknown === "partA" ? (typed || "?") : partA) + '</span>' +
              '</div>' +
              '<div class="h-full bg-gradient-to-r from-pink-400 to-fuchsia-500 text-white flex flex-col items-center justify-center px-2 transition-all" style="width:' + (100 - splitPct) + '%">' +
                '<span class="font-display font-bold text-lg leading-tight truncate">' + H.escapeHtml(o.partBLabel || "Part 2") + '</span>' +
                '<span class="font-display font-bold text-3xl">' + (unknown === "partB" ? (typed || "?") : partB) + '</span>' +
              '</div>' +
            '</div>' +
            // Big tactile stretch controls
            '<div class="flex items-center justify-center gap-3">' +
              '<button type="button" id="bm-less" class="min-w-[72px] min-h-[72px] rounded-2xl bg-sky-100 border-2 border-sky-400 font-display font-bold text-2xl text-sky-950">◀ Stretch</button>' +
              '<div class="px-5 py-3 rounded-2xl bg-purple-50 border-2 border-purple-300 font-display font-bold text-3xl text-purple-950">' + eqText + '</div>' +
              '<button type="button" id="bm-more" class="min-w-[72px] min-h-[72px] rounded-2xl bg-pink-100 border-2 border-pink-400 font-display font-bold text-2xl text-pink-950">Stretch ▶</button>' +
            '</div>' +
          '</div>' +
          '<div id="bm-np"></div>' +
        '</div>';

      const track = container.querySelector("#bm-track");
      function updateFromPointer(clientX) {
        const rect = track.getBoundingClientRect();
        const pct = Math.round(((clientX - rect.left) / rect.width) * 100);
        splitPct = Math.max(15, Math.min(85, pct));
        draw();
      }
      track.addEventListener("pointerdown", (e) => {
        track.setPointerCapture(e.pointerId);
        updateFromPointer(e.clientX);
      });
      track.addEventListener("pointermove", (e) => {
        if (track.hasPointerCapture(e.pointerId)) updateFromPointer(e.clientX);
      });

      container.querySelector("#bm-less").addEventListener("click", () => {
        splitPct = Math.max(15, splitPct - 10);
        if (api) api.playSfx("pop");
        draw();
      });
      container.querySelector("#bm-more").addEventListener("click", () => {
        splitPct = Math.min(85, splitPct + 10);
        if (api) api.playSfx("pop");
        draw();
      });

      mountInlineNumPad(container.querySelector("#bm-np"), {
        cta: o.cta || "Check ✓",
        onPlaySfx: (s) => api && api.playSfx(s),
        onEmpty: () => api && api.softWrong("Type the missing number on the keypad!"),
        onSubmit: (v) => {
          typed = v;
          if (Number(v) === targetVal) {
            if (o.onSolved) o.onSolved(Number(v));
            else if (api) api.pass(o.successMsg || ("Awesome bar model! " + targetVal + " is right!"));
          } else {
            if (api) api.softWrong(o.wrongHint || ("Look at the bar: " + eqText));
          }
        }
      });
    }
    draw();
  }

  // ---- 4. REAL BASE-10 WITH TRUE BUNDLING (10->1) & UNBUNDLING (1->10) ----
  function mountBaseTenReal(container, opts, api) {
    const o = opts || {};
    let h = Number(o.startH) || 0;
    let t = Number(o.startT) || 0;
    let u = Number(o.startU) || 0;
    const target = Number(o.target);
    const item = o.item || "crystal";
    let justBundled = "";

    function total() { return h * 100 + t * 10 + u; }

    function tryAutoBundle() {
      if (u >= 10) {
        u -= 10; t += 1; justBundled = "ten";
        if (api) { api.playSfx("bundle"); api.speak("You made a ten!"); }
      }
      if (t >= 10) {
        t -= 10; h += 1; justBundled = "hundred";
        if (api) { api.playSfx("bundle"); api.speak("Ten tens make one hundred!"); }
      }
    }

    function draw() {
      const val = total();
      const eqLive = (h * 100) + " + " + (t * 10) + " + " + u + " = " + val;
      const hBlocks = Array.from({ length: Math.min(h, 9) }).map((_, i) =>
        '<button type="button" class="b10-unpack-h min-w-[72px] min-h-[72px] rounded-2xl bg-amber-100 border-3 border-amber-500 flex flex-col items-center justify-center shadow-sm hover:scale-105 ' + (justBundled === "hundred" && i === h - 1 ? "cpa-sparkle" : "") + '" title="Tap to unpack 100 into 10 tens">' +
          (Art ? Art.icon("chest", 44) : "📦") +
          '<span class="font-display font-bold text-lg text-amber-950">100</span>' +
        '</button>'
      ).join("");
      const tBlocks = Array.from({ length: Math.min(t, 12) }).map((_, i) =>
        '<button type="button" class="b10-unpack-t min-w-[72px] min-h-[72px] rounded-2xl bg-violet-100 border-3 border-violet-500 flex flex-col items-center justify-center shadow-sm hover:scale-105 ' + (justBundled === "ten" && i === t - 1 ? "cpa-sparkle" : "") + '" title="Tap to unpack 10 into 10 ones">' +
          (Art ? Art.icon("bag", 42) : "🎒") +
          '<span class="font-display font-bold text-lg text-violet-950">10</span>' +
        '</button>'
      ).join("");
      const uBlocks = Array.from({ length: Math.min(u, 15) }).map(() =>
        '<button type="button" class="b10-rem-u min-w-[72px] min-h-[72px] rounded-2xl bg-white border-3 border-fuchsia-400 flex items-center justify-center shadow-sm hover:scale-105">' +
          (Art ? Art.icon(item, 42) : "💎") +
        '</button>'
      ).join("");

      justBundled = "";
      container.innerHTML =
        '<div class="space-y-4">' +
          // Live Equation Pill
          '<div class="flex flex-wrap items-center justify-center gap-3 p-3 rounded-3xl bg-purple-950 text-white shadow">' +
            '<span class="font-display font-bold text-3xl">' + eqLive + '</span>' +
          '</div>' +
          // Place Value Columns
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
            '<div class="rounded-3xl bg-amber-50 border-3 border-amber-300 p-3 space-y-2">' +
              '<div class="flex items-center justify-between"><span class="font-display font-bold text-xl text-amber-950">Hundreds</span><span class="font-display font-bold text-3xl text-amber-900">' + h + '</span></div>' +
              '<div class="flex flex-wrap gap-2 min-h-[82px]">' + (hBlocks || '<span class="text-amber-400 font-bold text-xl m-auto">0</span>') + '</div>' +
              '<div class="flex gap-2">' +
                '<button type="button" id="b10-add-h" class="flex-1 min-h-[72px] rounded-2xl bg-amber-500 text-white font-display font-bold text-2xl">+100</button>' +
                '<button type="button" id="b10-sub-h" class="min-w-[72px] min-h-[72px] rounded-2xl bg-white border-2 border-amber-400 text-amber-900 font-display font-bold text-2xl">−100</button>' +
              '</div>' +
            '</div>' +
            '<div class="rounded-3xl bg-violet-50 border-3 border-violet-300 p-3 space-y-2">' +
              '<div class="flex items-center justify-between"><span class="font-display font-bold text-xl text-violet-950">Tens</span><span class="font-display font-bold text-3xl text-violet-900">' + t + '</span></div>' +
              '<div class="flex flex-wrap gap-2 min-h-[82px]">' + (tBlocks || '<span class="text-violet-400 font-bold text-xl m-auto">0</span>') + '</div>' +
              '<div class="flex gap-2">' +
                '<button type="button" id="b10-add-t" class="flex-1 min-h-[72px] rounded-2xl bg-violet-600 text-white font-display font-bold text-2xl">+10</button>' +
                '<button type="button" id="b10-sub-t" class="min-w-[72px] min-h-[72px] rounded-2xl bg-white border-2 border-violet-400 text-violet-900 font-display font-bold text-2xl">−10</button>' +
              '</div>' +
            '</div>' +
            '<div class="rounded-3xl bg-fuchsia-50 border-3 border-fuchsia-300 p-3 space-y-2">' +
              '<div class="flex items-center justify-between"><span class="font-display font-bold text-xl text-fuchsia-950">Ones</span><span class="font-display font-bold text-3xl text-fuchsia-900">' + u + '</span></div>' +
              '<div class="flex flex-wrap gap-2 min-h-[82px]">' + (uBlocks || '<span class="text-fuchsia-400 font-bold text-xl m-auto">0</span>') + '</div>' +
              '<div class="flex gap-2">' +
                '<button type="button" id="b10-add-u" class="flex-1 min-h-[72px] rounded-2xl bg-fuchsia-600 text-white font-display font-bold text-2xl">+1</button>' +
                '<button type="button" id="b10-sub-u" class="min-w-[72px] min-h-[72px] rounded-2xl bg-white border-2 border-fuchsia-400 text-fuchsia-900 font-display font-bold text-2xl">−1</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          // Check + Unpack Action Bar
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<button type="button" id="b10-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">' + (o.cta || "Check ✓") + '</button>' +
          '</div>' +
        '</div>';

      container.querySelector("#b10-add-h").addEventListener("click", () => { if (h < 9) { h++; api && api.playSfx("crystal"); draw(); } });
      container.querySelector("#b10-sub-h").addEventListener("click", () => { if (h > 0) { h--; api && api.playSfx("pop"); draw(); } });
      container.querySelector("#b10-add-t").addEventListener("click", () => { t++; tryAutoBundle(); api && api.playSfx("sparkle"); draw(); });
      container.querySelector("#b10-sub-t").addEventListener("click", () => {
        if (t > 0) { t--; api && api.playSfx("pop"); draw(); }
        else if (h > 0) { h--; t += 9; api && api.playSfx("unbundle"); api && api.speak("Unpacked one hundred into ten tens!"); draw(); }
      });
      container.querySelector("#b10-add-u").addEventListener("click", () => { u++; tryAutoBundle(); api && api.playSfx("pop"); draw(); });
      container.querySelector("#b10-sub-u").addEventListener("click", () => {
        if (u > 0) { u--; api && api.playSfx("pop"); draw(); }
        else if (t > 0) { t--; u += 9; api && api.playSfx("unbundle"); api && api.speak("Unpacked one ten into ten ones!"); draw(); }
        else if (h > 0) { h--; t += 9; u += 9; api && api.playSfx("unbundle"); api && api.speak("Unpacked one hundred!"); draw(); }
      });

      // Tapping a 100-chest unpacks it into 10 tens!
      container.querySelectorAll(".b10-unpack-h").forEach((b) => b.addEventListener("click", () => {
        if (h > 0 && t <= 10) { h--; t += 10; api && api.playSfx("unbundle"); api && api.speak("Unpacked one hundred into ten tens!"); draw(); }
      }));
      // Tapping a 10-bag unpacks it into 10 ones!
      container.querySelectorAll(".b10-unpack-t").forEach((b) => b.addEventListener("click", () => {
        if (t > 0 && u <= 10) { t--; u += 10; api && api.playSfx("unbundle"); api && api.speak("Unpacked one ten into ten ones!"); draw(); }
      }));
      // Tapping a loose one removes it
      container.querySelectorAll(".b10-rem-u").forEach((b) => b.addEventListener("click", () => {
        if (u > 0) { u--; api && api.playSfx("pop"); draw(); }
      }));

      container.querySelector("#b10-check").addEventListener("click", () => {
        if (o.onCheck) o.onCheck({ h, t, u, total: total() });
        else if (total() === target) {
          api && api.pass(o.successMsg || ("You built " + target + " with place value blocks!"));
        } else {
          api && api.softWrong("You have " + total() + " right now. Try reaching " + target + "!");
        }
      });
    }
    draw();
  }

  // ---- 5. REALISTIC COLOMBIAN PESO COINS & BILLS ($50 to $20,000) ----
  function renderColombianMoney(value) {
    const v = Number(value);
    const coins = {
      50:   { bg: "#e2e8f0", rim: "#94a3b8", text: "#1e293b", label: "$50", sym: "🐻" },
      100:  { bg: "#fde68a", rim: "#d97706", text: "#78350f", label: "$100", sym: "🌿" },
      200:  { bg: "#f1f5f9", rim: "#64748b", text: "#0f172a", label: "$200", sym: "🦜" },
      500:  { bg: "#fef08a", rim: "#94a3b8", text: "#713f12", label: "$500", sym: "🐸", bimetallic: true },
      1000: { bg: "#f8fafc", rim: "#eab308", text: "#713f12", label: "$1.000", sym: "🐢", bimetallic: true }
    };
    const bills = {
      2000:  { bg: "#dbeafe", border: "#2563eb", text: "#1e3a8a", label: "$2.000", accent: "#60a5fa" },
      5000:  { bg: "#fef3c7", border: "#b45309", text: "#78350f", label: "$5.000", accent: "#f59e0b" },
      10000: { bg: "#ffe4e6", border: "#e11d48", text: "#881337", label: "$10.000", accent: "#fb7185" },
      20000: { bg: "#ffedd5", border: "#ea580c", text: "#7c2d12", label: "$20.000", accent: "#fb923c" }
    };
    if (coins[v]) {
      const c = coins[v];
      return '<svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true">' +
        '<circle cx="40" cy="40" r="36" fill="' + c.rim + '" stroke="#334155" stroke-width="2.5"/>' +
        '<circle cx="40" cy="40" r="' + (c.bimetallic ? 26 : 31) + '" fill="' + c.bg + '" stroke="' + c.rim + '" stroke-width="2"/>' +
        '<text x="40" y="34" text-anchor="middle" font-size="16">' + c.sym + '</text>' +
        '<text x="40" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="' + c.text + '" font-family="Fredoka,sans-serif">' + c.label + '</text>' +
      '</svg>';
    }
    const b = bills[v] || bills[2000];
    return '<svg viewBox="0 0 132 72" width="124" height="68" aria-hidden="true">' +
      '<rect x="3" y="4" width="126" height="64" rx="10" fill="' + b.bg + '" stroke="' + b.border + '" stroke-width="3.5"/>' +
      '<rect x="10" y="11" width="112" height="50" rx="6" fill="none" stroke="' + b.accent + '" stroke-width="2" stroke-dasharray="6 3"/>' +
      '<circle cx="30" cy="36" r="14" fill="' + b.accent + '" opacity="0.35"/>' +
      '<text x="76" y="44" text-anchor="middle" font-size="22" font-weight="800" fill="' + b.text + '" font-family="Fredoka,sans-serif">' + b.label + '</text>' +
    '</svg>';
  }

  function mountColombianMoneyReal(container, opts, api) {
    const o = opts || {};
    const target = Number(o.target) || 3500;
    const denoms = o.denoms || [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50];
    const tray = [];

    function sum() { return tray.reduce((a, b) => a + b, 0); }

    function draw() {
      const total = sum();
      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-amber-50 border-3 border-amber-400 p-4 flex flex-wrap items-center justify-between gap-3">' +
            '<div class="font-display font-bold text-2xl text-amber-950">' + H.escapeHtml(o.trayLabel || "Payment Tray") + '</div>' +
            '<div class="px-5 py-2 rounded-2xl bg-white border-3 border-amber-500 font-display font-bold text-3xl text-amber-950">' + H.fmtCOP(total) + '</div>' +
          '</div>' +
          '<div class="min-h-[92px] p-3 rounded-3xl bg-white border-3 border-dashed border-amber-300 flex flex-wrap items-center justify-center gap-2">' +
            (tray.length
              ? tray.map((v, i) => '<button type="button" class="cop-rem hover:scale-95 transition-transform" data-i="' + i + '" title="Tap to remove">' + renderColombianMoney(v) + '</button>').join("")
              : '<span class="font-display font-bold text-xl text-amber-400">Tap coins or bills below</span>') +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            denoms.map((v) => '<button type="button" class="cop-add p-1.5 rounded-2xl bg-white border-2 border-purple-200 shadow-sm hover:scale-105 active:scale-95 min-w-[76px] min-h-[76px] flex items-center justify-center" data-v="' + v + '">' + renderColombianMoney(v) + '</button>').join("") +
          '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="cop-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Clear</button>' +
            '<button type="button" id="cop-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">' + (o.cta || "Check ✓") + '</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".cop-add").forEach((b) => b.addEventListener("click", () => {
        tray.push(Number(b.dataset.v));
        api && api.playSfx("coin");
        draw();
      }));
      container.querySelectorAll(".cop-rem").forEach((b) => b.addEventListener("click", () => {
        tray.splice(Number(b.dataset.i), 1);
        api && api.playSfx("pop");
        draw();
      }));
      container.querySelector("#cop-clear").addEventListener("click", () => { tray.length = 0; api && api.playSfx("pop"); draw(); });
      container.querySelector("#cop-check").addEventListener("click", () => {
        if (o.onCheck) o.onCheck(total, tray);
        else if (total === target) api && api.pass("Exact change! " + H.fmtCOP(target) + "!");
        else api && api.softWrong("Your tray has " + H.fmtCOP(total) + ". We need " + H.fmtCOP(target) + "!");
      });
    }
    draw();
  }

  // ---- 6. DRAGGABLE CM RULER ----
  function mountDraggableRuler(container, opts, api) {
    const o = opts || {};
    const targetCm = Number(o.targetCm) || 7;
    const objOffsetPx = Number(o.objOffsetPx) || 96;
    const pxPerCm = 38;
    let rulerX = 16;

    function draw() {
      const objW = targetCm * pxPerCm;
      let ticks = "";
      for (let cm = 0; cm <= 15; cm++) {
        const x = cm * pxPerCm + 12;
        ticks += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="24" stroke="#78350f" stroke-width="3"/>' +
          '<text x="' + x + '" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="#78350f" font-family="Fredoka,sans-serif">' + cm + '</text>';
      }
      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="relative h-48 rounded-3xl bg-emerald-50 border-3 border-emerald-300 overflow-hidden p-4 select-none" id="dr-area" style="touch-action:none">' +
            '<div style="position:absolute;top:24px;left:' + objOffsetPx + 'px;width:' + objW + 'px;height:44px;border-radius:14px;background:linear-gradient(90deg,#ec4899,#a855f7);border:3px solid #701a75;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:20px">' +
              H.escapeHtml(o.objectLabel || "Magic Ribbon") +
            '</div>' +
            '<div id="dr-ruler" style="position:absolute;top:92px;left:' + rulerX + 'px;cursor:grab;touch-action:none">' +
              '<svg width="' + (15 * pxPerCm + 32) + '" height="64" class="rounded-xl shadow-md">' +
                '<rect x="0" y="0" width="' + (15 * pxPerCm + 32) + '" height="64" rx="10" fill="#fde68a" stroke="#b45309" stroke-width="3"/>' +
                ticks +
              '</svg>' +
            '</div>' +
          '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="dr-left" class="min-w-[72px] min-h-[72px] rounded-2xl bg-amber-100 border-2 border-amber-400 font-display font-bold text-2xl">◀</button>' +
            '<button type="button" id="dr-right" class="min-w-[72px] min-h-[72px] rounded-2xl bg-amber-100 border-2 border-amber-400 font-display font-bold text-2xl">▶</button>' +
          '</div>' +
          '<div id="dr-np"></div>' +
        '</div>';

      const rulerEl = container.querySelector("#dr-ruler");
      let startX = 0, baseLeft = 0;
      rulerEl.addEventListener("pointerdown", (e) => {
        startX = e.clientX; baseLeft = rulerX;
        rulerEl.setPointerCapture(e.pointerId);
      });
      rulerEl.addEventListener("pointermove", (e) => {
        if (!rulerEl.hasPointerCapture(e.pointerId)) return;
        rulerX = Math.max(-40, Math.min(260, baseLeft + (e.clientX - startX)));
        rulerEl.style.left = rulerX + "px";
      });
      container.querySelector("#dr-left").addEventListener("click", () => { rulerX = Math.max(-40, rulerX - 18); rulerEl.style.left = rulerX + "px"; });
      container.querySelector("#dr-right").addEventListener("click", () => { rulerX = Math.min(260, rulerX + 18); rulerEl.style.left = rulerX + "px"; });

      mountInlineNumPad(container.querySelector("#dr-np"), {
        suffix: " cm",
        cta: "Check ✓",
        onPlaySfx: (s) => api && api.playSfx(s),
        onEmpty: () => api && api.softWrong("Type how many centimeters long it is!"),
        onSubmit: (v) => {
          if (Number(v) === targetCm) api && api.pass("Exact measurement! " + targetCm + " cm!");
          else api && api.softWrong("Line up 0 with the left edge and check where the right edge ends!");
        }
      });
    }
    draw();
  }

  // ---- 7. SWIPE-TO-CUT KNIFE (Pizza / Cake Fractions) ----
  function mountSwipeKnife(container, opts, api) {
    const o = opts || {};
    const targetSlices = Number(o.targetSlices) || 4; // 2, 4, 6, 8
    const targetShaded = Number(o.targetShaded) || 1;
    let cuts = 0;
    const neededCuts = targetSlices / 2;
    const shaded = new Set();

    function draw() {
      const slices = cuts === 0 ? 1 : cuts * 2;
      let slicePaths = "";
      if (slices === 1) {
        slicePaths = '<circle cx="120" cy="120" r="96" fill="#fde68a" stroke="#b45309" stroke-width="5"/>';
      } else {
        for (let i = 0; i < slices; i++) {
          const a1 = (i * 2 * Math.PI) / slices - Math.PI / 2;
          const a2 = ((i + 1) * 2 * Math.PI) / slices - Math.PI / 2;
          const x1 = 120 + 96 * Math.cos(a1), y1 = 120 + 96 * Math.sin(a1);
          const x2 = 120 + 96 * Math.cos(a2), y2 = 120 + 96 * Math.sin(a2);
          const large = (a2 - a1) > Math.PI ? 1 : 0;
          const isSel = shaded.has(i);
          slicePaths += '<path class="sk-slice cursor-pointer" data-i="' + i + '" d="M120,120 L' + x1 + ',' + y1 + ' A96,96 0 ' + large + ',1 ' + x2 + ',' + y2 + ' Z" fill="' + (isSel ? '#f43f5e' : '#fde68a') + '" stroke="#92400e" stroke-width="4"/>';
        }
      }

      container.innerHTML =
        '<div class="flex flex-col items-center gap-4">' +
          '<div class="relative select-none" id="sk-pad" style="touch-action:none">' +
            '<svg width="240" height="240" viewBox="0 0 240 240">' +
              '<circle cx="120" cy="120" r="106" fill="#d97706" stroke="#78350f" stroke-width="4"/>' +
              slicePaths +
            '</svg>' +
          '</div>' +
          '<div class="font-display font-bold text-3xl text-purple-950">' + shaded.size + ' / ' + slices + '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="sk-cut" class="min-h-[72px] px-6 rounded-2xl bg-amber-100 border-3 border-amber-500 font-display font-bold text-2xl text-amber-950">🔪 Slice</button>' +
            '<button type="button" id="sk-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Reset</button>' +
            '<button type="button" id="sk-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check ✓</button>' +
          '</div>' +
        '</div>';

      const pad = container.querySelector("#sk-pad");
      let sx = 0, sy = 0;
      pad.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; });
      pad.addEventListener("pointerup", (e) => {
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 55 && cuts < 4) {
          cuts++; shaded.clear();
          api && api.playSfx("cut");
          draw();
        }
      });

      container.querySelectorAll(".sk-slice").forEach((p) => p.addEventListener("click", () => {
        const i = Number(p.dataset.i);
        if (shaded.has(i)) shaded.delete(i); else shaded.add(i);
        api && api.playSfx("pop");
        draw();
      }));
      container.querySelector("#sk-cut").addEventListener("click", () => {
        if (cuts < 4) { cuts++; shaded.clear(); api && api.playSfx("cut"); draw(); }
      });
      container.querySelector("#sk-reset").addEventListener("click", () => { cuts = 0; shaded.clear(); draw(); });
      container.querySelector("#sk-check").addEventListener("click", () => {
        if (slices === targetSlices && shaded.size === targetShaded) {
          api && api.pass("Delicious! You made " + targetShaded + "/" + targetSlices + "!");
        } else {
          api && api.softWrong("Swipe across to cut into " + targetSlices + " equal slices, then tap " + targetShaded + "!");
        }
      });
    }
    draw();
  }

  // ---- 8. PRESS-AND-HOLD POURING PITCHER ----
  function mountHoldPourPitcher(container, opts, api) {
    const o = opts || {};
    const maxMl = Number(o.maxMl) || 1000;
    const targetMl = Number(o.targetMl) || 500;
    const stepMl = Number(o.stepMl) || 50;
    let level = 0;
    let timer = null;

    // Build the DOM ONCE. Pouring only updates the liquid + label, so the held button
    // is never destroyed before pointerup (which used to leave the interval running).
    container.innerHTML =
      '<div class="flex flex-col items-center gap-4">' +
        '<div class="relative w-40 h-56 rounded-b-3xl border-4 border-sky-600 bg-sky-50 overflow-hidden shadow-inner">' +
          '<div class="hp-liquid absolute bottom-0 left-0 right-0 bg-gradient-to-t from-fuchsia-500 to-pink-400 transition-all duration-150" style="height:0%"></div>' +
          '<div class="hp-label absolute inset-0 flex items-center justify-center font-display font-bold text-3xl text-purple-950 drop-shadow">0 mL</div>' +
        '</div>' +
        '<div class="flex flex-wrap justify-center gap-3">' +
          '<button type="button" id="hp-pour" class="min-h-[72px] px-8 rounded-2xl bg-sky-500 text-white font-display font-bold text-2xl shadow-md select-none" style="touch-action:none">🫗 Hold to Pour</button>' +
          '<button type="button" id="hp-empty" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Empty</button>' +
          '<button type="button" id="hp-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check ✓</button>' +
        '</div>' +
      '</div>';

    const liquid = container.querySelector(".hp-liquid");
    const label = container.querySelector(".hp-label");
    const pourBtn = container.querySelector("#hp-pour");

    function paint() {
      const pct = Math.min(100, Math.round((level / maxMl) * 100));
      liquid.style.height = pct + "%";
      label.textContent = level + " mL";
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      pourBtn.classList.remove("brightness-90");
    }
    function addStep() {
      if (!pourBtn.isConnected) { cleanup(); return; }
      if (level < maxMl) {
        level = Math.min(maxMl, level + stepMl);
        api && api.playSfx("pour");
        paint();
      }
      if (level >= maxMl) stop();
    }
    function onVisibility() { if (document.hidden) stop(); }
    function cleanup() {
      stop();
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", onVisibility);
    }

    pourBtn.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button > 0) return;
      try { pourBtn.setPointerCapture(e.pointerId); } catch (err) {}
      stop();
      pourBtn.classList.add("brightness-90");
      addStep();
      if (level < maxMl && !timer) timer = setInterval(addStep, 260);
    });
    ["pointerup", "pointercancel", "pointerleave", "lostpointercapture"].forEach((ev) => pourBtn.addEventListener(ev, stop));
    // Safety nets: finger lifted anywhere, gesture cancelled, window lost focus, tab hidden.
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", onVisibility);
    pourBtn.addEventListener("contextmenu", (e) => e.preventDefault());

    container.querySelector("#hp-empty").addEventListener("click", () => { stop(); level = 0; paint(); });
    container.querySelector("#hp-check").addEventListener("click", () => {
      stop();
      if (level === targetMl) api && api.pass("Perfect pour! " + targetMl + " mL!");
      else api && api.softWrong("You poured " + level + " mL. Try reaching " + targetMl + " mL!");
    });
    paint();
  }

  // ---- 9. ANIMATED TILTING BALANCE SCALE ----
  function mountAnimatedBalance(container, opts, api) {
    const o = opts || {};
    const leftVal = Number(o.leftVal) || 120;
    let rightVal = Number(o.startRight) || 0;
    const weights = o.weights || [100, 50, 20, 10, 5, 1];

    function draw() {
      const diff = rightVal - leftVal;
      const angle = Math.max(-16, Math.min(16, diff * 0.25));
      container.innerHTML =
        '<div class="flex flex-col items-center gap-4">' +
          '<svg width="340" height="170" viewBox="0 0 340 170">' +
            '<polygon points="150,158 190,158 170,84" fill="#7c3aed"/>' +
            '<g transform="rotate(' + angle + ' 170 84)">' +
              '<rect x="44" y="78" width="252" height="10" rx="5" fill="#4c1d95"/>' +
              '<rect x="36" y="42" width="84" height="36" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
              '<text x="78" y="68" text-anchor="middle" font-size="24" font-weight="800" fill="#0c4a6e" font-family="Fredoka,sans-serif">' + leftVal + '</text>' +
              '<rect x="220" y="42" width="84" height="36" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="3"/>' +
              '<text x="262" y="68" text-anchor="middle" font-size="24" font-weight="800" fill="#831843" font-family="Fredoka,sans-serif">' + rightVal + '</text>' +
            '</g>' +
            '<circle cx="170" cy="84" r="10" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
          '</svg>' +
          '<div class="flex flex-wrap justify-center gap-2.5">' +
            weights.map((w) => '<button type="button" class="ab-w min-w-[76px] min-h-[72px] rounded-2xl bg-white border-3 border-purple-300 font-display font-bold text-2xl text-purple-950 shadow-sm" data-w="' + w + '">+' + w + '</button>').join("") +
          '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="ab-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl">↺ Reset</button>' +
            '<button type="button" id="ab-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".ab-w").forEach((b) => b.addEventListener("click", () => {
        rightVal += Number(b.dataset.w);
        api && api.playSfx("snap");
        draw();
      }));
      container.querySelector("#ab-reset").addEventListener("click", () => { rightVal = Number(o.startRight) || 0; draw(); });
      container.querySelector("#ab-check").addEventListener("click", () => {
        if (rightVal === leftVal) api && api.pass("Balanced! Both sides equal " + leftVal + "!");
        else api && api.softWrong("Left is " + leftVal + " and right is " + rightVal + ". Make them equal!");
      });
    }
    draw();
  }

  // ---- 10. REAL ROTATABLE & FLIPPABLE TANGRAM ----
  function mountRealTangram(container, opts, api) {
    const o = opts || {};
    const pieces = (o.pieces || [
      { id: "big1", color: "#ec4899", points: "0,0 80,0 0,80", targetX: 60, targetY: 60, targetRot: 0 },
      { id: "big2", color: "#8b5cf6", points: "0,0 80,0 80,80", targetX: 140, targetY: 60, targetRot: 0 },
      { id: "sq",   color: "#f59e0b", points: "0,0 48,0 48,48 0,48", targetX: 100, targetY: 140, targetRot: 0 }
    ]).map((p) => Object.assign({ rot: 0, flip: 1, placed: false }, p));
    let selected = 0;

    function draw() {
      const sel = pieces[selected];
      container.innerHTML =
        '<div class="flex flex-col items-center gap-4">' +
          '<svg width="280" height="220" viewBox="0 0 280 220" class="rounded-3xl bg-cyan-50 border-3 border-cyan-300">' +
            pieces.map((p, i) =>
              '<g class="tg-slot cursor-pointer" data-i="' + i + '" transform="translate(' + p.targetX + ',' + p.targetY + ')">' +
                '<polygon points="' + p.points + '" fill="' + (p.placed ? p.color : '#cbd5e1') + '" stroke="' + (i === selected ? '#0f172a' : '#64748b') + '" stroke-width="3" opacity="' + (p.placed ? 0.95 : 0.45) + '" transform="rotate(' + (p.placed ? p.targetRot : 0) + ') scale(' + (p.placed ? 1 : 1) + ',1)"/>' +
              '</g>'
            ).join("") +
          '</svg>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            pieces.map((p, i) =>
              '<button type="button" class="tg-pick min-w-[76px] min-h-[76px] rounded-2xl border-3 flex items-center justify-center ' + (i === selected ? 'border-purple-600 bg-purple-50 ring-4 ring-purple-200' : 'border-slate-300 bg-white') + '" data-i="' + i + '">' +
                '<svg width="56" height="56" viewBox="-10 -10 100 100"><polygon points="' + p.points + '" fill="' + p.color + '" transform="rotate(' + p.rot + ' 40 40) scale(' + p.flip + ',1)"/></svg>' +
              '</button>'
            ).join("") +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="tg-rot" class="min-w-[84px] min-h-[72px] px-5 rounded-2xl bg-sky-100 border-2 border-sky-400 font-display font-bold text-2xl">↻ Rotate</button>' +
            '<button type="button" id="tg-flip" class="min-w-[84px] min-h-[72px] px-5 rounded-2xl bg-pink-100 border-2 border-pink-400 font-display font-bold text-2xl">⇄ Flip</button>' +
            '<button type="button" id="tg-place" class="btn-magic min-h-[72px] px-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Place ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".tg-pick").forEach((b) => b.addEventListener("click", () => { selected = Number(b.dataset.i); api && api.playSfx("pop"); draw(); }));
      container.querySelectorAll(".tg-slot").forEach((g) => g.addEventListener("click", () => {
        const i = Number(g.dataset.i);
        if (i === selected) { pieces[i].placed = true; api && api.playSfx("snap"); draw(); checkDone(); }
      }));
      container.querySelector("#tg-rot").addEventListener("click", () => { sel.rot = (sel.rot + 45) % 360; api && api.playSfx("pop"); draw(); });
      container.querySelector("#tg-flip").addEventListener("click", () => { sel.flip = sel.flip * -1; api && api.playSfx("pop"); draw(); });
      container.querySelector("#tg-place").addEventListener("click", () => {
        sel.placed = true; api && api.playSfx("snap"); draw(); checkDone();
      });
    }
    function checkDone() {
      if (pieces.every((p) => p.placed)) api && api.pass("Amazing Tangram! Every piece fits!");
    }
    draw();
  }

  // ---- 11 & 12. INTERACTIVE CALENDAR & CLOCK ALIASES (large >=72px) ----
  function mountInteractiveCalendar(container, q, api) { return mountMagicCalendar(container, q, api); }
  function mountInteractiveClock(container, q, api) { return W.mountDraggableClock(container, q, api); }

  Object.assign(W, {
    showHandDemo,
    mountDragSnap,
    mountBarModel,
    mountBaseTenReal,
    renderColombianMoney,
    mountColombianMoneyReal,
    mountDraggableRuler,
    mountSwipeKnife,
    mountHoldPourPitcher,
    mountAnimatedBalance,
    mountRealTangram,
    mountInteractiveCalendar,
    mountInteractiveClock,
    mountInlineNumPad,
    mountInlineNumPad,
    mountNumPad,
    mountSingaporeBarCPA,
    mountErrorDetective,
    mountWeightScale,
    mountPourJuice,
    mountMagicCalendar,
    mountTangram,
    mountBeadNecklace,
    mountSockPairer,
    mountSecretGrid,
    mountClipMeasure,
    mountEstimateSlider,
    mountClockSkip5,
    mountShadowBox3D,
    mountShapeHunterScene,
    mountDominoChain
  });
})(window);
