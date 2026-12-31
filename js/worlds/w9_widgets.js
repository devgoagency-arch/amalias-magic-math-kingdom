/* World 9: Pattern Train — Custom 20X Tactile Widgets (Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  // Distinct shape + color + SVG icon bead catalog (never color-only!)
  const BEAD_TYPES = {
    star:      { id: "star",      icon: "star",         label: "Star",      bg: "#fef3c7", border: "#d97706", shape: "rounded-full" },
    crystal:   { id: "crystal",   icon: "crystal",      label: "Crystal",   bg: "#f3e8ff", border: "#9333ea", shape: "rounded-2xl" },
    flower:    { id: "flower",    icon: "flower",       label: "Flower",    bg: "#fce7f3", border: "#db2777", shape: "rounded-full" },
    berry:     { id: "berry",     icon: "strawberry",   label: "Berry",     bg: "#fee2e2", border: "#dc2626", shape: "rounded-3xl" },
    butterfly: { id: "butterfly", icon: "butterfly",    label: "Butterfly", bg: "#e0f2fe", border: "#0284c7", shape: "rounded-2xl" },
    gold:      { id: "gold",      icon: "crystal-gold", label: "Gold",      bg: "#ffedd5", border: "#ea580c", shape: "rounded-xl" }
  };

  function beadHtml(typeId, size) {
    const b = BEAD_TYPES[typeId] || BEAD_TYPES.star;
    const sz = size || 44;
    return '<span class="inline-flex items-center justify-center ' + b.shape + '" style="width:' + (sz + 14) + 'px;height:' + (sz + 14) + 'px;background:' + b.bg + ';border:3px solid ' + b.border + ';box-shadow:0 3px 0 rgba(0,0,0,0.12)">' +
      Art.icon(b.icon, sz) +
    '</span>';
  }

  function mochiSvg(happy) {
    return '<svg width="78" height="78" viewBox="0 0 80 80" class="shrink-0">' +
      '<polygon points="16,32 24,10 38,24" fill="#fde68a" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="64,32 56,10 42,24" fill="#fde68a" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="40" cy="46" r="26" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
      (happy
        ? '<path d="M27,44 Q31,38 35,44" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>' +
          '<path d="M45,44 Q49,38 53,44" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>' +
          '<path d="M33,54 Q40,62 47,54" fill="none" stroke="#db2777" stroke-width="3.5" stroke-linecap="round"/>'
        : '<circle cx="31" cy="44" r="4" fill="#78350f"/><circle cx="49" cy="44" r="4" fill="#78350f"/>' +
          '<path d="M34,58 Q40,52 46,58" fill="none" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>') +
      '<polygon points="37,49 43,49 40,53" fill="#f472b6"/>' +
      '<circle cx="24" cy="51" r="4" fill="#fbcfe8" opacity="0.8"/><circle cx="56" cy="51" r="4" fill="#fbcfe8" opacity="0.8"/>' +
    '</svg>';
  }

  function locomotiveSvg() {
    return '<svg width="86" height="72" viewBox="0 0 120 96" class="shrink-0">' +
      '<circle cx="24" cy="14" r="9" fill="#fed7aa" opacity="0.85"/>' +
      '<circle cx="42" cy="10" r="11" fill="#ffedd5" opacity="0.75"/>' +
      '<rect x="18" y="22" width="16" height="22" rx="4" fill="#9a3412" stroke="#431407" stroke-width="3"/>' +
      '<rect x="12" y="42" width="60" height="32" rx="8" fill="#ea580c" stroke="#7c2d12" stroke-width="3"/>' +
      '<rect x="64" y="24" width="44" height="50" rx="8" fill="#c2410c" stroke="#7c2d12" stroke-width="3"/>' +
      '<rect x="74" y="34" width="24" height="18" rx="4" fill="#fef08a" stroke="#7c2d12" stroke-width="2.5"/>' +
      '<polygon points="12,56 2,74 12,74" fill="#fbbf24" stroke="#7c2d12" stroke-width="2.5"/>' +
      '<circle cx="28" cy="78" r="11" fill="#334155" stroke="#0f172a" stroke-width="3"/><circle cx="28" cy="78" r="4" fill="#fbbf24"/>' +
      '<circle cx="58" cy="78" r="11" fill="#334155" stroke="#0f172a" stroke-width="3"/><circle cx="58" cy="78" r="4" fill="#fbbf24"/>' +
      '<circle cx="92" cy="78" r="11" fill="#334155" stroke="#0f172a" stroke-width="3"/><circle cx="92" cy="78" r="4" fill="#fbbf24"/>' +
    '</svg>';
  }

  // ---- HELPER: Pointer Drag + Tap-Fallback Wiring ----
  function attachDragOrTap(root, pieceSelector, slotSelector, onDrop) {
    let selectedPieceId = null;

    function clearSelection() {
      selectedPieceId = null;
      root.querySelectorAll(pieceSelector).forEach((el) => el.classList.remove("ring-4", "ring-amber-400", "scale-105"));
    }

    root.querySelectorAll(pieceSelector).forEach((piece) => {
      let dragging = false;
      let moved = false;
      let ghost = null;
      let startX = 0, startY = 0;

      piece.addEventListener("pointerdown", (e) => {
        if (piece.disabled) return;
        e.preventDefault();
        dragging = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        piece.setPointerCapture(e.pointerId);
      });

      piece.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) > 10) {
          moved = true;
          ghost = piece.cloneNode(true);
          ghost.style.position = "fixed";
          ghost.style.pointerEvents = "none";
          ghost.style.zIndex = "9999";
          ghost.style.opacity = "0.92";
          ghost.style.transform = "scale(1.1)";
          ghost.style.left = (e.clientX - 38) + "px";
          ghost.style.top = (e.clientY - 38) + "px";
          document.body.appendChild(ghost);
        }
        if (ghost) {
          ghost.style.left = (e.clientX - 38) + "px";
          ghost.style.top = (e.clientY - 38) + "px";
          root.querySelectorAll(slotSelector).forEach((s) => {
            const r = s.getBoundingClientRect();
            const over = e.clientX >= r.left - 12 && e.clientX <= r.right + 12 && e.clientY >= r.top - 12 && e.clientY <= r.bottom + 12;
            s.classList.toggle("ring-4", over);
            s.classList.toggle("ring-amber-400", over);
          });
        }
      });

      function endDrag(e) {
        if (!dragging) return;
        dragging = false;
        if (ghost) {
          ghost.remove();
          ghost = null;
        }
        root.querySelectorAll(slotSelector).forEach((s) => s.classList.remove("ring-4", "ring-amber-400"));

        if (moved) {
          let hitSlot = null;
          root.querySelectorAll(slotSelector).forEach((s) => {
            const r = s.getBoundingClientRect();
            if (e.clientX >= r.left - 16 && e.clientX <= r.right + 16 && e.clientY >= r.top - 16 && e.clientY <= r.bottom + 16) {
              hitSlot = s;
            }
          });
          if (hitSlot) {
            clearSelection();
            onDrop(piece.dataset.piece, hitSlot.dataset.slot);
          }
        } else {
          // Tap-to-select fallback
          const pid = piece.dataset.piece;
          if (selectedPieceId === pid) {
            clearSelection();
          } else {
            clearSelection();
            selectedPieceId = pid;
            piece.classList.add("ring-4", "ring-amber-400", "scale-105");
          }
        }
      }

      piece.addEventListener("pointerup", endDrag);
      piece.addEventListener("pointercancel", endDrag);
    });

    root.querySelectorAll(slotSelector).forEach((slot) => {
      slot.addEventListener("click", () => {
        if (selectedPieceId) {
          const pid = selectedPieceId;
          clearSelection();
          onDrop(pid, slot.dataset.slot);
        }
      });
    });
  }

  // =========================================================================
  // LEVEL 1: MAGIC BEAD NECKLACE (Drag beads to complete OR create a pattern!)
  // =========================================================================
  function mountBeadNecklace20X(stage, q, api) {
    const mode = q.mode || "complete"; // "complete" | "create"
    const palette = q.palette || ["star", "crystal", "flower"];
    let placed = {}; // slotIdx -> beadId
    let pipContinued = false;
    let demoShown = false;

    function draw() {
      if (mode === "create") {
        const unitLen = q.unitLen || 3;
        const unitArr = [];
        for (let i = 0; i < unitLen; i++) unitArr.push(placed[i] || null);
        const unitFull = unitArr.every(Boolean);
        const fullBeads = pipContinued ? [...unitArr, ...unitArr, ...unitArr] : [...unitArr, null, null, null];

        stage.innerHTML =
          '<div class="space-y-4">' +
            '<div class="rounded-3xl bg-gradient-to-r from-orange-50 via-amber-50 to-rose-50 border-3 border-orange-300 p-4 shadow-sm">' +
              '<div class="flex items-center justify-between gap-3 mb-3">' +
                '<div class="flex items-center gap-3">' + Art.icon("owl", 52) +
                  '<span class="font-display font-bold text-2xl text-orange-950">' +
                    (pipContinued ? "Pip repeated your unit!" : "Build a " + unitLen + "-bead pattern unit!") +
                  '</span>' +
                '</div>' +
                '<span class="font-display font-bold text-xl px-3 py-1 rounded-full bg-white border-2 border-orange-300 text-orange-800">' +
                  unitArr.filter(Boolean).length + ' / ' + unitLen +
                '</span>' +
              '</div>' +
              '<div class="relative flex flex-wrap items-center justify-center gap-2 py-4 px-3 rounded-2xl bg-white/80 border-2 border-amber-200">' +
                '<div class="absolute left-4 right-4 top-1/2 h-2 bg-amber-400 rounded-full -translate-y-1/2 z-0"></div>' +
                fullBeads.map((bid, i) => {
                  const isEditable = i < unitLen && !pipContinued;
                  if (isEditable) {
                    return '<button type="button" class="w9-slot relative z-10 min-w-[74px] min-h-[74px] rounded-2xl flex items-center justify-center transition-all ' +
                      (bid ? 'bg-white border-3 border-emerald-400 shadow-md' : 'bg-amber-50 border-3 border-dashed border-orange-400 animate-pulse') +
                      '" data-slot="' + i + '">' +
                      (bid ? beadHtml(bid, 42) : '<span class="font-display font-bold text-3xl text-orange-500">' + (i + 1) + '</span>') +
                    '</button>';
                  }
                  return '<div class="relative z-10 min-w-[68px] min-h-[68px] rounded-2xl flex items-center justify-center ' +
                    (bid ? 'bg-emerald-50 border-3 border-emerald-400 shadow-sm' : 'bg-slate-100 border-2 border-dashed border-slate-300 opacity-70') + '">' +
                    (bid ? beadHtml(bid, 40) : '<span class="font-display font-bold text-2xl text-slate-400">?</span>') +
                  '</div>';
                }).join("") +
              '</div>' +
            '</div>' +
            (!pipContinued ? (
              '<div class="flex flex-wrap items-center justify-center gap-3">' +
                palette.map((pid) =>
                  '<button type="button" class="w9-piece min-w-[80px] min-h-[80px] p-2 rounded-2xl bg-white border-3 border-orange-300 shadow-md flex flex-col items-center justify-center cursor-grab active:scale-95" style="touch-action:none" data-piece="' + pid + '">' +
                    beadHtml(pid, 44) +
                  '</button>'
                ).join("") +
              '</div>'
            ) : '') +
            '<div class="flex flex-wrap items-center justify-center gap-3">' +
              (!pipContinued
                ? '<button type="button" id="w9-l1-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Clear</button>' +
                  '<button type="button" id="w9-l1-pip" class="btn-magic min-h-[72px] px-8 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-2xl ' + (unitFull ? '' : 'opacity-60') + '">Watch Pip Continue! ✨</button>'
                : '<button type="button" id="w9-l1-done" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Looks Great! ✓</button>') +
            '</div>' +
          '</div>';

        if (!pipContinued) {
          attachDragOrTap(stage, ".w9-piece", ".w9-slot", (pid, slotIdx) => {
            placed[Number(slotIdx)] = pid;
            api.playSfx("snap");
            draw();
          });
          stage.querySelector("#w9-l1-clear").addEventListener("click", () => { placed = {}; api.playSfx("pop"); draw(); });
          stage.querySelector("#w9-l1-pip").addEventListener("click", () => {
            if (!unitFull) { api.softWrong("Put a bead in every numbered spot first!"); return; }
            const uniqueCount = new Set(unitArr).size;
            if (uniqueCount < 2) { api.softWrong("Use at least 2 different beads so it makes a pattern!"); return; }
            pipContinued = true;
            api.playSfx("correct");
            api.speak("Look! I repeated your " + unitLen + " bead pattern!");
            draw();
          });
        } else {
          stage.querySelector("#w9-l1-done").addEventListener("click", () => {
            api.pass("Awesome! You created a repeating " + unitLen + "-bead pattern!");
          });
        }
        return;
      }

      // COMPLETE MODE: 2 or 3 missing slots on the necklace
      const seq = q.sequence;
      const missingIndices = q.missingIndices;

      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-r from-orange-50 via-amber-50 to-pink-50 border-3 border-orange-300 p-4 shadow-sm">' +
            '<div class="relative flex flex-wrap items-center justify-center gap-2 py-4 px-2 rounded-2xl bg-white/80 border-2 border-amber-200">' +
              '<div class="absolute left-3 right-3 top-1/2 h-2 bg-amber-400 rounded-full -translate-y-1/2 z-0"></div>' +
              seq.map((bid, i) => {
                const isMiss = missingIndices.includes(i);
                if (!isMiss) {
                  return '<div class="relative z-10 w9-fixed-bead min-w-[66px] min-h-[66px] flex items-center justify-center" data-idx="' + i + '">' +
                    beadHtml(bid, 42) +
                  '</div>';
                }
                const cur = placed[i];
                return '<button type="button" class="w9-slot relative z-10 min-w-[74px] min-h-[74px] rounded-2xl flex items-center justify-center transition-all ' +
                  (cur ? 'bg-white border-3 border-orange-500 shadow-md' : 'bg-amber-50 border-3 border-dashed border-orange-500 animate-pulse') +
                  '" data-slot="' + i + '">' +
                  (cur ? beadHtml(cur, 42) : '<span class="font-display font-bold text-3xl text-orange-600">?</span>') +
                '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            palette.map((pid) =>
              '<button type="button" class="w9-piece min-w-[82px] min-h-[82px] p-2 rounded-2xl bg-white border-3 border-orange-300 shadow-md flex items-center justify-center cursor-grab active:scale-95" style="touch-action:none" data-piece="' + pid + '">' +
                beadHtml(pid, 46) +
              '</button>'
            ).join("") +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<button type="button" id="w9-l1-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Reset</button>' +
            '<button type="button" id="w9-l1-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Necklace ✓</button>' +
          '</div>' +
        '</div>';

      attachDragOrTap(stage, ".w9-piece", ".w9-slot", (pid, slotIdx) => {
        placed[Number(slotIdx)] = pid;
        api.playSfx("snap");
        draw();
      });

      stage.querySelector("#w9-l1-reset").addEventListener("click", () => { placed = {}; api.playSfx("pop"); draw(); });
      stage.querySelector("#w9-l1-check").addEventListener("click", () => {
        const allFilled = missingIndices.every((i) => !!placed[i]);
        if (!allFilled) { api.softWrong("Fill every glowing question mark on the necklace!"); return; }
        const ok = missingIndices.every((i) => placed[i] === seq[i]);
        if (ok) {
          api.pass("Beautiful necklace! You spotted the repeating pattern unit!");
        } else {
          api.softWrong("Say the bead names out loud from the start to find what comes next!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const p0 = stage.querySelector(".w9-piece");
        const s0 = stage.querySelector(".w9-slot");
        if (p0 && s0) setTimeout(() => api.showHandDemo(p0, s0, { demoKey: "w9-l1-bead" }), 350);
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 2: NUMBER TRAIN CARS (Couple car + discover/apply +7, -6, +15, +25)
  // =========================================================================
  function mountNumberTrain20X(stage, q, api) {
    const seq = q.seq; // 5 numbers
    const missIdx = q.missIdx;
    const step = q.step;
    const hideRule = !!q.hideRule;
    let coupled = false;
    let ruleFound = !hideRule;
    let demoShown = false;

    const stepStr = step > 0 ? "+" + step : "−" + Math.abs(step);

    function draw() {
      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-sky-50 to-orange-50 border-3 border-orange-300 p-4 shadow-sm overflow-x-auto">' +
            '<div class="flex items-end justify-start gap-0.5 py-1">' +
              locomotiveSvg() +
              seq.map((n, i) => {
                const isMiss = i === missIdx;
                const arc = i > 0
                  ? '<div class="flex flex-col items-center -mx-1 mb-10">' +
                      '<span class="font-display font-bold text-xl px-2.5 py-0.5 rounded-full ' +
                        (ruleFound ? 'bg-amber-200 text-amber-950 border-2 border-amber-500' : 'bg-purple-100 text-purple-900 border-2 border-purple-400 animate-pulse') + '">' +
                        (ruleFound ? stepStr : '?') +
                      '</span>' +
                      '<svg width="28" height="18" viewBox="0 0 42 22"><path d="M4,18 Q21,2 38,16" fill="none" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round"/><polygon points="33,10 41,17 31,19" fill="#ea580c"/></svg>' +
                    '</div>'
                  : '';

                if (isMiss && !coupled) {
                  return arc +
                    '<button type="button" id="w9-car-slot" class="w9-car-slot min-w-[74px] min-h-[76px] rounded-2xl border-3 border-dashed border-orange-500 bg-orange-100/70 flex flex-col items-center justify-center animate-pulse" data-slot="missing">' +
                      '<span class="font-display font-bold text-3xl text-orange-600">+ 🚃</span>' +
                    '</button>';
                }
                return arc +
                  '<div class="min-w-[72px] min-h-[76px] rounded-2xl border-3 flex flex-col items-center justify-center shadow-md px-2 ' +
                    (isMiss ? 'bg-amber-100 border-amber-500 ring-4 ring-amber-300' : 'bg-white border-orange-400') + '">' +
                    '<span class="font-display font-bold text-2xl sm:text-3xl text-orange-950">' + (isMiss ? '?' : n) + '</span>' +
                    '<div class="flex gap-5 mt-1"><span class="w-4 h-4 rounded-full bg-slate-700"></span><span class="w-4 h-4 rounded-full bg-slate-700"></span></div>' +
                  '</div>';
              }).join("") +
            '</div>' +
            '<div class="h-2.5 bg-amber-800/70 rounded-full mt-1"></div>' +
          '</div>' +

          (!coupled ? (
            '<div class="flex flex-col items-center gap-3">' +
              '<button type="button" id="w9-loose-car" class="w9-car-piece min-w-[130px] min-h-[82px] px-5 rounded-2xl bg-gradient-to-b from-amber-300 to-orange-400 border-3 border-orange-700 shadow-lg flex items-center justify-center gap-2 cursor-grab" style="touch-action:none" data-piece="car">' +
                Art.icon("train-car", 44) +
                '<span class="font-display font-bold text-2xl text-white">Couple Car</span>' +
              '</button>' +
            '</div>'
          ) : !ruleFound ? (
            '<div class="rounded-3xl bg-white border-3 border-purple-300 p-4 text-center space-y-3">' +
              '<div class="font-display font-bold text-2xl text-purple-950">Step 1: What is the jump between cars?</div>' +
              '<div id="w9-rule-np"></div>' +
            '</div>'
          ) : (
            '<div class="rounded-3xl bg-white border-3 border-orange-300 p-4 text-center space-y-3">' +
              '<div class="font-display font-bold text-2xl text-orange-950">Type the missing car number!</div>' +
              '<div id="w9-car-np"></div>' +
            '</div>'
          )) +
        '</div>';

      if (!coupled) {
        attachDragOrTap(stage, ".w9-car-piece", ".w9-car-slot", () => {
          coupled = true;
          api.playSfx("snap");
          api.speak(ruleFound ? "Car coupled! Now type the missing number!" : "Car coupled! First find the jump rule!");
          draw();
        });
        if (!demoShown) {
          demoShown = true;
          const p = stage.querySelector("#w9-loose-car");
          const s = stage.querySelector("#w9-car-slot");
          if (p && s) setTimeout(() => api.showHandDemo(p, s, { demoKey: "w9-l2-car" }), 350);
        }
      } else if (!ruleFound) {
        W.mountInlineNumPad(stage.querySelector("#w9-rule-np"), {
          prefix: step > 0 ? "+" : "−",
          cta: "Lock Rule ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type how much each car jumps!"),
          onSubmit: (v) => {
            if (Number(v) === Math.abs(step)) {
              ruleFound = true;
              api.playSfx("correct");
              api.speak("Yes! Each car changes by " + (step > 0 ? "plus " + step : "minus " + Math.abs(step)) + ". Now find the missing car!");
              draw();
            } else {
              api.softWrong("Compare " + seq[0] + " and " + seq[1] + ". How far apart are they?");
            }
          }
        });
      } else {
        W.mountInlineNumPad(stage.querySelector("#w9-car-np"), {
          cta: "Depart Train ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type the missing train car number!"),
          onSubmit: (v) => {
            if (Number(v) === seq[missIdx]) {
              api.pass("Choo-choo! Every car follows the " + stepStr + " rule!");
            } else {
              const prev = missIdx > 0 ? seq[missIdx - 1] : null;
              api.softWrong(prev !== null
                ? "Start at " + prev + " and jump " + stepStr + "!"
                : "Work backward from " + seq[1] + " using the " + stepStr + " rule!");
            }
          }
        });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 3: SECRET RULE DOORS (Test & sort tickets into Green/Red gates, then snap rule!)
  // =========================================================================
  function mountSecretRuleDoors(stage, q, api) {
    const allowedEx = q.allowedExamples;
    const blockedEx = q.blockedExamples;
    const testTickets = q.testTickets; // [{ val, allow: bool }]
    const ruleTiles = q.ruleTiles; // [{ id, label, correct: bool }]
    let sorted = {}; // val -> "green" | "red"
    let phase = "sort"; // "sort" | "rule"
    let pickedRule = null;
    let demoShown = false;

    function draw() {
      const remaining = testTickets.filter((t) => !sorted[t.val]);
      const allSorted = remaining.length === 0;

      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            // GREEN GATE
            '<button type="button" class="w9-gate rounded-3xl bg-emerald-50 border-3 border-emerald-500 p-4 text-left shadow-sm transition-all" data-slot="green">' +
              '<div class="flex items-center justify-between mb-2">' +
                '<span class="font-display font-bold text-2xl text-emerald-900">🚪 OPEN GATE ✓</span>' +
                Art.icon("star", 36) +
              '</div>' +
              '<div class="flex flex-wrap gap-2">' +
                allowedEx.concat(testTickets.filter((t) => sorted[t.val] === "green").map((t) => t.val)).map((n) =>
                  '<span class="px-3.5 py-1.5 rounded-xl bg-emerald-200 border-2 border-emerald-600 font-display font-bold text-2xl text-emerald-950">' + n + '</span>'
                ).join("") +
              '</div>' +
            '</button>' +
            // RED GATE
            '<button type="button" class="w9-gate rounded-3xl bg-rose-50 border-3 border-rose-400 p-4 text-left shadow-sm transition-all" data-slot="red">' +
              '<div class="flex items-center justify-between mb-2">' +
                '<span class="font-display font-bold text-2xl text-rose-900">🚧 CLOSED GATE ✕</span>' +
                Art.icon("crystal-pink", 36) +
              '</div>' +
              '<div class="flex flex-wrap gap-2">' +
                blockedEx.concat(testTickets.filter((t) => sorted[t.val] === "red").map((t) => t.val)).map((n) =>
                  '<span class="px-3.5 py-1.5 rounded-xl bg-rose-200 border-2 border-rose-500 font-display font-bold text-2xl text-rose-950">' + n + '</span>'
                ).join("") +
              '</div>' +
            '</button>' +
          '</div>' +

          (phase === "sort" ? (
            '<div class="rounded-3xl bg-white border-3 border-orange-300 p-4 space-y-3">' +
              '<div class="font-display font-bold text-2xl text-center text-orange-950">' +
                (allSorted ? "All tickets sorted! Now unlock the secret rule!" : "Sort each ticket into the right gate!") +
              '</div>' +
              '<div class="flex flex-wrap items-center justify-center gap-3">' +
                remaining.map((t) =>
                  '<button type="button" class="w9-ticket min-w-[92px] min-h-[76px] px-4 rounded-2xl bg-amber-100 border-3 border-amber-500 shadow-md font-display font-bold text-3xl text-amber-950 cursor-grab active:scale-95" style="touch-action:none" data-piece="' + t.val + '">' +
                    '🎟️ ' + t.val +
                  '</button>'
                ).join("") +
              '</div>' +
              (allSorted ? '<div class="text-center"><button type="button" id="w9-l3-next" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-2xl">Unlock Secret Rule 🔑</button></div>' : '') +
            '</div>'
          ) : (
            '<div class="rounded-3xl bg-white border-3 border-purple-300 p-4 space-y-4">' +
              '<div class="font-display font-bold text-2xl text-center text-purple-950">Snap the Secret Rule into the Gate Lock!</div>' +
              '<div class="flex justify-center">' +
                '<button type="button" id="w9-rule-lock" class="w9-lock min-w-[260px] min-h-[76px] px-6 rounded-2xl border-3 border-dashed flex items-center justify-center font-display font-bold text-2xl ' +
                  (pickedRule ? 'bg-emerald-100 border-emerald-500 text-emerald-950' : 'bg-purple-50 border-purple-400 text-purple-700 animate-pulse') + '" data-slot="lock">' +
                  (pickedRule ? '🔑 ' + ruleTiles.find((r) => r.id === pickedRule).label : '🔒 Secret Rule Lock') +
                '</button>' +
              '</div>' +
              '<div class="flex flex-wrap justify-center gap-3">' +
                ruleTiles.map((r) =>
                  '<button type="button" class="w9-rule-tile min-h-[72px] px-5 rounded-2xl bg-amber-50 border-3 border-amber-400 shadow-sm font-display font-bold text-xl text-amber-950 cursor-grab" style="touch-action:none" data-piece="' + r.id + '">' +
                    r.label +
                  '</button>'
                ).join("") +
              '</div>' +
              '<div class="text-center">' +
                '<button type="button" id="w9-l3-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Open Station ✓</button>' +
              '</div>' +
            '</div>'
          )) +
        '</div>';

      if (phase === "sort") {
        attachDragOrTap(stage, ".w9-ticket", ".w9-gate", (valStr, gate) => {
          const ticket = testTickets.find((t) => String(t.val) === String(valStr));
          if (!ticket) return;
          const rightGate = ticket.allow ? "green" : "red";
          if (gate === rightGate) {
            sorted[ticket.val] = gate;
            api.playSfx("snap");
            draw();
          } else {
            api.softWrong(ticket.val + " bounced off that gate! Compare it with the Open Gate numbers.");
          }
        });
        const nextBtn = stage.querySelector("#w9-l3-next");
        if (nextBtn) nextBtn.addEventListener("click", () => { phase = "rule"; api.playSfx("hop"); draw(); });
        if (!demoShown) {
          demoShown = true;
          const tk = stage.querySelector(".w9-ticket");
          const gt = stage.querySelector(".w9-gate");
          if (tk && gt) setTimeout(() => api.showHandDemo(tk, gt, { demoKey: "w9-l3-door" }), 350);
        }
      } else {
        attachDragOrTap(stage, ".w9-rule-tile", ".w9-lock", (rid) => {
          pickedRule = rid;
          api.playSfx("snap");
          draw();
        });
        stage.querySelector("#w9-l3-check").addEventListener("click", () => {
          if (!pickedRule) { api.softWrong("Snap a rule tile into the Secret Rule Lock!"); return; }
          const chosen = ruleTiles.find((r) => r.id === pickedRule);
          if (chosen && chosen.correct) {
            api.pass("Gate unlocked! The secret rule is: " + chosen.label + "!");
          } else {
            api.softWrong("Test that rule against all the Open Gate numbers. One doesn't fit!");
          }
        });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 4: GROWING STAIRCASE (Stack crystal blocks to build Step 4 + table)
  // =========================================================================
  function mountGrowingStaircase(stage, q, api) {
    const steps = q.steps; // [s1, s2, s3]
    const target4 = q.target4;
    const askStep5 = !!q.askStep5;
    const target5 = q.target5;
    let built = 0;
    let step4Done = false;
    let demoShown = false;

    function renderStack(count, highlight) {
      const cap = Math.min(count, 20);
      let blocks = "";
      for (let i = 0; i < cap; i++) {
        blocks += '<div class="w-10 h-6 rounded-md border-2 flex items-center justify-center ' +
          (highlight ? 'bg-amber-300 border-amber-600' : 'bg-purple-200 border-purple-500') + '">' +
          '<span class="w-2.5 h-2.5 rounded-full bg-white/80"></span></div>';
      }
      return '<div class="flex flex-col-reverse items-center gap-0.5 min-h-[140px] justify-start">' + blocks + '</div>';
    }

    function draw() {
      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-indigo-50 to-amber-50 border-3 border-orange-300 p-4 shadow-sm">' +
            '<div class="flex items-center justify-center gap-2 mb-2">' + Art.icon("crystal", 30) + '<span class="font-display font-bold text-xl text-purple-900">Crystal Staircase</span>' + Art.icon("star", 26) + '</div><div class="grid grid-cols-4 gap-2 items-end">' +
              steps.map((cnt, i) =>
                '<div class="flex flex-col items-center gap-1">' +
                  renderStack(cnt, false) +
                  '<div class="font-display font-bold text-2xl text-purple-950">' + cnt + '</div>' +
                  '<div class="font-display font-bold text-lg text-purple-700">Step ' + (i + 1) + '</div>' +
                '</div>'
              ).join("") +
              '<div class="flex flex-col items-center gap-1">' +
                '<button type="button" id="w9-stair-pad" class="min-w-[78px] min-h-[144px] p-2 rounded-2xl border-3 flex flex-col-reverse items-center justify-start gap-0.5 transition-all ' +
                  (step4Done ? 'bg-emerald-50 border-emerald-500' : 'bg-white border-dashed border-orange-500') + '">' +
                  (built === 0
                    ? '<span class="font-display font-bold text-3xl text-orange-500 my-auto">+</span>'
                    : Array.from({ length: Math.min(built, 20) }).map(() =>
                        '<div class="w-10 h-6 rounded-md bg-amber-300 border-2 border-amber-600 flex items-center justify-center"><span class="w-2.5 h-2.5 rounded-full bg-white/80"></span></div>'
                      ).join("")) +
                '</button>' +
                '<div class="font-display font-bold text-3xl text-orange-700">' + built + '</div>' +
                '<div class="font-display font-bold text-lg text-orange-800">Step 4</div>' +
              '</div>' +
            '</div>' +

            // Live Growing Pattern Table
            '<div class="mt-4 overflow-x-auto">' +
              '<table class="w-full text-center border-collapse bg-white rounded-2xl overflow-hidden border-2 border-orange-300">' +
                '<tr class="bg-orange-100 font-display font-bold text-xl text-orange-950">' +
                  '<td class="p-2 border border-orange-200">Step</td>' +
                  '<td class="p-2 border border-orange-200">1</td>' +
                  '<td class="p-2 border border-orange-200">2</td>' +
                  '<td class="p-2 border border-orange-200">3</td>' +
                  '<td class="p-2 border border-orange-200 bg-amber-200">4</td>' +
                  (askStep5 ? '<td class="p-2 border border-orange-200 bg-purple-200">5</td>' : '') +
                '</tr>' +
                '<tr class="font-display font-bold text-2xl text-slate-900">' +
                  '<td class="p-2 border border-orange-200 text-xl bg-orange-50">Blocks</td>' +
                  '<td class="p-2 border border-orange-200">' + steps[0] + '</td>' +
                  '<td class="p-2 border border-orange-200">' + steps[1] + '</td>' +
                  '<td class="p-2 border border-orange-200">' + steps[2] + '</td>' +
                  '<td class="p-2 border border-orange-200 bg-amber-50 text-orange-700">' + (built || "?") + '</td>' +
                  (askStep5 ? '<td class="p-2 border border-orange-200 bg-purple-50 text-purple-700">?</td>' : '') +
                '</tr>' +
              '</table>' +
            '</div>' +
          '</div>' +

          (!step4Done ? (
            '<div class="flex flex-wrap items-center justify-center gap-3">' +
              '<button type="button" id="w9-add-1" class="min-w-[92px] min-h-[72px] px-5 rounded-2xl bg-amber-400 border-3 border-amber-700 font-display font-bold text-2xl text-amber-950 shadow-md active:scale-95">+1 Block</button>' +
              '<button type="button" id="w9-add-5" class="min-w-[92px] min-h-[72px] px-5 rounded-2xl bg-orange-200 border-3 border-orange-500 font-display font-bold text-2xl text-orange-950 shadow-sm active:scale-95">+5 Blocks</button>' +
              '<button type="button" id="w9-rem-1" class="min-w-[78px] min-h-[72px] px-4 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-2xl text-slate-800">−1</button>' +
              '<button type="button" id="w9-check-4" class="btn-magic min-h-[72px] px-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Step 4 ✓</button>' +
            '</div>'
          ) : (
            '<div class="rounded-3xl bg-white border-3 border-purple-300 p-4 text-center space-y-3">' +
              '<div class="font-display font-bold text-2xl text-purple-950">Now predict Step 5 without building!</div>' +
              '<div id="w9-s5-np"></div>' +
            '</div>'
          )) +
        '</div>';

      if (!step4Done) {
        const add = (n) => { built = Math.min(25, Math.max(0, built + n)); api.playSfx("crystal"); draw(); };
        stage.querySelector("#w9-stair-pad").addEventListener("click", () => add(1));
        stage.querySelector("#w9-add-1").addEventListener("click", () => add(1));
        stage.querySelector("#w9-add-5").addEventListener("click", () => add(5));
        stage.querySelector("#w9-rem-1").addEventListener("click", () => add(-1));
        stage.querySelector("#w9-check-4").addEventListener("click", () => {
          if (built === target4) {
            if (!askStep5) {
              api.pass("Staircase complete! Step 4 has " + target4 + " blocks!");
            } else {
              step4Done = true;
              api.playSfx("correct");
              api.speak("Step 4 has " + target4 + " blocks! Now predict Step 5!");
              draw();
            }
          } else {
            api.softWrong("You stacked " + built + " blocks. Check how many blocks are added each step!");
          }
        });
        if (!demoShown) {
          demoShown = true;
          const b = stage.querySelector("#w9-add-1");
          const p = stage.querySelector("#w9-stair-pad");
          if (b && p) setTimeout(() => api.showHandDemo(b, p, { demoKey: "w9-l4-stair" }), 350);
        }
      } else {
        W.mountInlineNumPad(stage.querySelector("#w9-s5-np"), {
          cta: "Check Step 5 ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type how many blocks Step 5 needs!"),
          onSubmit: (v) => {
            if (Number(v) === target5) {
              api.pass("Amazing prediction! Step 5 has " + target5 + " blocks!");
            } else {
              api.softWrong("Step 4 had " + target4 + ". Add the growing jump to get Step 5!");
            }
          }
        });
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 5: FIX MOCHI'S PATTERN (Spot the broken bead(s) & drag the right one!)
  // =========================================================================
  function mountFixMochiPattern(stage, q, api) {
    const correctSeq = q.correctSeq;
    const brokenSeq = q.brokenSeq.slice();
    const bugIndices = q.bugIndices; // [idx] or [idx1, idx2]
    const palette = q.palette;
    let spotted = {}; // idx -> true
    let fixed = {}; // idx -> beadId
    let demoShown = false;

    function draw() {
      const allFixed = bugIndices.every((i) => fixed[i] === correctSeq[i]);
      const anySpottedOpen = bugIndices.some((i) => spotted[i] && fixed[i] !== correctSeq[i]);

      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-r from-amber-50 to-pink-50 border-3 border-amber-400 p-4 shadow-sm">' +
            '<div class="flex items-center gap-3 mb-3">' +
              mochiSvg(allFixed) +
              '<div class="font-display font-bold text-2xl text-amber-950">' +
                (allFixed ? "Mochi: Purrfect! You fixed my pattern!"
                  : anySpottedOpen ? "Now put the right bead in the glowing spot!"
                  : "Mochi made " + (bugIndices.length > 1 ? "2 mistakes" : "1 mistake") + "! Tap the wrong bead!") +
              '</div>' +
            '</div>' +
            '<div class="relative flex flex-wrap items-center justify-center gap-2 py-4 px-2 rounded-2xl bg-white/85 border-2 border-amber-200">' +
              '<div class="absolute left-3 right-3 top-1/2 h-2 bg-amber-400 rounded-full -translate-y-1/2 z-0"></div>' +
              brokenSeq.map((bid, i) => {
                const isBug = bugIndices.includes(i);
                const isSpot = !!spotted[i];
                const cur = fixed[i];
                if (isBug && isSpot) {
                  return '<button type="button" class="w9-fix-slot relative z-10 min-w-[74px] min-h-[74px] rounded-2xl flex items-center justify-center ' +
                    (cur ? 'bg-emerald-50 border-3 border-emerald-500 shadow-md' : 'bg-rose-50 border-3 border-dashed border-rose-500 animate-pulse') +
                    '" data-slot="' + i + '">' +
                    (cur ? beadHtml(cur, 42) : '<span class="font-display font-bold text-3xl text-rose-500">?</span>') +
                  '</button>';
                }
                return '<button type="button" class="w9-mochi-bead relative z-10 min-w-[72px] min-h-[72px] rounded-2xl flex items-center justify-center hover:scale-105 transition-transform" data-idx="' + i + '">' +
                  beadHtml(bid, 42) +
                '</button>';
              }).join("") +
            '</div>' +
          '</div>' +

          (anySpottedOpen ? (
            '<div class="flex flex-wrap items-center justify-center gap-3">' +
              palette.map((pid) =>
                '<button type="button" class="w9-fix-piece min-w-[82px] min-h-[82px] p-2 rounded-2xl bg-white border-3 border-orange-400 shadow-md flex items-center justify-center cursor-grab active:scale-95" style="touch-action:none" data-piece="' + pid + '">' +
                  beadHtml(pid, 46) +
                '</button>'
              ).join("") +
            '</div>'
          ) : '') +
        '</div>';

      stage.querySelectorAll(".w9-mochi-bead").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.idx);
          if (bugIndices.includes(i)) {
            spotted[i] = true;
            api.playSfx("pop");
            api.speak("Good eye! Now put the right bead there!");
            draw();
          } else {
            api.softWrong("That bead fits the pattern! Keep checking from left to right.");
          }
        });
      });

      if (anySpottedOpen) {
        attachDragOrTap(stage, ".w9-fix-piece", ".w9-fix-slot", (pid, slotIdx) => {
          const idx = Number(slotIdx);
          if (pid === correctSeq[idx]) {
            fixed[idx] = pid;
            api.playSfx("snap");
            const doneNow = bugIndices.every((b) => fixed[b] === correctSeq[b]);
            draw();
            if (doneNow) {
              api.pass("You helped Mochi fix the pattern!");
            }
          } else {
            api.softWrong("Say the pattern unit out loud — try another bead!");
          }
        });
      }

      if (!demoShown) {
        demoShown = true;
        const firstBead = stage.querySelector('.w9-mochi-bead[data-idx="' + bugIndices[0] + '"]');
        if (firstBead) setTimeout(() => api.showHandDemo(firstBead, firstBead, { demoKey: "w9-l5-mochi" }), 350);
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 6: MISSING MAGIC SIGN (Tilting Equality Balance Scale + Sign Drag!)
  // =========================================================================
  function mountMagicSignBalance(stage, q, api) {
    const a = q.a, b = q.b, rightVal = q.rightVal, rightLabel = q.rightLabel || String(rightVal);
    const correctSign = q.correctSign; // "+" or "−"
    const askSecondNum = !!q.askSecondNum;
    let placedSign = null;
    let demoShown = false;

    function computeLeft() {
      if (!placedSign) return null;
      return placedSign === "+" ? a + b : a - b;
    }

    function draw() {
      const leftVal = computeLeft();
      const diff = leftVal === null ? -25 : (rightVal - leftVal);
      const angle = leftVal === null ? -10 : Math.max(-16, Math.min(16, diff * 0.28));
      const balanced = leftVal === rightVal;

      stage.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-purple-50 to-amber-50 border-3 border-orange-300 p-4 flex flex-col items-center shadow-sm">' +
            '<svg width="360" height="175" viewBox="0 0 360 175" class="max-w-full">' +
              '<polygon points="160,164 200,164 180,88" fill="#ea580c"/>' +
              '<g transform="rotate(' + angle + ' 180 88)">' +
                '<rect x="34" y="82" width="292" height="10" rx="5" fill="#7c2d12"/>' +
                '<rect x="18" y="34" width="144" height="46" rx="12" fill="' + (balanced ? '#d1fae5' : '#fff7ed') + '" stroke="' + (balanced ? '#059669' : '#ea580c') + '" stroke-width="3.5"/>' +
                '<text x="90" y="65" text-anchor="middle" font-size="24" font-weight="800" fill="#431407" font-family="Fredoka,sans-serif">' +
                  a + ' ' + (placedSign || '?') + ' ' + b +
                '</text>' +
                '<rect x="218" y="34" width="124" height="46" rx="12" fill="' + (balanced ? '#d1fae5' : '#e0f2fe') + '" stroke="' + (balanced ? '#059669' : '#0284c7') + '" stroke-width="3.5"/>' +
                '<text x="280" y="65" text-anchor="middle" font-size="24" font-weight="800" fill="#0c4a6e" font-family="Fredoka,sans-serif">' +
                  rightLabel +
                '</text>' +
              '</g>' +
              '<circle cx="180" cy="88" r="11" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
              (balanced ? '<text x="180" y="24" text-anchor="middle" font-size="22" font-weight="800" fill="#059669" font-family="Fredoka,sans-serif">✨ BALANCED! ✨</text>' : '') +
            '</svg>' +

            '<div class="flex flex-wrap items-center justify-center gap-3 mt-2">' +
              '<span class="font-display font-bold text-2xl sm:text-3xl text-orange-950">' + a + '</span>' +
              '<button type="button" id="w9-sign-slot" class="w9-sign-slot min-w-[78px] min-h-[78px] rounded-2xl border-3 flex items-center justify-center font-display font-bold text-4xl ' +
                (placedSign ? 'bg-amber-200 border-amber-600 text-amber-950' : 'bg-white border-dashed border-orange-500 text-orange-500 animate-pulse') + '" data-slot="sign">' +
                (placedSign || '?') +
              '</button>' +
              '<span class="font-display font-bold text-2xl sm:text-3xl text-orange-950">' + b + ' = ' + rightLabel + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="flex items-center justify-center gap-4">' +
            ["+", "−"].map((s) =>
              '<button type="button" class="w9-sign-tile min-w-[74px] min-h-[76px] rounded-2xl bg-white border-3 border-orange-400 shadow-md font-display font-bold text-4xl text-orange-950 cursor-grab active:scale-95" style="touch-action:none" data-piece="' + s + '">' + s + '</button>'
            ).join("") +
          '</div>' +

          '<div class="text-center">' +
            '<button type="button" id="w9-l6-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Balance ✓</button>' +
          '</div>' +
        '</div>';

      attachDragOrTap(stage, ".w9-sign-tile", ".w9-sign-slot", (s) => {
        placedSign = s;
        api.playSfx("snap");
        draw();
      });

      stage.querySelector("#w9-l6-check").addEventListener("click", () => {
        if (!placedSign) { api.softWrong("Place plus or minus in the glowing box!"); return; }
        if (placedSign === correctSign && computeLeft() === rightVal) {
          api.pass("Perfect balance! " + a + " " + correctSign + " " + b + " equals " + rightVal + "!");
        } else {
          api.softWrong("Watch the scale tilt! " + a + " " + placedSign + " " + b + " = " + computeLeft() + ", not " + rightVal + ".");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const t = stage.querySelector(".w9-sign-tile");
        const s = stage.querySelector("#w9-sign-slot");
        if (t && s) setTimeout(() => api.showHandDemo(t, s, { demoKey: "w9-l6-sign" }), 350);
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 7: PATTERN TABLE (Illustrated objects + 2 missing cells via NumPad)
  // =========================================================================
  function mountPatternTable(stage, q, api) {
    const rows = q.rows; // [{ inVal, outVal, missing }]
    const missingIdxList = rows.map((r, i) => r.missing ? i : -1).filter((i) => i >= 0);
    let filled = {}; // rowIdx -> number
    let activeRowIdx = missingIdxList[0];
    let shownObjects = 1;
    let demoShown = false;

    function draw() {
      stage.innerHTML =
        '<div class="space-y-4">' +
          // Illustrated visual card: 1 object shows the rule!
          '<div class="rounded-3xl bg-gradient-to-r from-amber-50 to-orange-50 border-3 border-orange-300 p-4 shadow-sm">' +
            '<div class="flex flex-wrap items-center justify-between gap-3 mb-2">' +
              '<div class="flex items-center gap-2">' +
                Art.icon(q.iconName || "flower", 48) +
                '<span class="font-display font-bold text-2xl text-orange-950">' + H.escapeHtml(q.visualTitle) + '</span>' +
              '</div>' +
              '<button type="button" id="w9-more-obj" class="min-h-[72px] px-5 rounded-2xl bg-white border-3 border-orange-400 font-display font-bold text-xl text-orange-900 shadow-sm">+ Show ' + (shownObjects < 4 ? (shownObjects + 1) : 1) + '</button>' +
            '</div>' +
            '<div class="flex flex-wrap items-center justify-center gap-3 py-2">' +
              Array.from({ length: shownObjects }).map((_, idx) =>
                '<div class="rounded-2xl bg-white border-2 border-amber-300 px-3 py-2 flex items-center gap-2 shadow-sm">' +
                  Art.icon(q.iconName || "flower", 38) +
                  '<span class="font-display font-bold text-2xl text-orange-800">' + q.perUnitLabel + '</span>' +
                '</div>'
              ).join("") +
            '</div>' +
          '</div>' +

          // Interactive Pattern Table
          '<div class="overflow-x-auto">' +
            '<table class="w-full text-center border-collapse bg-white rounded-3xl overflow-hidden border-3 border-orange-300 shadow-sm">' +
              '<tr class="bg-orange-100 font-display font-bold text-xl text-orange-950">' +
                '<td class="p-3 border border-orange-200">' + H.escapeHtml(q.inLabel) + '</td>' +
                rows.map((r) => '<td class="p-3 border border-orange-200 text-2xl">' + r.inVal + '</td>').join("") +
              '</tr>' +
              '<tr class="font-display font-bold text-3xl text-slate-900">' +
                '<td class="p-3 border border-orange-200 text-xl bg-orange-50">' + H.escapeHtml(q.outLabel) + '</td>' +
                rows.map((r, i) => {
                  if (!r.missing) return '<td class="p-3 border border-orange-200">' + r.outVal + '</td>';
                  const isAct = activeRowIdx === i;
                  const val = filled[i];
                  return '<td class="p-2 border border-orange-200">' +
                    '<button type="button" class="w9-tbl-cell min-w-[72px] min-h-[72px] w-full rounded-2xl border-3 font-display font-bold text-3xl ' +
                      (val !== undefined ? 'bg-emerald-100 border-emerald-500 text-emerald-950' : isAct ? 'bg-amber-100 border-orange-500 text-orange-700 ring-4 ring-amber-300' : 'bg-slate-50 border-dashed border-orange-400 text-orange-500') +
                      '" data-ridx="' + i + '">' + (val !== undefined ? val : '?') + '</button>' +
                  '</td>';
                }).join("") +
              '</tr>' +
            '</table>' +
          '</div>' +

          '<div class="rounded-3xl bg-white border-3 border-orange-300 p-4">' +
            '<div class="font-display font-bold text-xl text-center text-orange-950 mb-2">Fill for ' + q.inLabel + ' = ' + rows[activeRowIdx].inVal + '</div>' +
            '<div id="w9-tbl-np"></div>' +
          '</div>' +
        '</div>';

      stage.querySelector("#w9-more-obj").addEventListener("click", () => {
        shownObjects = shownObjects < 4 ? shownObjects + 1 : 1;
        api.playSfx("pop");
        draw();
      });

      stage.querySelectorAll(".w9-tbl-cell").forEach((b) => {
        b.addEventListener("click", () => {
          activeRowIdx = Number(b.dataset.ridx);
          api.playSfx("pop");
          draw();
        });
      });

      W.mountInlineNumPad(stage.querySelector("#w9-tbl-np"), {
        cta: "Put in Table ✓",
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type the number for the glowing table box!"),
        onSubmit: (v) => {
          const target = rows[activeRowIdx].outVal;
          if (Number(v) === target) {
            filled[activeRowIdx] = Number(v);
            api.playSfx("correct");
            const nextEmpty = missingIdxList.find((i) => filled[i] === undefined);
            if (nextEmpty === undefined) {
              draw();
              api.pass("Table complete! You found the pattern rule!");
            } else {
              activeRowIdx = nextEmpty;
              api.speak("Nice! Now fill the next box!");
              draw();
            }
          } else {
            api.softWrong("Check the jump between columns! Try again for " + rows[activeRowIdx].inVal + ".");
          }
        }
      });

      if (!demoShown) {
        demoShown = true;
        const c = stage.querySelector(".w9-tbl-cell");
        if (c) setTimeout(() => api.showHandDemo(c, c, { demoKey: "w9-l7-table" }), 350);
      }
    }
    draw();
  }

  // =========================================================================
  // LEVEL 8: BOSS — CAPTAIN CHOO-CHOO'S EXPRESS (Combined Mechanics!)
  // =========================================================================
  function mountChooChooBoss(stage, q, api) {
    const carNum = (q.puzzleIndex || 0) + 1;
    const header =
      '<div class="rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-2 mb-2 shadow-sm flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-3">' +
          Art.icon("train-car", 34) +
          '<span class="font-display font-bold text-2xl">Express Car ' + carNum + ' of 6</span>' +
        '</div>' +
        '<div class="flex gap-1.5">' +
          Array.from({ length: 6 }).map((_, i) =>
            '<span class="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center font-display font-bold text-sm ' +
              (i < carNum - 1 ? 'bg-emerald-400 text-emerald-950' : i === carNum - 1 ? 'bg-amber-200 text-orange-950 animate-pulse' : 'bg-white/25 text-white') + '">' +
              (i < carNum - 1 ? '✓' : (i + 1)) +
            '</span>'
          ).join("") +
        '</div>' +
      '</div>' +
      '<div id="w9-boss-body"></div>';

    stage.innerHTML = header;
    const body = stage.querySelector("#w9-boss-body");

    if (q.bossMode === "train") mountNumberTrain20X(body, q, api);
    else if (q.bossMode === "mochi") mountFixMochiPattern(body, q, api);
    else mountMagicSignBalance(body, q, api);
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w9 = {
    mountBeadNecklace20X,
    mountNumberTrain20X,
    mountSecretRuleDoors,
    mountGrowingStaircase,
    mountFixMochiPattern,
    mountMagicSignBalance,
    mountPatternTable,
    mountChooChooBoss
  };
})(window);
