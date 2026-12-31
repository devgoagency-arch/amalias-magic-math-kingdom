/* World 8 — Shape Garden Custom 20X Interactive Widgets
 * 8 Distinct Visual & Manipulative Geometry Widgets (CPA, >=72px targets, >=20px text, >=28px numbers, Zero Pick-1-of-4)
 */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function normAngle(a) { return ((a % 360) + 360) % 360; }

  // ============================================================================
  // 1. L1 — ANIMAL TANGRAM (Real 7-Piece Drag, Rotate, Flip & Snap by Coverage)
  // ============================================================================
  // Standard 7 tangram pieces defined around local origin (0,0) in units (scale S = 1)
  // Normalized so each piece polygon is centered near (0,0) for clean rotation/flipping.
  const TAN_SHAPES = {
    big1:   { name: "Big Triangle 1",   color: "#ec4899", area: 4, symRot: 360, canFlip: false, pts: [[-56,-28],[56,-28],[0,28]] },
    big2:   { name: "Big Triangle 2",   color: "#8b5cf6", area: 4, symRot: 360, canFlip: false, pts: [[-56,-28],[56,-28],[0,28]] },
    med:    { name: "Medium Triangle",  color: "#0ea5e9", area: 2, symRot: 360, canFlip: false, pts: [[-40,-20],[40,-20],[0,20]] },
    sm1:    { name: "Small Triangle 1", color: "#10b981", area: 1, symRot: 360, canFlip: false, pts: [[-28,-14],[28,-14],[0,14]] },
    sm2:    { name: "Small Triangle 2", color: "#f97316", area: 1, symRot: 360, canFlip: false, pts: [[-28,-14],[28,-14],[0,14]] },
    sq:     { name: "Square",           color: "#f59e0b", area: 2, symRot: 90,  canFlip: false, pts: [[-28,-28],[28,-28],[28,28],[-28,28]] },
    para:   { name: "Parallelogram",    color: "#14b8a6", area: 2, symRot: 180, canFlip: true,  pts: [[-42,-14],[14,-14],[42,14],[-14,14]] }
  };

  function ptsToStr(pts) {
    return pts.map((p) => p[0] + "," + p[1]).join(" ");
  }

  function mountAnimalTangram(container, q, api) {
    const slots = (q.slots || []).map((s, idx) => Object.assign({
      idx,
      shape: TAN_SHAPES[s.type] || TAN_SHAPES.sq,
      filledBy: null
    }, s));

    // Create 7 playable pieces corresponding to slots
    const pieces = slots.map((s, i) => ({
      id: "tan-" + i,
      type: s.type,
      group: s.type.startsWith("big") ? "big" : s.type.startsWith("sm") ? "sm" : s.type,
      shape: TAN_SHAPES[s.type] || TAN_SHAPES.sq,
      rot: s.startPlaced ? s.targetRot : (s.startRot != null ? s.startRot : ((i * 45) % 360)),
      flip: s.startPlaced ? (s.targetFlip || 1) : (s.startFlip || 1),
      placedSlot: s.startPlaced ? i : null
    }));

    pieces.forEach((p, i) => {
      if (p.placedSlot !== null) slots[p.placedSlot].filledBy = p.id;
    });

    let selectedId = (pieces.find((p) => p.placedSlot === null) || pieces[0]).id;
    let hintSlotIdx = -1;
    let demoShown = false;
    let solved = false;
    let dragState = null;

    function totalArea() {
      return slots.reduce((s, sl) => s + sl.shape.area, 0);
    }
    function coveredArea() {
      return slots.reduce((s, sl) => s + (sl.filledBy ? sl.shape.area : 0), 0);
    }
    function coveragePct() {
      return Math.round((coveredArea() / Math.max(1, totalArea())) * 100);
    }

    function orientationMatches(piece, slot) {
      const sym = piece.shape.symRot || 360;
      const diff = normAngle(piece.rot - (slot.targetRot || 0)) % sym;
      const rotOk = diff === 0 || diff === sym || diff <= 2 || Math.abs(diff - sym) <= 2;
      const flipOk = !piece.shape.canFlip || (piece.flip === (slot.targetFlip || 1));
      return rotOk && flipOk;
    }

    function findBestSlot(piece, svgX, svgY) {
      let best = null;
      let bestDist = 78; // generous snap radius for 7-year-old hands
      slots.forEach((sl, idx) => {
        if (sl.filledBy) return;
        const slGroup = sl.type.startsWith("big") ? "big" : sl.type.startsWith("sm") ? "sm" : sl.type;
        if (slGroup !== piece.group) return;
        const d = Math.hypot(svgX - sl.x, svgY - sl.y);
        if (d < bestDist) {
          bestDist = d;
          best = { slot: sl, idx, dist: d };
        }
      });
      return best;
    }

    function trySnapToSlot(piece, slotIdx) {
      const sl = slots[slotIdx];
      if (!sl || sl.filledBy) return false;
      const slGroup = sl.type.startsWith("big") ? "big" : sl.type.startsWith("sm") ? "sm" : sl.type;
      if (slGroup !== piece.group) {
        api.softWrong("That spot needs a " + sl.shape.name.replace(/ \d$/, "") + "! Pick a matching piece.");
        return false;
      }
      if (!orientationMatches(piece, sl)) {
        // Gentle nudge on rotation/flip
        const msg = (piece.shape.canFlip && piece.flip !== (sl.targetFlip || 1))
          ? "Almost! Try tapping Flip ⇄ so it matches the shape!"
          : "Almost! Tap Rotate ↻ to turn the piece so it fits!";
        api.softWrong(msg);
        return false;
      }
      // Snap in!
      piece.placedSlot = slotIdx;
      piece.rot = sl.targetRot || 0;
      piece.flip = sl.targetFlip || 1;
      sl.filledBy = piece.id;
      hintSlotIdx = -1;
      api.playSfx("snap");
      const nextUnplaced = pieces.find((p) => p.placedSlot === null);
      if (nextUnplaced) selectedId = nextUnplaced.id;
      draw();
      if (pieces.every((p) => p.placedSlot !== null) && !solved) {
        solved = true;
        api.playSfx("correct");
        setTimeout(() => {
          api.pass("Amazing Tangram! You built the " + q.animalName + " with 100% coverage!");
        }, 420);
      } else {
        api.speak("Nice fit! " + coveragePct() + " percent covered!");
      }
      return true;
    }

    function clientToSvg(svgEl, clientX, clientY) {
      const r = svgEl.getBoundingClientRect();
      return {
        x: ((clientX - r.left) / r.width) * 380,
        y: ((clientY - r.top) / r.height) * 260
      };
    }

    function draw() {
      const pct = coveragePct();
      const sel = pieces.find((p) => p.id === selectedId) || pieces.find((p) => p.placedSlot === null) || pieces[0];
      const remaining = pieces.filter((p) => p.placedSlot === null);

      container.innerHTML =
        '<div class="space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-cyan-50 via-teal-50 to-emerald-50 rounded-2xl px-4 py-2.5 border-2 border-teal-200">' +
            '<div class="flex items-center gap-3">' +
              '<span class="text-3xl">' + (q.animalEmoji || "🧩") + '</span>' +
              '<div class="font-display font-bold text-2xl text-teal-950">' + (q.animalName || "Animal Tangram") + ' <span class="text-xl text-teal-700">(' + (pieces.length - remaining.length) + '/' + pieces.length + ')</span></div>' +
            '</div>' +
            '<div class="flex items-center gap-3 min-w-[180px]">' +
              '<div class="flex-1 h-5 bg-white rounded-full border-2 border-teal-300 overflow-hidden shadow-inner">' +
                '<div class="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300" style="width:' + pct + '%"></div>' +
              '</div>' +
              '<span class="font-display font-bold text-3xl text-teal-900">' + pct + '%</span>' +
            '</div>' +
          '</div>' +

          '<div class="grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-4 items-center">' +
            '<div class="flex justify-center">' +
              '<svg id="w8-tan-svg" viewBox="0 0 380 260" class="w-full max-w-[440px] h-auto rounded-3xl border-4 border-teal-300 shadow-lg select-none" style="background:linear-gradient(180deg,#e0f2fe 0%,#dcfce7 75%,#bbf7d0 100%);touch-action:none;">' +
                '<circle cx="340" cy="36" r="22" fill="#fde047" opacity="0.85"/>' +
                '<path d="M0,224 Q95,204 190,222 T380,216 L380,260 L0,260 Z" fill="#86efac" opacity="0.55"/>' +
                '<circle cx="36" cy="238" r="8" fill="#f472b6"/><circle cx="36" cy="238" r="3" fill="#fde047"/>' +
                '<circle cx="344" cy="240" r="8" fill="#a78bfa"/><circle cx="344" cy="240" r="3" fill="#fde047"/>' +
                '<g opacity="0.25">' +
                  slots.map((sl) =>
                    '<polygon points="' + ptsToStr(sl.shape.pts) + '" fill="#0f172a" transform="translate(' + sl.x + ',' + sl.y + ') rotate(' + (sl.targetRot || 0) + ') scale(' + (sl.targetFlip || 1) + ',1)"/>'
                  ).join("") +
                '</g>' +
                slots.map((sl, idx) => {
                  const isHint = idx === hintSlotIdx;
                  const filledPiece = sl.filledBy ? pieces.find((p) => p.id === sl.filledBy) : null;
                  const isMatchSel = !sl.filledBy && sel && (
                    (sl.type.startsWith("big") ? "big" : sl.type.startsWith("sm") ? "sm" : sl.type) === sel.group
                  );
                  return '<g class="w8-tan-slot cursor-pointer" data-slot="' + idx + '" transform="translate(' + sl.x + ',' + sl.y + ') rotate(' + (sl.targetRot || 0) + ') scale(' + (sl.targetFlip || 1) + ',1)">' +
                    '<polygon points="' + ptsToStr(sl.shape.pts) + '" ' +
                      'fill="' + (filledPiece ? filledPiece.shape.color : (isHint ? '#fef08a' : '#1e293b')) + '" ' +
                      'fill-opacity="' + (filledPiece ? '0.96' : (isHint ? '0.78' : '0.52')) + '" ' +
                      'stroke="' + (filledPiece ? '#ffffff' : (isHint ? '#eab308' : (isMatchSel ? '#38bdf8' : '#334155'))) + '" ' +
                      'stroke-width="' + (isHint ? '4.5' : (filledPiece ? '2.5' : '2')) + '" ' +
                      (isHint || (!filledPiece && isMatchSel) ? 'stroke-dasharray="6,4"' : '') + '/>' +
                  '</g>';
                }).join("") +
                (solved && q.eyePos
                  ? '<g><circle cx="' + q.eyePos.x + '" cy="' + q.eyePos.y + '" r="8" fill="#ffffff"/><circle cx="' + (q.eyePos.x + 2) + '" cy="' + q.eyePos.y + '" r="4" fill="#0f172a"/><circle cx="' + (q.eyePos.x + 3) + '" cy="' + (q.eyePos.y - 2) + '" r="1.5" fill="#ffffff"/></g>'
                  : '') +
                '<g id="w8-tan-drag-layer"></g>' +
              '</svg>' +
            '</div>' +

            '<div class="space-y-3">' +
              (!solved ? (
                '<div class="flex flex-wrap items-center justify-center gap-2">' +
                  '<button type="button" id="w8-tan-rot-l" class="min-w-[84px] min-h-[72px] px-4 rounded-2xl bg-sky-100 border-3 border-sky-400 font-display font-bold text-2xl text-sky-950 active:scale-95">↺ 45°</button>' +
                  '<button type="button" id="w8-tan-rot-r" class="min-w-[84px] min-h-[72px] px-4 rounded-2xl bg-sky-500 border-3 border-sky-700 font-display font-bold text-2xl text-white shadow-md active:scale-95">↻ 45°</button>' +
                  '<button type="button" id="w8-tan-flip" class="min-w-[84px] min-h-[72px] px-4 rounded-2xl bg-pink-500 border-3 border-pink-700 font-display font-bold text-2xl text-white shadow-md active:scale-95">⇄ Flip</button>' +
                '</div>'
              ) : '') +
              '<div class="bg-white/90 rounded-3xl p-2.5 border-2 border-teal-200">' +
                '<div class="flex flex-wrap justify-center gap-2">' +
                  pieces.map((p) => {
                    const isSel = p.id === sel.id && p.placedSlot === null;
                    const done = p.placedSlot !== null;
                    return '<button type="button" class="w8-tan-piece relative min-w-[78px] min-h-[78px] rounded-2xl border-3 flex flex-col items-center justify-center p-1 transition ' +
                      (done ? 'bg-emerald-50 border-emerald-300 opacity-45' : (isSel ? 'bg-purple-50 border-purple-600 ring-4 ring-purple-200 shadow-lg scale-105' : 'bg-white border-slate-300 hover:border-teal-400 shadow')) +
                      '" data-pid="' + p.id + '" style="touch-action:none;" ' + (done ? 'disabled' : '') + '>' +
                      '<svg width="62" height="62" viewBox="-64 -64 128 128">' +
                        '<polygon points="' + ptsToStr(p.shape.pts) + '" fill="' + p.shape.color + '" stroke="#ffffff" stroke-width="3" transform="rotate(' + p.rot + ') scale(' + p.flip + ',1)"/>' +
                      '</svg>' +
                      (done ? '<span class="absolute top-1 right-1 text-lg">✓</span>' : '') +
                    '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      const svgEl = container.querySelector("#w8-tan-svg");
      const dragLayer = container.querySelector("#w8-tan-drag-layer");

      // Tap piece to select OR drag directly onto SVG silhouette
      container.querySelectorAll(".w8-tan-piece").forEach((btn) => {
        const pid = btn.dataset.pid;
        const piece = pieces.find((p) => p.id === pid);
        if (!piece || piece.placedSlot !== null) return;

        btn.addEventListener("pointerdown", (e) => {
          selectedId = pid;
          api.playSfx("pop");
          const startX = e.clientX;
          const startY = e.clientY;
          let moved = false;

          const onMove = (ev) => {
            if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) moved = true;
            if (!moved) return;
            const pt = clientToSvg(svgEl, ev.clientX, ev.clientY);
            const near = findBestSlot(piece, pt.x, pt.y);
            dragLayer.innerHTML =
              '<g transform="translate(' + pt.x + ',' + pt.y + ') rotate(' + piece.rot + ') scale(' + piece.flip + ',1)" opacity="0.92">' +
                '<polygon points="' + ptsToStr(piece.shape.pts) + '" fill="' + piece.shape.color + '" stroke="' + (near ? '#fde047' : '#ffffff') + '" stroke-width="' + (near ? '5' : '3') + '"/>' +
              '</g>';
          };
          const onUp = (ev) => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            dragLayer.innerHTML = "";
            if (moved) {
              const pt = clientToSvg(svgEl, ev.clientX, ev.clientY);
              const near = findBestSlot(piece, pt.x, pt.y);
              if (near) {
                trySnapToSlot(piece, near.idx);
                return;
              }
            }
            draw();
          };
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
        });
      });

      // Tap slot fallback (accessible tap-piece then tap-slot)
      container.querySelectorAll(".w8-tan-slot").forEach((g) => {
        g.addEventListener("click", () => {
          if (solved) return;
          const idx = Number(g.dataset.slot);
          const piece = pieces.find((p) => p.id === selectedId);
          if (!piece || piece.placedSlot !== null) return;
          trySnapToSlot(piece, idx);
        });
      });

      const rotL = container.querySelector("#w8-tan-rot-l");
      const rotR = container.querySelector("#w8-tan-rot-r");
      const flipB = container.querySelector("#w8-tan-flip");
      if (rotL) rotL.addEventListener("click", () => {
        if (sel.placedSlot !== null) return;
        sel.rot = normAngle(sel.rot - 45);
        api.playSfx("pop");
        draw();
      });
      if (rotR) rotR.addEventListener("click", () => {
        if (sel.placedSlot !== null) return;
        sel.rot = normAngle(sel.rot + 45);
        api.playSfx("pop");
        draw();
      });
      if (flipB) flipB.addEventListener("click", () => {
        if (sel.placedSlot !== null) return;
        sel.flip = sel.flip * -1;
        api.playSfx("pop");
        draw();
      });

      // First-time hand demo
      if (!demoShown && q.showDemo) {
        demoShown = true;
        const firstBtn = container.querySelector('.w8-tan-piece[data-pid="' + sel.id + '"]');
        const matchSlot = slots.findIndex((sl) => !sl.filledBy && (sl.type.startsWith("big") ? "big" : sl.type.startsWith("sm") ? "sm" : sl.type) === sel.group);
        const slotEl = container.querySelector('.w8-tan-slot[data-slot="' + matchSlot + '"]');
        if (firstBtn && slotEl) setTimeout(() => api.showHandDemo(firstBtn, slotEl, { demoKey: "w8-l1-tangram" }), 350);
      }
    }

    // Hook for 3-step visual hints on the objects
    q._onHint = (stepIdx) => {
      const p = pieces.find((x) => x.placedSlot === null);
      if (!p) return;
      selectedId = p.id;
      const targetIdx = slots.findIndex((sl) => !sl.filledBy && (sl.type.startsWith("big") ? "big" : sl.type.startsWith("sm") ? "sm" : sl.type) === p.group);
      if (targetIdx !== -1) {
        hintSlotIdx = targetIdx;
        if (stepIdx >= 2) {
          p.rot = slots[targetIdx].targetRot || 0;
          p.flip = slots[targetIdx].targetFlip || 1;
        }
        draw();
      }
    };

    // Test/verification helper exposed cleanly on container
    container._w8State = { pieces, slots, trySnapToSlot };
    draw();
  }

  // ============================================================================
  // 2. L2 — PEG GEOBOARD (Large >=64px Hitboxes, Rubber Band, Real Geometry Check)
  // ============================================================================
  function segIntersect(a, b, c, d) {
    function ccw(p1, p2, p3) {
      return (p3.r - p1.r) * (p2.c - p1.c) > (p2.r - p1.r) * (p3.c - p1.c);
    }
    return (ccw(a, c, d) !== ccw(b, c, d)) && (ccw(a, b, c) !== ccw(a, b, d));
  }

  function isSimplePolygon(pts) {
    const n = pts.length;
    if (n < 3) return false;
    // Check signed area != 0 (not collinear)
    let area2 = 0;
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n];
      area2 += p.c * q.r - q.c * p.r;
    }
    if (Math.abs(area2) < 0.01) return false;
    // Check no three consecutive points are collinear (so real vertex count === n)
    for (let i = 0; i < n; i++) {
      const a = pts[(i - 1 + n) % n], b = pts[i], c = pts[(i + 1) % n];
      const cross = (b.c - a.c) * (c.r - b.r) - (b.r - a.r) * (c.c - b.c);
      if (cross === 0) return false;
    }
    // Check no non-adjacent edges intersect
    for (let i = 0; i < n; i++) {
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        if (segIntersect(pts[i], pts[(i + 1) % n], pts[j], pts[(j + 1) % n])) return false;
      }
    }
    return true;
  }

  function isRectanglePts(pts) {
    if (pts.length !== 4 || !isSimplePolygon(pts)) return false;
    for (let i = 0; i < 4; i++) {
      const a = pts[(i + 3) % 4], b = pts[i], c = pts[(i + 1) % 4];
      const dot = (a.c - b.c) * (c.c - b.c) + (a.r - b.r) * (c.r - b.r);
      if (dot !== 0) return false;
    }
    return true;
  }

  function isSquarePts(pts) {
    if (!isRectanglePts(pts)) return false;
    const d0 = Math.hypot(pts[1].c - pts[0].c, pts[1].r - pts[0].r);
    const d1 = Math.hypot(pts[2].c - pts[1].c, pts[2].r - pts[1].r);
    return Math.abs(d0 - d1) < 0.01;
  }

  function mountMagicGeoboard(container, q, api) {
    const rows = q.rows || 4;
    const cols = q.cols || 4;
    const bandColor = q.bandColor || "#ec4899";
    let pegs = (q.startPegs || []).map((p) => ({ r: p.r, c: p.c }));
    let hintPegs = [];
    let demoShown = false;

    const CELL = 80; // 80px spacing -> 72px hitboxes easily fit with zero overlap!
    const PAD = 52;
    const W_SVG = (cols - 1) * CELL + PAD * 2;
    const H_SVG = (rows - 1) * CELL + PAD * 2;

    function pegXY(p) {
      return { x: PAD + p.c * CELL, y: PAD + p.r * CELL };
    }

    function checkShape() {
      if (pegs.length < 3) {
        api.softWrong("Tap at least " + q.targetSides + " pegs to stretch a closed rubber band!");
        return false;
      }
      if (!isSimplePolygon(pegs)) {
        api.softWrong("Watch out! No straight-line corners or crossed rubber bands. Try spreading the pegs out!");
        return false;
      }
      const ok = q.validate ? q.validate(pegs) : (pegs.length === q.targetSides);
      if (ok) {
        api.playSfx("correct");
        api.pass("Brilliant Geoboard! Your " + q.shapeName + " has " + pegs.length + " sides and " + pegs.length + " corners!");
        return true;
      }
      if (pegs.length !== q.targetSides) {
        api.softWrong("You have " + pegs.length + " corners, but we need " + q.targetSides + " corners for a " + q.shapeName + "!");
      } else {
        api.softWrong(q.customFailMsg || "Check the corners and side lengths! Make sure it matches a " + q.shapeName + ".");
      }
      return false;
    }

    function draw() {
      const ghostPts = (q.ghostPegs || []).map((p) => {
        const xy = pegXY(p); return xy.x + "," + xy.y;
      }).join(" ");

      const polyPts = pegs.map((p) => {
        const xy = pegXY(p); return xy.x + "," + xy.y;
      }).join(" ");

      const closed = pegs.length >= 3;

      container.innerHTML =
        '<div class="flex flex-col md:flex-row items-center justify-center gap-5">' +
          '<div class="w-full max-w-[340px] flex justify-center">' +
            '<svg id="w8-geo-svg" viewBox="0 0 ' + W_SVG + ' ' + H_SVG + '" class="w-full h-auto rounded-3xl shadow-xl border-4 border-amber-700 select-none" style="background:radial-gradient(circle at 30% 20%, #fef3c7, #fde68a 60%, #f59e0b 140%);">' +
              '<rect x="10" y="10" width="' + (W_SVG - 20) + '" height="' + (H_SVG - 20) + '" rx="22" fill="none" stroke="#b45309" stroke-width="3" opacity="0.35"/>' +
              (ghostPts ? '<polygon points="' + ghostPts + '" fill="#a855f7" fill-opacity="0.18" stroke="#7e22ce" stroke-width="4" stroke-dasharray="9,6"/>' : '') +
              (hintPegs.length >= 3
                ? '<polygon points="' + hintPegs.map((p) => { const xy = pegXY(p); return xy.x + "," + xy.y; }).join(" ") + '" fill="#fde047" fill-opacity="0.25" stroke="#ca8a04" stroke-width="4" stroke-dasharray="6,5"/>'
                : '') +
              (closed
                ? '<polygon points="' + polyPts + '" fill="' + bandColor + '" fill-opacity="0.26" stroke="' + bandColor + '" stroke-width="7" stroke-linejoin="round"/>'
                : (pegs.length >= 2
                  ? '<polyline points="' + polyPts + '" fill="none" stroke="' + bandColor + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
                  : '')) +
              Array.from({ length: rows }).map((_, r) =>
                Array.from({ length: cols }).map((__, c) => {
                  const xy = pegXY({ r, c });
                  const idx = pegs.findIndex((p) => p.r === r && p.c === c);
                  const isPicked = idx !== -1;
                  const isHint = hintPegs.some((p) => p.r === r && p.c === c);
                  return '<g class="w8-geo-peg cursor-pointer" data-r="' + r + '" data-c="' + c + '">' +
                    '<circle cx="' + xy.x + '" cy="' + xy.y + '" r="34" fill="transparent"/>' +
                    (isPicked ? '<circle cx="' + xy.x + '" cy="' + xy.y + '" r="22" fill="' + bandColor + '" opacity="0.28"/>' : '') +
                    (isHint && !isPicked ? '<circle cx="' + xy.x + '" cy="' + xy.y + '" r="20" fill="#fde047" opacity="0.7"/>' : '') +
                    '<circle cx="' + xy.x + '" cy="' + xy.y + '" r="' + (isPicked ? 15 : 12) + '" fill="' + (isPicked ? bandColor : '#78350f') + '" stroke="#ffffff" stroke-width="3.5"/>' +
                    (isPicked ? '<text x="' + xy.x + '" y="' + (xy.y + 6) + '" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="900">' + (idx + 1) + '</text>' : '') +
                  '</g>';
                }).join("")
              ).join("") +
            '</svg>' +
          '</div>' +

          '<div class="flex flex-col items-center gap-3 min-w-[230px]">' +
            '<div class="flex flex-col items-center gap-1 bg-amber-50 border-2 border-amber-300 rounded-3xl px-6 py-3 w-full text-center">' +
              '<div class="text-xl font-bold text-amber-900">Corners</div>' +
              '<div class="font-display font-bold text-4xl ' + (pegs.length === q.targetSides ? 'text-emerald-600' : 'text-amber-800') + '">' + pegs.length + ' / ' + q.targetSides + '</div>' +
              (q.ghostLabel ? '<div class="mt-1 px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-bold text-lg">Pip\'s shape: dashed purple</div>' : '') +
            '</div>' +
            '<div class="flex gap-2 w-full justify-center">' +
              '<button type="button" id="w8-geo-undo" class="flex-1 min-w-[90px] min-h-[72px] px-4 rounded-2xl bg-slate-100 border-3 border-slate-300 font-display font-bold text-2xl text-slate-800 active:scale-95">↩ Undo</button>' +
              '<button type="button" id="w8-geo-clear" class="flex-1 min-w-[90px] min-h-[72px] px-4 rounded-2xl bg-rose-100 border-3 border-rose-300 font-display font-bold text-2xl text-rose-900 active:scale-95">🧹 Clear</button>' +
            '</div>' +
            '<button type="button" id="w8-geo-check" class="btn-magic w-full min-h-[72px] px-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl shadow-lg">Check Shape ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".w8-geo-peg").forEach((g) => {
        g.addEventListener("click", () => {
          const r = Number(g.dataset.r);
          const c = Number(g.dataset.c);
          const ex = pegs.findIndex((p) => p.r === r && p.c === c);
          if (ex !== -1) {
            pegs.splice(ex, 1);
            api.playSfx("pop");
          } else {
            if (pegs.length >= 8) return;
            pegs.push({ r, c });
            api.playSfx("snap");
            api.speak(String(pegs.length));
          }
          draw();
        });
      });

      container.querySelector("#w8-geo-undo").addEventListener("click", () => {
        if (pegs.length) { pegs.pop(); api.playSfx("pop"); draw(); }
      });
      container.querySelector("#w8-geo-clear").addEventListener("click", () => {
        pegs = []; api.playSfx("pop"); draw();
      });
      container.querySelector("#w8-geo-check").addEventListener("click", () => checkShape());

      if (!demoShown && q.showDemo) {
        demoShown = true;
        const p1 = container.querySelector('.w8-geo-peg[data-r="0"][data-c="1"]');
        const p2 = container.querySelector('.w8-geo-peg[data-r="2"][data-c="2"]');
        if (p1 && p2) setTimeout(() => api.showHandDemo(p1, p2, { demoKey: "w8-l2-geoboard" }), 350);
      }
    }

    q._onHint = (stepIdx) => {
      if (stepIdx >= 1 && q.sampleSolution) {
        hintPegs = stepIdx === 1 ? q.sampleSolution.slice(0, 2) : q.sampleSolution.slice();
        draw();
      }
    };

    container._w8State = { getPegs: () => pegs, setPegs: (p) => { pegs = p; draw(); }, checkShape };
    draw();
  }

  // ============================================================================
  // 3. L3 — GARDEN SHAPE HUNTER (Tap Hidden Shapes Inside Rich Illustrated Scenes)
  // ============================================================================
  function mountGardenShapeHunter(container, q, api) {
    const items = (q.sceneItems || []).map((it, idx) => Object.assign({ idx, found: false }, it));
    const targetItems = items.filter((it) => it.kind === q.targetKind);
    let hintItemId = null;
    let demoShown = false;
    let solved = false;

    function tapItem(idx) {
      if (solved) return;
      const it = items[idx];
      if (!it || it.found) return;
      if (it.kind === q.targetKind) {
        it.found = true;
        hintItemId = null;
        const foundCount = targetItems.filter((x) => x.found).length;
        api.playSfx("crystal");
        api.speak(String(foundCount) + "!");
        draw();
        if (foundCount === targetItems.length) {
          solved = true;
          api.playSfx("correct");
          setTimeout(() => {
            api.pass("Sharp eyes! You found all " + targetItems.length + " " + q.targetLabel + "s hidden in the " + q.sceneTitle + "!");
          }, 420);
        }
      } else {
        api.softWrong("That's a " + it.kindLabel + "! Look for " + q.targetLabel + "s (" + q.targetRule + ").");
      }
    }

    function draw() {
      const foundCount = targetItems.filter((x) => x.found).length;
      container.innerHTML =
        '<div class="space-y-4">' +
          // Counter Banner
          '<div class="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-3xl p-4 border-2 border-emerald-300">' +
            '<div class="flex items-center gap-3">' +
              '<span class="text-4xl">' + (q.sceneEmoji || "🏡") + '</span>' +
              '<div>' +
                '<div class="font-display font-bold text-2xl text-emerald-950">' + q.sceneTitle + '</div>' +
                '<div class="text-xl font-bold text-emerald-800">Tap every <strong>' + q.targetLabel + '</strong> (' + q.targetRule + ')</div>' +
              '</div>' +
            '</div>' +
            '<div class="px-5 py-2 rounded-2xl bg-white border-2 border-emerald-300 font-display font-bold text-3xl text-emerald-800">' +
              foundCount + ' / ' + targetItems.length + ' ✨' +
            '</div>' +
          '</div>' +

          // Rich Illustrated Garden SVG Scene
          '<div class="flex justify-center">' +
            '<svg id="w8-hunt-svg" viewBox="0 0 560 320" class="w-full max-w-[520px] h-auto rounded-3xl border-4 border-emerald-300 shadow-lg select-none" style="background:linear-gradient(180deg,#bae6fd 0%,#e0f2fe 58%,#bbf7d0 58%,#4ade80 100%);">' +
              // Soft clouds & hill background
              '<ellipse cx="95" cy="48" rx="38" ry="18" fill="#ffffff" opacity="0.85"/>' +
              '<ellipse cx="120" cy="44" rx="28" ry="16" fill="#ffffff" opacity="0.85"/>' +
              '<ellipse cx="430" cy="54" rx="42" ry="18" fill="#ffffff" opacity="0.85"/>' +
              '<path d="M0,210 Q140,175 280,205 T560,195 L560,320 L0,320 Z" fill="#86efac" opacity="0.7"/>' +
              (q.sceneBackdropSvg || "") +

              // Interactive shapes inside the scene
              items.map((it) => {
                const isHint = it.idx === hintItemId;
                const stroke = it.found ? "#facc15" : (isHint ? "#ef4444" : (it.stroke || "#1e293b"));
                const sw = it.found ? 5.5 : (isHint ? 5 : 3);
                const fill = it.found ? "#fde047" : it.fill;
                let shapeSvg = "";
                if (it.svgType === "polygon") {
                  shapeSvg = '<polygon points="' + it.points + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
                } else if (it.svgType === "rect") {
                  shapeSvg = '<rect x="' + it.x + '" y="' + it.y + '" width="' + it.w + '" height="' + it.h + '" rx="' + (it.rx || 3) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
                } else if (it.svgType === "circle") {
                  shapeSvg = '<circle cx="' + it.cx + '" cy="' + it.cy + '" r="' + it.r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
                }
                const badge = it.found
                  ? '<circle cx="' + it.lx + '" cy="' + it.ly + '" r="16" fill="#10b981" stroke="#ffffff" stroke-width="3"/>' +
                    '<text x="' + it.lx + '" y="' + (it.ly + 6) + '" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="900">✓</text>'
                  : '';
                return '<g class="w8-hunt-shape cursor-pointer" data-idx="' + it.idx + '" ' + (isHint ? 'opacity="0.95"' : '') + '>' +
                  shapeSvg +
                  badge +
                '</g>';
              }).join("") +
            '</svg>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".w8-hunt-shape").forEach((g) => {
        g.addEventListener("click", () => tapItem(Number(g.dataset.idx)));
      });

      if (!demoShown && q.showDemo) {
        demoShown = true;
        const firstT = targetItems[0];
        const el = firstT && container.querySelector('.w8-hunt-shape[data-idx="' + firstT.idx + '"]');
        if (el) setTimeout(() => api.showHandDemo(el, el, { demoKey: "w8-l3-hunter" }), 350);
      }
    }

    q._onHint = () => {
      const rem = targetItems.find((x) => !x.found);
      if (rem) { hintItemId = rem.idx; draw(); }
    };

    container._w8State = { items, targetItems, tapItem };
    draw();
  }

  // ============================================================================
  // 4. L4 — BUTTERFLY MIRROR (Multi-Color Symmetry Grid + Real Fold Animation)
  // ============================================================================
  function mountButterflyMirror(container, q, api) {
    const rows = q.rows || 4;
    const cols = q.cols || 4; // half-grid columns (or rows if horizontal)
    const horizontal = !!q.horizontal;
    const palette = q.palette || [
      { id: 1, name: "Pink", color: "#ec4899" },
      { id: 2, name: "Gold", color: "#f59e0b" }
    ];
    // leftGrid[r][c] = 0 (empty) or colorId (1..N)
    const template = q.template;
    // userGrid starts empty OR pre-filled with Clover's buggy attempt (fix-mistake challenge!)
    const userGrid = q.startUserGrid
      ? q.startUserGrid.map((row) => row.slice())
      : Array.from({ length: rows }, () => Array(cols).fill(0));

    let activeColor = palette[0].id;
    let folding = false;
    let badCells = [];
    let demoShown = false;

    function colorHex(id) {
      const p = palette.find((x) => x.id === id);
      return p ? p.color : "#ffffff";
    }

    function expectedVal(r, c) {
      if (horizontal) return template[rows - 1 - r][c];
      return template[r][cols - 1 - c];
    }

    function findMismatches() {
      const bad = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (userGrid[r][c] !== expectedVal(r, c)) bad.push({ r, c });
        }
      }
      return bad;
    }

    function foldAndCheck() {
      folding = true;
      badCells = [];
      api.playSfx("pop");
      draw();
      setTimeout(() => {
        folding = false;
        const bad = findMismatches();
        if (bad.length === 0) {
          api.playSfx("correct");
          draw();
          api.pass("Perfect Mirror Symmetry! Both halves match when folded!");
        } else {
          badCells = bad;
          draw();
          api.softWrong(bad.length + " square" + (bad.length > 1 ? "s don't" : " doesn't") + " match the mirror yet! Check the glowing squares.");
        }
      }, 650);
    }

    function toggleCell(r, c) {
      badCells = [];
      userGrid[r][c] = (userGrid[r][c] === activeColor) ? 0 : activeColor;
      api.playSfx("pop");
      draw();
    }

    function renderGridCell(val, r, c, editable) {
      const isBad = editable && badCells.some((b) => b.r === r && b.c === c);
      const bg = val ? colorHex(val) : "#ffffff";
      const cls = editable ? "w8-sym-cell cursor-pointer active:scale-95" : "";
      return '<button type="button" ' + (editable ? 'data-r="' + r + '" data-c="' + c + '"' : 'disabled') +
        ' class="' + cls + ' w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] rounded-xl border-3 transition-all flex items-center justify-center shadow-sm ' +
        (isBad ? 'border-rose-500 ring-4 ring-rose-300 animate-pulse' : (val ? 'border-white/80' : 'border-purple-200')) +
        '" style="background:' + bg + ';">' +
        (val ? '<span class="text-2xl opacity-90">✨</span>' : '') +
      '</button>';
    }

    function draw() {
      const leftPanel =
        '<div class="grid gap-1.5 p-2.5 bg-purple-50/90 rounded-2xl border-2 border-purple-200" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr));">' +
          template.map((row, r) => row.map((v, c) => renderGridCell(v, r, c, false)).join("")).join("") +
        '</div>';

      const rightPanel =
        '<div class="grid gap-1.5 p-2.5 bg-pink-50/90 rounded-2xl border-2 border-pink-300 transition-transform duration-500" ' +
          'style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr));' +
          (folding ? (horizontal ? 'transform:translateY(-85%) scaleY(0.85);opacity:0.75;' : 'transform:translateX(-85%) scaleX(-0.92);opacity:0.75;') : '') + '">' +
          userGrid.map((row, r) => row.map((v, c) => renderGridCell(v, r, c, true)).join("")).join("") +
        '</div>';

      const mirrorLine = horizontal
        ? '<div class="w-full h-3 rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400 shadow flex items-center justify-center my-1"><span class="px-3 bg-white rounded-full text-lg font-bold text-sky-900 border border-sky-300">🌊 Mirror Lake</span></div>'
        : '<div class="flex flex-col items-center justify-center px-1">' +
            '<div class="mb-1">' + (Art ? Art.icon("butterfly", 40) : (q.centerEmoji || "🦋")) + '</div>' +
            '<div class="w-2.5 flex-1 min-h-[210px] rounded-full bg-gradient-to-b from-fuchsia-500 via-amber-400 to-fuchsia-500 shadow"></div>' +
          '</div>';

      container.innerHTML =
        '<div class="flex flex-col md:flex-row items-center justify-center gap-5">' +
          '<div class="flex ' + (horizontal ? 'flex-col' : 'flex-row') + ' items-center justify-center gap-2 bg-gradient-to-br from-fuchsia-50 via-white to-sky-50 p-3 rounded-3xl border-3 border-fuchsia-200 shadow-lg">' +
            leftPanel + mirrorLine + rightPanel +
          '</div>' +
          '<div class="flex flex-col items-center gap-3 min-w-[210px]">' +
            '<div class="flex flex-wrap justify-center gap-2">' +
              palette.map((p) =>
                '<button type="button" class="w8-sym-pal min-w-[100px] min-h-[72px] px-4 rounded-2xl border-4 font-display font-bold text-2xl text-white shadow flex items-center justify-center gap-2 ' +
                  (activeColor === p.id ? 'border-slate-900 ring-4 ring-purple-200 scale-105' : 'border-white/70 opacity-80') +
                  '" data-cid="' + p.id + '" style="background:' + p.color + ';">' +
                  (activeColor === p.id ? '🖌️ ' : '') + p.name +
                '</button>'
              ).join("") +
            '</div>' +
            '<button type="button" id="w8-sym-check" class="btn-magic w-full min-h-[72px] px-7 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white text-2xl shadow-lg">Fold &amp; Check 🦋</button>' +
            '<button type="button" id="w8-sym-clear" class="w-full min-h-[72px] px-5 rounded-2xl bg-slate-100 border-3 border-slate-300 font-display font-bold text-2xl text-slate-800">🧹 Clear</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".w8-sym-pal").forEach((b) => {
        b.addEventListener("click", () => {
          activeColor = Number(b.dataset.cid);
          api.playSfx("pop");
          draw();
        });
      });
      container.querySelectorAll(".w8-sym-cell").forEach((b) => {
        b.addEventListener("click", () => toggleCell(Number(b.dataset.r), Number(b.dataset.c)));
      });
      container.querySelector("#w8-sym-clear").addEventListener("click", () => {
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) userGrid[r][c] = 0;
        badCells = [];
        api.playSfx("pop");
        draw();
      });
      container.querySelector("#w8-sym-check").addEventListener("click", () => foldAndCheck());

      if (!demoShown && q.showDemo) {
        demoShown = true;
        const firstTarget = container.querySelector('.w8-sym-cell[data-r="0"][data-c="0"]');
        if (firstTarget) setTimeout(() => api.showHandDemo(firstTarget, firstTarget, { demoKey: "w8-l4-mirror" }), 350);
      }
    }

    q._onHint = () => {
      const bad = findMismatches();
      if (bad.length) { badCells = [bad[0]]; draw(); }
    };

    container._w8State = { userGrid, expectedVal, findMismatches, foldAndCheck };
    draw();
  }

  // ============================================================================
  // 5. L5 — 3D SHADOW BOX (Rotatable 3D SVG Solids + Touch-Count Faces/Vertices OR Drag Shadow Match)
  // ============================================================================
  const SOLIDS_3D = {
    cube: {
      name: "Cube", emoji: "🧊", faces: 6, edges: 12, vertices: 8,
      shadowType: "square", shadowLabel: "Square Shadow",
      verts: [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],
      faceIdx: [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,3,7,4],[1,2,6,5]],
      colors: ["#38bdf8","#0ea5e9","#0284c7","#7dd3fc","#0369a1","#06b6d4"]
    },
    prism: {
      name: "Gift Box (Prism)", emoji: "🎁", faces: 6, edges: 12, vertices: 8,
      shadowType: "rectangle", shadowLabel: "Rectangle Shadow",
      verts: [[-1.35,-0.8,-0.8],[1.35,-0.8,-0.8],[1.35,0.8,-0.8],[-1.35,0.8,-0.8],[-1.35,-0.8,0.8],[1.35,-0.8,0.8],[1.35,0.8,0.8],[-1.35,0.8,0.8]],
      faceIdx: [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,3,7,4],[1,2,6,5]],
      colors: ["#f472b6","#ec4899","#db2777","#f9a8d4","#be185d","#e879f9"]
    },
    pyramid: {
      name: "Square Pyramid", emoji: "⛺", faces: 5, edges: 8, vertices: 5,
      shadowType: "triangle", shadowLabel: "Triangle Shadow",
      verts: [[-1,0.9,-1],[1,0.9,-1],[1,0.9,1],[-1,0.9,1],[0,-1.15,0]],
      faceIdx: [[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],
      colors: ["#fbbf24","#f59e0b","#d97706","#fcd34d","#f97316"]
    },
    tri_prism: {
      name: "Tent Prism", emoji: "🏕️", faces: 5, edges: 9, vertices: 6,
      shadowType: "triangle", shadowLabel: "Triangle End",
      verts: [[-1,0.85,-1.1],[1,0.85,-1.1],[0,-0.95,-1.1],[-1,0.85,1.1],[1,0.85,1.1],[0,-0.95,1.1]],
      faceIdx: [[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]],
      colors: ["#34d399","#10b981","#059669","#6ee7b7","#14b8a6"]
    },
    cone: {
      name: "Wizard Cone", emoji: "🧙", faces: 2, edges: 1, vertices: 1,
      shadowType: "circle", shadowLabel: "Circle Base Shadow"
    },
    cylinder: {
      name: "Magic Drum (Cylinder)", emoji: "🥁", faces: 3, edges: 2, vertices: 0,
      shadowType: "circle", shadowLabel: "Circle Shadow"
    }
  };

  function project3D(v, yaw, pitch, scale, cx, cy) {
    const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = v[0] * cyaw - v[2] * syaw;
    const z1 = v[0] * syaw + v[2] * cyaw;
    const y2 = v[1] * cp - z1 * sp;
    const z2 = v[1] * sp + z1 * cp;
    return { x: cx + x1 * scale, y: cy + y2 * scale, z: z2 };
  }

  function renderSolidThumbnail(solidKey, size) {
    const sz = size || 84;
    if (solidKey === "cone") {
      return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 100 100">' +
        '<polygon points="50,12 18,78 82,78" fill="#a855f7" stroke="#581c87" stroke-width="3"/>' +
        '<ellipse cx="50" cy="78" rx="32" ry="10" fill="#c084fc" stroke="#581c87" stroke-width="3"/>' +
      '</svg>';
    }
    if (solidKey === "cylinder") {
      return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 100 100">' +
        '<rect x="22" y="26" width="56" height="50" fill="#fb7185" stroke="#881337" stroke-width="3"/>' +
        '<ellipse cx="50" cy="76" rx="28" ry="10" fill="#f43f5e" stroke="#881337" stroke-width="3"/>' +
        '<ellipse cx="50" cy="26" rx="28" ry="10" fill="#fda4af" stroke="#881337" stroke-width="3"/>' +
      '</svg>';
    }
    const s = SOLIDS_3D[solidKey] || SOLIDS_3D.cube;
    const proj = s.verts.map((v) => project3D(v, 0.55, 0.42, 26, 50, 52));
    const faces = s.faceIdx.map((f, i) => ({
      i,
      pts: f.map((vi) => proj[vi]),
      z: f.reduce((acc, vi) => acc + proj[vi].z, 0) / f.length
    })).sort((a, b) => a.z - b.z);
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 100 100">' +
      faces.map((f) =>
        '<polygon points="' + f.pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ") + '" fill="' + s.colors[f.i % s.colors.length] + '" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>'
      ).join("") +
    '</svg>';
  }

  function renderShadowSvg(shadowType) {
    if (shadowType === "square") return '<svg width="78" height="78" viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="4" fill="#1e293b"/></svg>';
    if (shadowType === "rectangle") return '<svg width="88" height="78" viewBox="0 0 110 100"><rect x="10" y="24" width="90" height="52" rx="4" fill="#1e293b"/></svg>';
    if (shadowType === "triangle") return '<svg width="78" height="78" viewBox="0 0 100 100"><polygon points="50,14 14,84 86,84" fill="#1e293b"/></svg>';
    return '<svg width="78" height="78" viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="#1e293b"/></svg>';
  }

  function mount3DShadowBox(container, q, api) {
    // MODE A: Custom Visual Shadow Box (Lamp + Real 2D SVG Shadows + Pointer Drag & Tap Fallback)
    if (q.mode === "shadow_match") {
      const pairs = q.pairs || [
        { id: "cube", shadow: "square", label: "Square" },
        { id: "pyramid", shadow: "triangle", label: "Triangle" },
        { id: "cylinder", shadow: "circle", label: "Circle" }
      ];
      // Shuffle display order of pieces deterministically by puzzle sig
      const shuffledPieces = pairs.slice().reverse();
      const placed = {}; // slotId -> solidId
      let selectedSolid = null;
      let demoShown = false;

      function checkShadows() {
        const allFilled = pairs.every((p) => placed[p.id]);
        if (!allFilled) {
          api.softWrong("Place all 3 solids onto their shadows first!");
          return false;
        }
        const allRight = pairs.every((p) => placed[p.id] === p.id);
        if (allRight) {
          api.playSfx("correct");
          api.pass("Awesome 3D Vision! Every solid matches the flat shadow it casts!");
          return true;
        }
        api.softWrong("Look closely at the flat faces of each 3D solid — which shadow shape does it cast?");
        return false;
      }

      function drawShadowBox() {
        const usedIds = new Set(Object.values(placed));
        container.innerHTML =
          '<div class="space-y-4 flex flex-col items-center">' +
                        // Shadow Wall with 3 real 2D SVG shadows
            '<div class="w-full max-w-[600px] grid grid-cols-3 gap-3 p-4 rounded-3xl border-4 border-indigo-300 shadow-inner" style="background:linear-gradient(180deg,#e0e7ff 0%,#fef3c7 100%);">' +
              pairs.map((p) => {
                const placedId = placed[p.id];
                return '<button type="button" class="w8-sh-slot min-h-[120px] p-2 rounded-3xl border-3 flex flex-col items-center justify-center gap-1 transition ' +
                  (placedId ? 'bg-emerald-50 border-emerald-500 shadow-md' : (selectedSolid ? 'bg-amber-50 border-amber-500 border-dashed ring-4 ring-amber-200' : 'bg-white/85 border-indigo-300 border-dashed')) +
                  '" data-slot="' + p.id + '">' +
                  (placedId
                    ? renderSolidThumbnail(placedId, 76) + '<span class="text-lg font-bold text-emerald-900">' + SOLIDS_3D[placedId].name + '</span>'
                    : renderShadowSvg(p.shadow) + '<span class="text-lg font-bold text-slate-800">' + p.label + '</span>') +
                '</button>';
              }).join("") +
            '</div>' +

            // Tray of draggable 3D solids
            '<div class="flex flex-wrap justify-center gap-3 p-3 rounded-3xl bg-white/90 border-2 border-indigo-200">' +
              shuffledPieces.map((p) => {
                const used = usedIds.has(p.id);
                const sel = selectedSolid === p.id;
                return '<button type="button" class="w8-sh-piece min-w-[124px] min-h-[96px] p-2 rounded-2xl border-3 flex flex-col items-center justify-center transition ' +
                  (used ? 'opacity-30 pointer-events-none bg-slate-100 border-slate-200' : (sel ? 'bg-amber-100 border-amber-500 ring-4 ring-amber-300 scale-105' : 'bg-white border-indigo-300 shadow hover:scale-105')) +
                  '" style="touch-action:none;" data-piece="' + p.id + '">' +
                  renderSolidThumbnail(p.id, 72) +
                  '<span class="text-lg font-bold text-indigo-950">' + SOLIDS_3D[p.id].name + '</span>' +
                '</button>';
              }).join("") +
            '</div>' +

            '<div class="flex flex-wrap justify-center gap-3">' +
              '<button type="button" id="w8-sh-reset" class="min-w-[110px] min-h-[72px] px-5 rounded-2xl bg-slate-100 border-3 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Reset</button>' +
              '<button type="button" id="w8-sh-check" class="btn-magic min-h-[72px] px-9 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl shadow-lg">Check Shadows ✓</button>' +
            '</div>' +
          '</div>';

        // Pointer drag + tap fallback on 3D solid pieces
        container.querySelectorAll(".w8-sh-piece").forEach((el) => {
          const pid = el.dataset.piece;
          let ghost = null, dragged = false, sx = 0, sy = 0;
          el.addEventListener("pointerdown", (e) => {
            sx = e.clientX; sy = e.clientY; dragged = false;
            try { el.setPointerCapture(e.pointerId); } catch (_) {}
          });
          el.addEventListener("pointermove", (e) => {
            if (!dragged && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) {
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
              const sl = hit && hit.closest ? hit.closest(".w8-sh-slot") : null;
              if (sl) {
                placed[sl.dataset.slot] = pid;
                selectedSolid = null;
                api.playSfx("snap");
                drawShadowBox();
                return;
              }
            }
            selectedSolid = selectedSolid === pid ? null : pid;
            api.playSfx("pop");
            drawShadowBox();
          });
        });

        container.querySelectorAll(".w8-sh-slot").forEach((sl) => {
          sl.addEventListener("click", () => {
            const sid = sl.dataset.slot;
            if (selectedSolid) {
              placed[sid] = selectedSolid;
              selectedSolid = null;
              api.playSfx("snap");
              drawShadowBox();
            } else if (placed[sid]) {
              delete placed[sid];
              api.playSfx("pop");
              drawShadowBox();
            }
          });
        });

        container.querySelector("#w8-sh-reset").addEventListener("click", () => {
          Object.keys(placed).forEach((k) => delete placed[k]);
          selectedSolid = null;
          api.playSfx("pop");
          drawShadowBox();
        });
        container.querySelector("#w8-sh-check").addEventListener("click", () => checkShadows());

        if (!demoShown && q.showDemo) {
          demoShown = true;
          const p0 = container.querySelector('.w8-sh-piece');
          const s0 = container.querySelector('.w8-sh-slot');
          if (p0 && s0) setTimeout(() => api.showHandDemo(p0, s0, { demoKey: "w8-l5-shadow" }), 350);
        }
      }

      container._w8State = { placed, checkShadows, drawShadowBox };
      drawShadowBox();
      return;
    }

    // MODE B: Interactive Rotatable 3D Solid — Tap & Paint Every Face or Vertex to Count!
    const solid = SOLIDS_3D[q.solidKey] || SOLIDS_3D.cube;
    const countTarget = q.countTarget || "faces"; // "faces" or "vertices"
    const expectedCount = countTarget === "vertices" ? solid.vertices : solid.faces;
    let yaw = 0.65;
    let pitch = 0.45;
    const marked = new Set();
    let demoShown = false;

    function checkCount() {
      if (marked.size === expectedCount) {
        api.playSfx("correct");
        api.pass("You counted all " + expectedCount + " " + countTarget + " on the " + solid.name + "!");
        return true;
      }
      api.softWrong("You found " + marked.size + " " + countTarget + " so far! Spin the " + solid.name + " to find the hidden ones on the back or bottom!");
      return false;
    }

    function draw() {
      const proj = solid.verts.map((v) => project3D(v, yaw, pitch, 64, 150, 125));
      const faces = solid.faceIdx.map((f, i) => ({
        i,
        pts: f.map((vi) => proj[vi]),
        z: f.reduce((acc, vi) => acc + proj[vi].z, 0) / f.length
      })).sort((a, b) => a.z - b.z);

      container.innerHTML =
        '<div class="space-y-4 flex flex-col items-center">' +
          '<div class="flex flex-wrap items-center justify-center gap-4 bg-indigo-50 border-2 border-indigo-200 rounded-3xl px-5 py-3">' +
            '<span class="text-4xl">' + solid.emoji + '</span>' +
            '<span class="font-display font-bold text-2xl text-indigo-950">' + solid.name + '</span>' +
            '<span class="px-4 py-1 rounded-2xl bg-white border-2 border-indigo-300 font-display font-bold text-3xl text-indigo-800">' +
              marked.size + ' ' + countTarget + ' painted' +
            '</span>' +
          '</div>' +

          // Rotatable 3D SVG Canvas
          '<svg id="w8-3d-svg" viewBox="0 0 300 250" class="w-full max-w-[400px] h-auto rounded-3xl border-4 border-indigo-300 shadow-lg select-none" style="background:radial-gradient(circle at 50% 35%,#eef2ff,#c7d2fe);touch-action:none;">' +
            // Drop shadow ellipse
            '<ellipse cx="150" cy="222" rx="76" ry="16" fill="#312e81" opacity="0.18"/>' +
            // Faces (back-to-front painter's order)
            faces.map((f) => {
              const isMarked = countTarget === "faces" && marked.has(f.i);
              const cx = f.pts.reduce((s, p) => s + p.x, 0) / f.pts.length;
              const cy = f.pts.reduce((s, p) => s + p.y, 0) / f.pts.length;
              return '<g class="' + (countTarget === "faces" ? 'w8-3d-face cursor-pointer' : '') + '" data-fi="' + f.i + '">' +
                '<polygon points="' + f.pts.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ") + '" ' +
                  'fill="' + (isMarked ? '#facc15' : solid.colors[f.i % solid.colors.length]) + '" ' +
                  'fill-opacity="0.92" stroke="#1e1b4b" stroke-width="3" stroke-linejoin="round"/>' +
                (isMarked ? '<text x="' + cx.toFixed(1) + '" y="' + (cy + 7).toFixed(1) + '" text-anchor="middle" fill="#1e1b4b" font-size="22" font-weight="900">✓</text>' : '') +
              '</g>';
            }).join("") +
            // Vertices (clickable when counting vertices)
            (countTarget === "vertices"
              ? proj.map((p, vi) => {
                  const isM = marked.has(vi);
                  return '<g class="w8-3d-vert cursor-pointer" data-vi="' + vi + '">' +
                    '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="24" fill="transparent"/>' +
                    '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (isM ? 14 : 11) + '" fill="' + (isM ? '#facc15' : '#ffffff') + '" stroke="#312e81" stroke-width="3.5"/>' +
                    (isM ? '<text x="' + p.x.toFixed(1) + '" y="' + (p.y + 5).toFixed(1) + '" text-anchor="middle" fill="#1e1b4b" font-size="14" font-weight="900">✓</text>' : '') +
                  '</g>';
                }).join("")
              : '') +
          '</svg>' +

          // Spin & Check Controls (>=72px)
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="w8-3d-left" class="min-w-[88px] min-h-[72px] px-4 rounded-2xl bg-indigo-100 border-3 border-indigo-400 font-display font-bold text-2xl text-indigo-950">↺ Spin</button>' +
            '<button type="button" id="w8-3d-flip" class="min-w-[88px] min-h-[72px] px-4 rounded-2xl bg-sky-100 border-3 border-sky-400 font-display font-bold text-2xl text-sky-950">⇅ Tilt</button>' +
            '<button type="button" id="w8-3d-right" class="min-w-[88px] min-h-[72px] px-4 rounded-2xl bg-indigo-100 border-3 border-indigo-400 font-display font-bold text-2xl text-indigo-950">↻ Spin</button>' +
            '<button type="button" id="w8-3d-check" class="btn-magic min-h-[72px] px-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl shadow-lg">Done (' + marked.size + ') ✓</button>' +
          '</div>' +
        '</div>';

      const svgEl = container.querySelector("#w8-3d-svg");
      let dragging = false, lx = 0, ly = 0, moved = false;
      svgEl.addEventListener("pointerdown", (e) => {
        dragging = true; moved = false; lx = e.clientX; ly = e.clientY;
      });
      const onMove = (e) => {
        if (!dragging) return;
        const dx = e.clientX - lx, dy = e.clientY - ly;
        if (Math.hypot(dx, dy) > 6) moved = true;
        if (!moved) return;
        yaw += dx * 0.015;
        pitch = clamp(pitch + dy * 0.015, -1.4, 1.4);
        lx = e.clientX; ly = e.clientY;
        draw();
      };
      const onUp = () => { dragging = false; };
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });

      container.querySelectorAll(".w8-3d-face").forEach((g) => {
        g.addEventListener("click", () => {
          if (moved) return;
          const fi = Number(g.dataset.fi);
          if (!marked.has(fi)) {
            marked.add(fi);
            api.playSfx("crystal");
            api.speak(String(marked.size));
            draw();
          }
        });
      });
      container.querySelectorAll(".w8-3d-vert").forEach((g) => {
        g.addEventListener("click", () => {
          if (moved) return;
          const vi = Number(g.dataset.vi);
          if (!marked.has(vi)) {
            marked.add(vi);
            api.playSfx("crystal");
            api.speak(String(marked.size));
            draw();
          }
        });
      });

      container.querySelector("#w8-3d-left").addEventListener("click", () => { yaw -= 0.7; api.playSfx("pop"); draw(); });
      container.querySelector("#w8-3d-right").addEventListener("click", () => { yaw += 0.7; api.playSfx("pop"); draw(); });
      container.querySelector("#w8-3d-flip").addEventListener("click", () => { pitch = pitch > 0 ? -0.9 : 0.7; api.playSfx("pop"); draw(); });
      container.querySelector("#w8-3d-check").addEventListener("click", () => checkCount());

      if (!demoShown && q.showDemo) {
        demoShown = true;
        const spinBtn = container.querySelector("#w8-3d-right");
        if (spinBtn) setTimeout(() => api.showHandDemo(svgEl, spinBtn, { demoKey: "w8-l5-3d" }), 350);
      }
    }

    q._onHint = () => {
      yaw += 1.4;
      pitch = -pitch;
      draw();
    };

    container._w8State = { marked, expectedCount, checkCount };
    draw();
  }

  // ============================================================================
  // 6. L6 — GUIDE THE GARDEN ROBOT (Arrow Sequence Programming + Animated Run)
  // ============================================================================
  function mountGardenRobot(container, q, api) {
    const rows = q.rows || 4;
    const cols = q.cols || 5;
    const start = q.start || { r: 3, c: 0 };
    const goal = q.goal || { r: 0, c: 4 };
    const walls = q.walls || [];
    const seeds = q.seeds || []; // optional collectibles before goal
    const maxSteps = q.maxSteps || 12;
    let program = (q.startProgram || []).slice(); // pre-loaded for Debug Pip's Code!
    let botPos = { r: start.r, c: start.c };
    let collected = new Set();
    let running = false;
    let activeStep = -1;
    let crashStep = -1;
    let demoShown = false;

    const DIRS = {
      U: { dr: -1, dc: 0, icon: "⬆️", label: "Up" },
      D: { dr: 1, dc: 0, icon: "⬇️", label: "Down" },
      L: { dr: 0, dc: -1, icon: "⬅️", label: "Left" },
      R: { dr: 0, dc: 1, icon: "➡️", label: "Right" }
    };

    function isWall(r, c) { return walls.some((w) => w.r === r && w.c === c); }
    function seedIdxAt(r, c) { return seeds.findIndex((s) => s.r === r && s.c === c); }

    async function runProgram() {
      if (running) return;
      if (!program.length) {
        api.softWrong("Tap the arrow buttons to program the robot first!");
        return;
      }
      running = true;
      crashStep = -1;
      botPos = { r: start.r, c: start.c };
      collected = new Set();
      draw();

      for (let i = 0; i < program.length; i++) {
        activeStep = i;
        const d = DIRS[program[i]];
        const nr = botPos.r + d.dr;
        const nc = botPos.c + d.dc;
        draw();
        await new Promise((res) => setTimeout(res, 290));
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || isWall(nr, nc)) {
          crashStep = i;
          running = false;
          activeStep = -1;
          draw();
          api.softWrong("Bonk! Step " + (i + 1) + " hit a hedge! Tap that arrow to fix it.");
          return;
        }
        botPos = { r: nr, c: nc };
        api.playSfx("hop");
        const si = seedIdxAt(nr, nc);
        if (si !== -1 && !collected.has(si)) {
          collected.add(si);
          api.playSfx("crystal");
        }
        draw();
      }

      running = false;
      activeStep = -1;
      const reachedGoal = botPos.r === goal.r && botPos.c === goal.c;
      const allSeeds = seeds.every((_, i) => collected.has(i));
      if (reachedGoal && allSeeds) {
        if (q.optimalSteps && program.length > q.optimalSteps) {
          api.softWrong("You reached the flower in " + program.length + " steps! Can you find a shorter path in " + q.optimalSteps + " steps?");
        } else {
          api.playSfx("correct");
          api.pass("Super Coder! Your robot reached the flower in " + program.length + " steps!");
        }
      } else if (reachedGoal && !allSeeds) {
        api.softWrong("You reached the goal, but forgot the magic seed! Pick it up on the way.");
      } else {
        api.softWrong("Almost there! Add a few more arrows so the robot reaches the glowing flower.");
      }
    }

    function draw() {
      const botSvg = '<svg width="46" height="46" viewBox="0 0 64 64"><rect x="14" y="18" width="36" height="30" rx="8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="3"/><line x1="32" y1="8" x2="32" y2="18" stroke="#0c4a6e" stroke-width="3"/><circle cx="32" cy="7" r="4" fill="#facc15"/><circle cx="24" cy="31" r="4.5" fill="#ffffff"/><circle cx="40" cy="31" r="4.5" fill="#ffffff"/><circle cx="24" cy="31" r="2" fill="#0f172a"/><circle cx="40" cy="31" r="2" fill="#0f172a"/><rect x="23" y="40" width="18" height="4" rx="2" fill="#0c4a6e"/></svg>';
      const goalSvg = Art ? Art.icon("flower", 44) : '🌺';

      container.innerHTML =
        '<div class="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5 items-center justify-items-center">' +
          '<div class="grid gap-1.5 p-2.5 rounded-3xl border-4 border-emerald-400 shadow-lg" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr));background:linear-gradient(135deg,#dcfce7,#bbf7d0);">' +
            Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((__, c) => {
                const isBot = botPos.r === r && botPos.c === c;
                const isGoal = goal.r === r && goal.c === c;
                const wall = isWall(r, c);
                const si = seedIdxAt(r, c);
                const hasSeed = si !== -1 && !collected.has(si);
                return '<div class="w-[58px] h-[58px] sm:w-[64px] sm:h-[64px] rounded-2xl flex items-center justify-center text-3xl border-2 ' +
                  (wall ? 'bg-emerald-700 border-emerald-800' : (isGoal ? 'bg-amber-100 border-amber-400 ring-2 ring-amber-300' : 'bg-white/90 border-emerald-200')) + '">' +
                  (isBot ? '<span class="animate-bounce">' + botSvg + '</span>' : wall ? '🌳' : hasSeed ? '🌱' : isGoal ? goalSvg : '') +
                '</div>';
              }).join("")
            ).join("") +
          '</div>' +

          '<div class="w-full space-y-3 flex flex-col items-center">' +
            '<div class="flex flex-wrap justify-center items-center gap-3 bg-emerald-50 border-2 border-emerald-300 rounded-2xl px-4 py-2">' +
              '<span class="font-display font-bold text-2xl text-emerald-950">Steps: ' + program.length + (q.optimalSteps ? ' / Goal ≤ ' + q.optimalSteps : '') + '</span>' +
              (seeds.length ? '<span class="px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-xl">🌱 ' + collected.size + '/' + seeds.length + '</span>' : '') +
            '</div>' +

            '<div class="w-full min-h-[72px] bg-slate-900 rounded-3xl p-2.5 border-3 border-slate-700 flex flex-wrap items-center gap-2">' +
              (program.length === 0
                ? '<span class="text-slate-300 font-display text-xl px-2">Tap arrows below...</span>'
                : program.map((step, i) =>
                    '<button type="button" class="w8-rob-step min-w-[54px] min-h-[54px] px-2 rounded-2xl font-display font-bold text-2xl border-2 transition ' +
                      (i === crashStep ? 'bg-rose-500 border-white text-white animate-pulse' : (i === activeStep ? 'bg-amber-400 border-white text-slate-900 scale-110' : 'bg-sky-500 border-sky-300 text-white')) +
                      '" data-si="' + i + '" title="Tap to remove">' + DIRS[step].icon + '</button>'
                  ).join("")) +
            '</div>' +

            '<div class="flex flex-wrap justify-center items-center gap-2">' +
              ["U","D","L","R"].map((k) =>
                '<button type="button" class="w8-rob-add min-w-[72px] min-h-[72px] rounded-2xl bg-sky-100 border-3 border-sky-400 text-3xl shadow active:scale-95" data-dir="' + k + '">' + DIRS[k].icon + '</button>'
              ).join("") +
            '</div>' +
            '<div class="flex justify-center gap-3 w-full">' +
              '<button type="button" id="w8-rob-clear" class="min-w-[96px] min-h-[72px] px-4 rounded-2xl bg-rose-100 border-3 border-rose-300 font-display font-bold text-xl text-rose-900">Clear</button>' +
              '<button type="button" id="w8-rob-run" class="btn-magic flex-1 min-h-[72px] px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl shadow-lg">Run ▶️</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".w8-rob-add").forEach((b) => {
        b.addEventListener("click", () => {
          if (running || program.length >= maxSteps) return;
          program.push(b.dataset.dir);
          botPos = { r: start.r, c: start.c };
          collected = new Set();
          crashStep = -1;
          api.playSfx("pop");
          draw();
        });
      });
      container.querySelectorAll(".w8-rob-step").forEach((b) => {
        b.addEventListener("click", () => {
          if (running) return;
          program.splice(Number(b.dataset.si), 1);
          botPos = { r: start.r, c: start.c };
          collected = new Set();
          crashStep = -1;
          api.playSfx("pop");
          draw();
        });
      });
      container.querySelector("#w8-rob-clear").addEventListener("click", () => {
        if (running) return;
        program = [];
        botPos = { r: start.r, c: start.c };
        collected = new Set();
        crashStep = -1;
        api.playSfx("pop");
        draw();
      });
      container.querySelector("#w8-rob-run").addEventListener("click", () => runProgram());

      if (!demoShown && q.showDemo) {
        demoShown = true;
        const rBtn = container.querySelector('.w8-rob-add[data-dir="R"]');
        const runBtn = container.querySelector("#w8-rob-run");
        if (rBtn && runBtn) setTimeout(() => api.showHandDemo(rBtn, runBtn, { demoKey: "w8-l6-robot" }), 350);
      }
    }

    q._onHint = () => {
      if (q.hintFirstDir && program.length === 0) {
        program.push(q.hintFirstDir);
        draw();
      }
    };

    container._w8State = { getProgram: () => program, setProgram: (p) => { program = p.slice(); draw(); }, runProgram };
    draw();
  }

  // ============================================================================
  // 7. L7 — HIDDEN TREASURE MAP (Coordinate Grid + Compass Follow OR Give Pip Directions)
  // ============================================================================
  function mountTreasureMap(container, q, api) {
    const cols = ["A", "B", "C", "D", "E"];
    const rows = [1, 2, 3, 4];
    const landmarks = q.landmarks || {}; // key "r-c" -> emoji
    const mode = q.mode || "dig"; // "dig" (follow clues & tap square) or "guide_pip" (give N/S/E/W steps to Pip)

    // State for "dig" mode
    let picked = null;
    // State for "guide_pip" mode
    let pipPos = q.start ? { r: q.start.r, c: q.start.c } : { r: 0, c: 0 };
    let dirSteps = { E: 0, W: 0, S: 0, N: 0 };
    let demoShown = false;

    function coordName(r, c) { return cols[c] + rows[r]; }

    function checkDig() {
      if (!picked) {
        api.softWrong("Tap a square on the treasure map to dig!");
        return false;
      }
      if (picked.r === q.target.r && picked.c === q.target.c) {
        api.playSfx("correct");
        api.pass("Treasure found at " + coordName(picked.r, picked.c) + "! Great map reading!");
        return true;
      }
      api.softWrong("Nothing at " + coordName(picked.r, picked.c) + "! Start at " + coordName(q.start.r, q.start.c) + " and follow the compass steps.");
      return false;
    }

    function checkGuidePip() {
      const endR = q.start.r + dirSteps.S - dirSteps.N;
      const endC = q.start.c + dirSteps.E - dirSteps.W;
      pipPos = { r: clamp(endR, 0, rows.length - 1), c: clamp(endC, 0, cols.length - 1) };
      draw();
      if (endR === q.target.r && endC === q.target.c) {
        api.playSfx("correct");
        api.pass("Pip flew right to the treasure at " + coordName(q.target.r, q.target.c) + "!");
        return true;
      }
      api.softWrong("Pip landed at " + coordName(pipPos.r, pipPos.c) + ", not " + coordName(q.target.r, q.target.c) + "! Adjust the North/South or East/West steps.");
      return false;
    }

    function draw() {
      const compassSvg = '<svg width="78" height="78" viewBox="0 0 80 80"><circle cx="40" cy="40" r="35" fill="#fffbeb" stroke="#b45309" stroke-width="3"/><polygon points="40,8 46,36 40,32 34,36" fill="#ef4444"/><polygon points="40,72 46,44 40,48 34,44" fill="#334155"/><polygon points="72,40 44,46 48,40 44,34" fill="#0ea5e9"/><polygon points="8,40 36,46 32,40 36,34" fill="#0ea5e9"/><text x="40" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#991b1b">N</text><text x="40" y="70" text-anchor="middle" font-size="11" font-weight="900" fill="#1e293b">S</text><text x="66" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#0369a1">E</text><text x="14" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#0369a1">W</text></svg>';

      container.innerHTML =
        '<div class="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5 items-center justify-items-center">' +
          '<div class="p-2.5 rounded-3xl border-4 border-amber-700 shadow-xl" style="background:linear-gradient(135deg,#fef3c7,#fde68a);">' +
            '<div class="grid gap-1 mb-1" style="grid-template-columns:34px repeat(5,minmax(0,1fr));">' +
              '<div></div>' +
              cols.map((ch) => '<div class="text-center font-display font-bold text-2xl text-amber-950">' + ch + '</div>').join("") +
            '</div>' +
            rows.map((num, r) =>
              '<div class="grid gap-1 mb-1 items-center" style="grid-template-columns:34px repeat(5,minmax(0,1fr));">' +
                '<div class="text-center font-display font-bold text-2xl text-amber-950">' + num + '</div>' +
                cols.map((ch, c) => {
                  const isStart = q.start.r === r && q.start.c === c;
                  const isPicked = picked && picked.r === r && picked.c === c;
                  const isTargetVis = mode === "guide_pip" && q.target.r === r && q.target.c === c;
                  const isPip = mode === "guide_pip" && pipPos.r === r && pipPos.c === c;
                  const lm = landmarks[r + "-" + c] || "";
                  return '<button type="button" class="w8-map-cell w-[58px] h-[58px] sm:w-[64px] sm:h-[64px] rounded-2xl border-3 flex flex-col items-center justify-center transition ' +
                    (isPicked ? 'bg-amber-300 border-amber-700 ring-4 ring-amber-400 scale-105' : (isStart ? 'bg-sky-100 border-sky-400' : (isTargetVis ? 'bg-emerald-100 border-emerald-500 ring-2 ring-emerald-300' : 'bg-amber-50/90 border-amber-300 hover:bg-amber-100'))) +
                    '" data-r="' + r + '" data-c="' + c + '">' +
                    '<span class="text-2xl">' + (isPip ? '🦉' : isTargetVis ? '💎' : isPicked ? '⛏️' : lm || (isStart ? '🚩' : '')) + '</span>' +
                    '<span class="text-xs font-bold text-amber-900/70">' + ch + num + '</span>' +
                  '</button>';
                }).join("") +
              '</div>'
            ).join("") +
          '</div>' +

          '<div class="w-full space-y-4 flex flex-col items-center">' +
            '<div class="w-full flex items-center justify-between gap-3 bg-amber-50 border-3 border-amber-300 rounded-3xl p-4 shadow">' +
              '<div class="flex-1 font-display font-bold text-2xl text-amber-950">' + q.clueHtml + '</div>' +
              compassSvg +
            '</div>' +
            (mode === "dig"
              ? '<button type="button" id="w8-map-dig" class="btn-magic w-full min-h-[72px] px-8 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-2xl shadow-lg">' +
                  (picked ? 'Dig at ' + coordName(picked.r, picked.c) + ' ⛏️' : 'Tap a Square to Dig ⛏️') +
                '</button>'
              : '<div class="flex flex-col items-center gap-3 w-full">' +
                  '<div class="grid grid-cols-2 gap-2 w-full">' +
                    ["N","S","E","W"].map((d) => {
                      const arrows = { N: "⬆️ N", S: "⬇️ S", E: "➡️ E", W: "⬅️ W" };
                      return '<div class="flex items-center justify-between gap-1 bg-white rounded-2xl border-2 border-amber-300 p-1.5">' +
                        '<button type="button" class="w8-dir-dec min-w-[48px] min-h-[56px] rounded-xl bg-slate-100 font-display font-bold text-2xl" data-d="' + d + '">−</button>' +
                        '<div class="text-center"><div class="text-base font-bold text-amber-900">' + arrows[d] + '</div><div class="font-display font-bold text-2xl text-amber-950">' + dirSteps[d] + '</div></div>' +
                        '<button type="button" class="w8-dir-inc min-w-[48px] min-h-[56px] rounded-xl bg-amber-400 text-white font-display font-bold text-2xl" data-d="' + d + '">+</button>' +
                      '</div>';
                    }).join("") +
                  '</div>' +
                  '<button type="button" id="w8-map-fly" class="btn-magic w-full min-h-[72px] px-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl shadow-lg">Fly Pip! 🦉</button>' +
                '</div>') +
          '</div>' +
        '</div>';

      if (mode === "dig") {
        container.querySelectorAll(".w8-map-cell").forEach((b) => {
          b.addEventListener("click", () => {
            picked = { r: Number(b.dataset.r), c: Number(b.dataset.c) };
            api.playSfx("pop");
            api.speak(coordName(picked.r, picked.c));
            draw();
          });
        });
        container.querySelector("#w8-map-dig").addEventListener("click", () => checkDig());
      } else {
        container.querySelectorAll(".w8-dir-inc").forEach((b) => {
          b.addEventListener("click", () => {
            const d = b.dataset.d;
            if (dirSteps[d] < 4) { dirSteps[d]++; api.playSfx("pop"); draw(); }
          });
        });
        container.querySelectorAll(".w8-dir-dec").forEach((b) => {
          b.addEventListener("click", () => {
            const d = b.dataset.d;
            if (dirSteps[d] > 0) { dirSteps[d]--; api.playSfx("pop"); draw(); }
          });
        });
        container.querySelector("#w8-map-fly").addEventListener("click", () => checkGuidePip());
      }

      if (!demoShown && q.showDemo) {
        demoShown = true;
        const cell = container.querySelector('.w8-map-cell[data-r="' + q.start.r + '"][data-c="' + q.start.c + '"]');
        const tgt = container.querySelector('.w8-map-cell[data-r="' + q.target.r + '"][data-c="' + q.target.c + '"]');
        if (cell && tgt) setTimeout(() => api.showHandDemo(cell, tgt, { demoKey: "w8-l7-map" }), 350);
      }
    }

    container._w8State = {
      setPicked: (r, c) => { picked = { r, c }; draw(); },
      setDirs: (d) => { Object.assign(dirSteps, d); draw(); },
      checkDig,
      checkGuidePip
    };
    draw();
  }

  // ============================================================================
  // 8. L8 — BOSS: GARDEN GUARDIAN (3-Round Open Garden Designer: Shapes + Creative Symmetry + Robot)
  // ============================================================================
  function mountGardenGuardianBoss(container, q, api) {
    let round = 1; // 1: Shape Pond, 2: Open Symmetric Flowerbed, 3: Watering Robot
    const subWrapId = "w8-boss-stage";

    function renderBossShell() {
      const gems = [1, 2, 3].map((n) =>
        '<div class="flex items-center gap-2 px-4 py-2 rounded-2xl border-2 font-display font-bold text-xl ' +
          (n < round ? 'bg-emerald-500 text-white border-emerald-600' : (n === round ? 'bg-amber-300 text-amber-950 border-amber-500 ring-4 ring-amber-200' : 'bg-white/70 text-slate-500 border-slate-300')) + '">' +
          (n < round ? '💎' : n === round ? '✨' : '⚪') + ' Round ' + n +
        '</div>'
      ).join("");

      const roundTitles = {
        1: "Round 1: Build the " + q.r1.shapeName + " Pond!",
        2: "Round 2: Plant " + q.r2.minPairs + "+ Symmetric Flower Pairs!",
        3: "Round 3: Guide the Watering Robot to the Guardian!"
      };

      container.innerHTML =
        '<div class="space-y-4">' +
          // Garden Guardian Boss Header
          '<div class="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-4 text-white shadow-lg flex flex-wrap items-center justify-between gap-3">' +
            '<div class="flex items-center gap-3">' +
              '<span class="text-5xl">🌿🧚</span>' +
              '<div>' +
                '<div class="font-display font-bold text-2xl">Garden Guardian Boss</div>' +
                '<div class="text-xl text-emerald-100">' + roundTitles[round] + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' + gems + '</div>' +
          '</div>' +
          '<div id="' + subWrapId + '"></div>' +
        '</div>';

      const sub = container.querySelector("#" + subWrapId);

      // Wrap api.pass so rounds 1 & 2 advance to next round, and round 3 wins the boss!
      const roundApi = Object.assign({}, api, {
        pass: (msg) => {
          if (round < 3) {
            api.playSfx("correct");
            api.speak("Round " + round + " complete! Next garden challenge!");
            round++;
            renderBossShell();
          } else {
            api.pass(msg || "You are the Royal Garden Designer! The Garden Guardian is blooming with joy!");
          }
        }
      });

      if (round === 1) {
        mountMagicGeoboard(sub, Object.assign({ rows: 4, cols: 4, bandColor: "#0ea5e9" }, q.r1), roundApi);
      } else if (round === 2) {
        mountCreativeSymmetryGarden(sub, q.r2, roundApi);
      } else {
        mountGardenRobot(sub, q.r3, roundApi);
      }
    }

    // Open-ended creative symmetry garden (NOT repeating L4!)
    function mountCreativeSymmetryGarden(sub, r2, rApi) {
      const rows = 3, cols = 3; // 3x3 left + mirror + 3x3 right
      const flowers = [
        { id: 1, emoji: "🌷", bg: "#fbcfe8" },
        { id: 2, emoji: "🌻", bg: "#fef08a" },
        { id: 3, emoji: "🪻", bg: "#ddd6fe" }
      ];
      let activeFl = 1;
      const left = Array.from({ length: rows }, () => Array(cols).fill(0));
      const right = Array.from({ length: rows }, () => Array(cols).fill(0));

      function countPairs() {
        let pairs = 0, bad = 0;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const lv = left[r][c];
            const rv = right[r][cols - 1 - c];
            if (lv !== rv) bad++;
            else if (lv > 0) pairs++;
          }
        }
        return { pairs, bad };
      }

      function checkDesign() {
        const { pairs, bad } = countPairs();
        if (bad > 0) {
          rApi.softWrong("Not symmetric yet! " + bad + " flower spot" + (bad > 1 ? "s don't" : " doesn't") + " match across the mirror.");
          return false;
        }
        if (pairs < r2.minPairs) {
          rApi.softWrong("Plant at least " + r2.minPairs + " matching pairs! You have " + pairs + " pairs.");
          return false;
        }
        rApi.pass("Gorgeous symmetric flowerbed with " + pairs + " matching pairs!");
        return true;
      }

      function drawR2() {
        const { pairs, bad } = countPairs();
        const flById = (id) => flowers.find((f) => f.id === id);

        sub.innerHTML =
          '<div class="space-y-4 flex flex-col items-center">' +
            '<div class="flex flex-wrap justify-center items-center gap-3 bg-pink-50 border-2 border-pink-300 rounded-3xl px-5 py-3">' +
              '<span class="font-display font-bold text-2xl text-pink-950">Design your own mirror garden! Pairs: ' + pairs + ' / ' + r2.minPairs + '+</span>' +
              (bad === 0 && pairs >= r2.minPairs ? '<span class="text-2xl">✅</span>' : '') +
            '</div>' +

            '<div class="flex flex-wrap justify-center gap-3">' +
              flowers.map((f) =>
                '<button type="button" class="w8-r2-fl min-w-[84px] min-h-[72px] px-4 rounded-2xl border-4 text-3xl ' +
                  (activeFl === f.id ? 'border-purple-700 ring-4 ring-purple-200 scale-105' : 'border-white') + '" data-fid="' + f.id + '" style="background:' + f.bg + ';">' + f.emoji + '</button>'
              ).join("") +
            '</div>' +

            '<div class="flex items-center justify-center gap-2 bg-emerald-50 p-3 rounded-3xl border-3 border-emerald-300">' +
              // Left editable side
              '<div class="grid grid-cols-3 gap-1.5">' +
                left.map((row, r) => row.map((v, c) => {
                  const fl = flById(v);
                  return '<button type="button" class="w8-r2-cell w-[64px] h-[64px] rounded-xl border-2 border-emerald-300 text-3xl flex items-center justify-center" data-side="L" data-r="' + r + '" data-c="' + c + '" style="background:' + (fl ? fl.bg : '#ffffff') + ';">' + (fl ? fl.emoji : '') + '</button>';
                }).join("")).join("") +
              '</div>' +
              '<div class="w-2.5 h-[200px] rounded-full bg-gradient-to-b from-amber-400 via-pink-500 to-amber-400"></div>' +
              // Right editable side
              '<div class="grid grid-cols-3 gap-1.5">' +
                right.map((row, r) => row.map((v, c) => {
                  const fl = flById(v);
                  return '<button type="button" class="w8-r2-cell w-[64px] h-[64px] rounded-xl border-2 border-emerald-300 text-3xl flex items-center justify-center" data-side="R" data-r="' + r + '" data-c="' + c + '" style="background:' + (fl ? fl.bg : '#ffffff') + ';">' + (fl ? fl.emoji : '') + '</button>';
                }).join("")).join("") +
              '</div>' +
            '</div>' +

            '<button type="button" id="w8-r2-check" class="btn-magic min-h-[72px] px-8 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-2xl shadow-lg">Check Mirror Garden 🌸</button>' +
          '</div>';

        sub.querySelectorAll(".w8-r2-fl").forEach((b) => {
          b.addEventListener("click", () => { activeFl = Number(b.dataset.fid); rApi.playSfx("pop"); drawR2(); });
        });
        sub.querySelectorAll(".w8-r2-cell").forEach((b) => {
          b.addEventListener("click", () => {
            const side = b.dataset.side, r = Number(b.dataset.r), c = Number(b.dataset.c);
            const grid = side === "L" ? left : right;
            grid[r][c] = grid[r][c] === activeFl ? 0 : activeFl;
            rApi.playSfx("pop");
            drawR2();
          });
        });
        sub.querySelector("#w8-r2-check").addEventListener("click", () => checkDesign());
      }

      sub._w8R2 = { left, right, checkDesign };
      drawR2();
    }

    container._w8Boss = { getRound: () => round, setRound: (r) => { round = r; renderBossShell(); } };
    renderBossShell();
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w8 = {
    mountAnimalTangram,
    mountMagicGeoboard,
    mountGardenShapeHunter,
    mountButterflyMirror,
    mount3DShadowBox,
    mountGardenRobot,
    mountTreasureMap,
    mountGardenGuardianBoss,
    isSimplePolygon,
    isRectanglePts,
    isSquarePts
  };
})(window);
