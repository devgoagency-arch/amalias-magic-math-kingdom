/* World 2: Number Builder — 20X Custom Interactive Widgets
 * Standards: CPA illustrations, >=72px targets, >=20px text, >=28px numbers,
 * Pointer drag + tap-piece-then-tap-target fallback, zero pick-1-of-4, showHandDemo.
 */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  // ---- Shared 3D SVG Base-10 Block Illustrations ----
  function svgFlat100(size) {
    const s = size || 52;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 60 60" aria-hidden="true">' +
        '<polygon points="8,14 48,14 56,6 16,6" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
        '<polygon points="48,14 56,6 56,46 48,54" fill="#d97706" stroke="#b45309" stroke-width="2"/>' +
        '<rect x="8" y="14" width="40" height="40" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
        '<path d="M16 14v40M24 14v40M32 14v40M40 14v40M8 22h40M8 30h40M8 38h40M8 46h40" stroke="#fef3c7" stroke-width="1" opacity="0.7"/>' +
      '</svg>'
    );
  }

  function svgRod10(size) {
    const s = size || 48;
    return (
      '<svg width="' + Math.round(s * 0.55) + '" height="' + s + '" viewBox="0 0 32 60" aria-hidden="true">' +
        '<polygon points="6,10 20,10 26,4 12,4" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>' +
        '<polygon points="20,10 26,4 26,50 20,56" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>' +
        '<rect x="6" y="10" width="14" height="46" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
        '<path d="M6 19h14M6 28h14M6 37h14M6 46h14" stroke="#e0f2fe" stroke-width="1.3"/>' +
      '</svg>'
    );
  }

  function svgCube1(size) {
    const s = size || 34;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 40 40" aria-hidden="true">' +
        '<polygon points="6,14 26,14 34,6 14,6" fill="#a7f3d0" stroke="#047857" stroke-width="2"/>' +
        '<polygon points="26,14 34,6 34,26 26,34" fill="#059669" stroke="#047857" stroke-width="2"/>' +
        '<rect x="6" y="14" width="20" height="20" rx="2" fill="#10b981" stroke="#047857" stroke-width="2"/>' +
      '</svg>'
    );
  }

  function svgCottage(num, isLit, isHighlight) {
    const roof = isLit ? "#db2777" : "#64748b";
    const wall = isLit ? "#fef3c7" : "#cbd5e1";
    const win = isLit ? "#fde047" : "#475569";
    const stroke = isHighlight ? "#7c3aed" : isLit ? "#d97706" : "#475569";
    return (
      '<svg width="74" height="68" viewBox="0 0 80 74" aria-hidden="true">' +
        '<polygon points="8,32 40,6 72,32" fill="' + roof + '" stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="14" y="31" width="52" height="38" rx="6" fill="' + wall + '" stroke="' + stroke + '" stroke-width="3"/>' +
        '<rect x="22" y="39" width="14" height="14" rx="3" fill="' + win + '" stroke="#92400e" stroke-width="2"/>' +
        '<rect x="44" y="39" width="14" height="14" rx="3" fill="' + win + '" stroke="#92400e" stroke-width="2"/>' +
        (isLit ? '<circle cx="40" cy="19" r="4" fill="#fde047"/>' : '<path d="M22 39l36 24M58 39L22 63" stroke="#64748b" stroke-width="3" opacity="0.5"/>') +
      '</svg>'
    );
  }

  function svgSock(color, stripe, size) {
    const s = size || 58;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M22 8h20v26c0 6-2 10-8 14l-10 6c-6 3-13 0-15-5-2-6 1-12 6-15l7-4V8z" fill="' + color + '" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="22" y="13" width="20" height="6" fill="' + stripe + '"/>' +
        '<rect x="22" y="22" width="20" height="5" fill="' + stripe + '" opacity="0.8"/>' +
        '<circle cx="16" cy="46" r="5" fill="' + stripe + '"/>' +
      '</svg>'
    );
  }

  function svgFirefly(size) {
    const s = size || 38;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 44 44" aria-hidden="true">' +
        '<circle cx="22" cy="24" r="14" fill="#fde047" opacity="0.32"/>' +
        '<ellipse cx="14" cy="17" rx="8" ry="5" transform="rotate(-25 14 17)" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/>' +
        '<ellipse cx="30" cy="17" rx="8" ry="5" transform="rotate(25 30 17)" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/>' +
        '<ellipse cx="22" cy="24" rx="7" ry="10" fill="#facc15" stroke="#a16207" stroke-width="2"/>' +
        '<circle cx="22" cy="14" r="5" fill="#451a03"/>' +
        '<circle cx="20" cy="13" r="1.4" fill="#fff"/><circle cx="24" cy="13" r="1.4" fill="#fff"/>' +
      '</svg>'
    );
  }

  function svgCreature(val, color, accent, widthPx) {
    const w = Math.max(96, Math.min(260, widthPx || 160));
    return (
      '<div class="inline-flex flex-col items-center justify-center rounded-3xl border-4 shadow-md px-3 py-2 transition-all" style="min-width:' + w + 'px;background:' + color + ';border-color:' + accent + '">' +
        '<svg width="64" height="44" viewBox="0 0 64 44" aria-hidden="true">' +
          '<circle cx="20" cy="20" r="9" fill="#fff" stroke="' + accent + '" stroke-width="2.5"/>' +
          '<circle cx="44" cy="20" r="9" fill="#fff" stroke="' + accent + '" stroke-width="2.5"/>' +
          '<circle cx="22" cy="20" r="4" fill="#1e293b"/>' +
          '<circle cx="46" cy="20" r="4" fill="#1e293b"/>' +
          '<path d="M22 33 Q32 41 42 33" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>' +
        '<div class="font-display font-bold text-3xl text-slate-900">' + val + '</div>' +
      '</div>'
    );
  }

  // Helper: attach pointer-drag ghost from source selector to dropzone selector + tap fallback
  function wireDragToZone(container, srcSel, zoneSel, onDrop, onTapSelect) {
    container.querySelectorAll(srcSel).forEach((el) => {
      el.addEventListener("pointerdown", (ev) => {
        if (ev.button && ev.button !== 0) return;
        const startX = ev.clientX, startY = ev.clientY;
        let dragging = false, ghost = null;
        try { el.setPointerCapture(ev.pointerId); } catch (e) {}

        function onMove(m) {
          if (!dragging && Math.hypot(m.clientX - startX, m.clientY - startY) > 10) {
            dragging = true;
            ghost = el.cloneNode(true);
            ghost.style.position = "fixed";
            ghost.style.pointerEvents = "none";
            ghost.style.zIndex = "9999";
            ghost.style.opacity = "0.92";
            ghost.style.transform = "scale(1.08)";
            ghost.style.width = el.offsetWidth + "px";
            document.body.appendChild(ghost);
          }
          if (dragging && ghost) {
            ghost.style.left = (m.clientX - el.offsetWidth / 2) + "px";
            ghost.style.top = (m.clientY - el.offsetHeight / 2) + "px";
          }
        }
        function onUp(u) {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerup", onUp);
          el.removeEventListener("pointercancel", onUp);
          if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
          if (dragging) {
            const target = document.elementFromPoint(u.clientX, u.clientY);
            const zone = target && target.closest(zoneSel);
            if (zone) onDrop(el, zone);
          } else {
            onTapSelect(el);
          }
        }
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
        el.addEventListener("pointercancel", onUp);
      });
    });
  }

  // =========================================================================
  // L1: BLOCK BANK 3D (Drag 3D Flats/Rods/Cubes to Vault + Auto-Bundle + Unbundle)
  // =========================================================================
  function mountBlockBank3D(container, q, api) {
    let h = q.startH || 0;
    let t = q.startT || 0;
    let u = q.startU || 0;
    let selectedPile = null; // "H" | "T" | "U"
    let lastBundle = "";
    let demoShown = false;
    let vaultOpen = false;

    function total() { return h * 100 + t * 10 + u; }

    function addBlock(kind) {
      if (kind === "H") {
        if (h >= 9) { api.softWrong("Vault can hold up to 9 hundreds!"); return; }
        h++;
        api.playSfx("snap");
      } else if (kind === "T") {
        t++;
        if (t >= 10 && !q.allowExtraTens) {
          t -= 10; h += 1; lastBundle = "H";
          api.playSfx("bundle");
          api.speak("Ten tens bundled into one hundred!");
        } else {
          api.playSfx("snap");
        }
      } else if (kind === "U") {
        u++;
        if (u >= 10) {
          u -= 10; t += 1; lastBundle = "T";
          api.playSfx("bundle");
          api.speak("Ten ones bundled into one ten!");
          if (t >= 10 && !q.allowExtraTens) {
            t -= 10; h += 1; lastBundle = "H";
          }
        } else {
          api.playSfx("pop");
        }
      }
      draw();
    }

    function draw() {
      const val = total();
      const eq = (h * 100) + " + " + (t * 10) + " + " + u + " = " + val;
      const condBanner = q.constraintText
        ? '<div class="rounded-2xl bg-amber-100 border-3 border-amber-400 px-4 py-2 text-center font-display font-bold text-xl text-amber-950">⭐ ' + H.escapeHtml(q.constraintText) + '</div>'
        : '';

      container.innerHTML =
        '<div class="space-y-4">' +
          condBanner +
          // Live Equation + Target
          '<div class="rounded-3xl bg-gradient-to-r from-sky-900 to-indigo-900 text-white px-5 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">' +
            '<div class="flex items-center gap-3">' +
              Art.icon("chest", 42) +
              '<div>' +
                '<div class="text-lg font-bold text-sky-200">' + (vaultOpen ? 'Vault Unlocked!' : 'Goal Vault') + '</div>' +
                '<div class="font-display font-bold text-3xl text-amber-300">' + q.target + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="font-display font-bold text-3xl text-white bg-white/10 px-4 py-2 rounded-2xl">' + eq + '</div>' +
          '</div>' +

          // Block Pile (Drag OR Tap to add to Vault)
          '<div class="grid grid-cols-3 gap-3">' +
            [
              { k: "H", label: "100 Flat", svg: svgFlat100(52), bg: "bg-amber-50 border-amber-400 text-amber-950" },
              { k: "T", label: "10 Rod",   svg: svgRod10(48),   bg: "bg-sky-50 border-sky-400 text-sky-950" },
              { k: "U", label: "1 Cube",   svg: svgCube1(40),   bg: "bg-emerald-50 border-emerald-400 text-emerald-950" }
            ].map((p) => {
              const sel = selectedPile === p.k;
              return (
                '<button type="button" class="bb-pile min-h-[96px] rounded-3xl border-3 p-3 flex flex-col items-center justify-center gap-1 shadow-sm transition-transform ' + p.bg + (sel ? ' ring-4 ring-purple-400 scale-105' : ' tap-glow') + '" style="touch-action:none" data-kind="' + p.k + '">' +
                  p.svg +
                  '<span class="font-display font-bold text-xl">+' + p.label + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>' +

          // Vault Drop Zone (3 Chambers)
          '<div class="bb-vault rounded-3xl border-4 p-4 transition-all ' + (vaultOpen ? 'bg-emerald-50 border-emerald-500 cpa-sparkle' : selectedPile ? 'bg-amber-50/70 border-amber-500 border-dashed tap-glow' : 'bg-white border-sky-300') + '">' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
              // Hundreds chamber
              '<div class="rounded-2xl bg-amber-50/70 border-2 border-amber-300 p-3 min-h-[120px] flex flex-col items-center">' +
                '<div class="font-display font-bold text-xl text-amber-950 mb-2">Hundreds (' + h + ')</div>' +
                '<div class="flex flex-wrap justify-center gap-1.5">' +
                  (h === 0 ? '<span class="text-xl text-amber-700/60 font-bold">0</span>' :
                    Array.from({ length: h }).map((_, i) =>
                      '<button type="button" class="bb-unbundle-h min-w-[72px] min-h-[72px] rounded-2xl bg-white border-2 border-amber-400 flex items-center justify-center shadow-sm hover:scale-105 ' + (lastBundle === "H" && i === h - 1 ? 'cpa-sparkle' : '') + '" title="Unpack 100 into 10 tens">' + svgFlat100(46) + '</button>'
                    ).join("")) +
                '</div>' +
              '</div>' +
              // Tens chamber
              '<div class="rounded-2xl bg-sky-50/70 border-2 border-sky-300 p-3 min-h-[120px] flex flex-col items-center">' +
                '<div class="font-display font-bold text-xl text-sky-950 mb-2">Tens (' + t + ')</div>' +
                '<div class="flex flex-wrap justify-center gap-1.5">' +
                  (t === 0 ? '<span class="text-xl text-sky-700/60 font-bold">0</span>' :
                    Array.from({ length: Math.min(t, 16) }).map((_, i) =>
                      '<button type="button" class="bb-unbundle-t min-w-[72px] min-h-[72px] rounded-2xl bg-white border-2 border-sky-400 flex items-center justify-center shadow-sm hover:scale-105 ' + (lastBundle === "T" && i === t - 1 ? 'cpa-sparkle' : '') + '" title="Unpack 10 into 10 ones">' + svgRod10(46) + '</button>'
                    ).join("")) +
                '</div>' +
              '</div>' +
              // Ones chamber
              '<div class="rounded-2xl bg-emerald-50/70 border-2 border-emerald-300 p-3 min-h-[120px] flex flex-col items-center">' +
                '<div class="font-display font-bold text-xl text-emerald-950 mb-2">Ones (' + u + ')</div>' +
                '<div class="flex flex-wrap justify-center gap-1.5">' +
                  (u === 0 ? '<span class="text-xl text-emerald-700/60 font-bold">0</span>' :
                    Array.from({ length: Math.min(u, 15) }).map(() =>
                      '<button type="button" class="bb-rem-u min-w-[72px] min-h-[72px] rounded-2xl bg-white border-2 border-emerald-400 flex items-center justify-center shadow-sm hover:scale-105" title="Remove 1">' + svgCube1(36) + '</button>'
                    ).join("")) +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          // Action Row
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="bb-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Clear Vault</button>' +
            '<button type="button" id="bb-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl">Unlock Vault ✓</button>' +
          '</div>' +
        '</div>';

      lastBundle = "";

      // Wire drag-to-vault AND tap-to-add
      wireDragToZone(
        container,
        ".bb-pile",
        ".bb-vault",
        (el) => { selectedPile = null; addBlock(el.dataset.kind); },
        (el) => { selectedPile = null; addBlock(el.dataset.kind); }
      );

      // Tap vault if a pile is selected
      container.querySelector(".bb-vault").addEventListener("click", (ev) => {
        if (ev.target.closest("button")) return;
        if (selectedPile) { const k = selectedPile; selectedPile = null; addBlock(k); }
      });

      // Unbundle H -> 10T, or remove H if in fix mode
      container.querySelectorAll(".bb-unbundle-h").forEach((b) => b.addEventListener("click", () => {
        if (q.removeOnTap) { h--; api.playSfx("pop"); }
        else if (q.allowExtraTens || t <= 5) { h--; t += 10; api.playSfx("unbundle"); api.speak("One hundred unpacked into ten tens!"); }
        else { h--; api.playSfx("pop"); }
        draw();
      }));
      container.querySelectorAll(".bb-unbundle-t").forEach((b) => b.addEventListener("click", () => {
        if (q.removeOnTap) { t--; api.playSfx("pop"); }
        else if (u === 0 && !q.allowExtraTens) { t--; u += 10; api.playSfx("unbundle"); api.speak("One ten unpacked into ten ones!"); }
        else { t--; api.playSfx("pop"); }
        draw();
      }));
      container.querySelectorAll(".bb-rem-u").forEach((b) => b.addEventListener("click", () => {
        u--; api.playSfx("pop"); draw();
      }));

      container.querySelector("#bb-clear").addEventListener("click", () => {
        h = q.startH || 0; t = q.startT || 0; u = q.startU || 0;
        api.playSfx("hop"); draw();
      });

      container.querySelector("#bb-check").addEventListener("click", () => {
        const cur = total();
        if (cur !== q.target) {
          api.softWrong("Your vault has " + cur + ". Goal is " + q.target + "!");
          return;
        }
        if (q.requireExactH !== undefined && h !== q.requireExactH) {
          api.softWrong("Great total " + cur + "! Now tap a 100 flat to unpack it so you use " + q.requireExactH + " hundred!");
          return;
        }
        vaultOpen = true;
        draw();
        api.pass(q.successMsg || ("Vault unlocked! " + h + " hundreds, " + t + " tens, " + u + " ones make " + q.target + "!"));
      });

      if (!demoShown) {
        demoShown = true;
        const firstPile = container.querySelector(".bb-pile");
        const vaultEl = container.querySelector(".bb-vault");
        if (firstPile && vaultEl) setTimeout(() => api.showHandDemo(firstPile, vaultEl, { demoKey: "w2_l1_bank" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L2: DIGIT CARD FORGE (Castle Towers + Drag Cards + Live Base-10 Mirror)
  // =========================================================================
  function mountDigitCardForge20X(container, q, api) {
    const cards = q.cards.map((d, idx) => ({ id: idx, digit: d }));
    const slots = [null, null, null]; // [H, T, O]
    if (q.prefill) {
      q.prefill.forEach((digit, sIdx) => {
        const found = cards.find((c) => c.digit === digit && !slots.includes(c.id));
        if (found) slots[sIdx] = found.id;
      });
    }
    let selectedCardId = null;
    let demoShown = false;
    let forged = false;

    function getNumber() {
      if (slots.some((s) => s === null)) return null;
      return cards[slots[0]].digit * 100 + cards[slots[1]].digit * 10 + cards[slots[2]].digit;
    }

    function placeCard(cardId, slotIdx) {
      // Remove card if already in another slot
      const prev = slots.indexOf(cardId);
      if (prev >= 0) slots[prev] = null;
      slots[slotIdx] = cardId;
      selectedCardId = null;
      api.playSfx("snap");
      draw();
    }

    function draw() {
      const used = new Set(slots.filter((s) => s !== null));
      const hVal = slots[0] !== null ? cards[slots[0]].digit : 0;
      const tVal = slots[1] !== null ? cards[slots[1]].digit : 0;
      const oVal = slots[2] !== null ? cards[slots[2]].digit : 0;
      const curNum = getNumber();
      const towerLabels = [
        { name: "Hundreds", icon: svgFlat100(24), color: "from-amber-400 to-amber-500", border: "border-amber-500", bg: "bg-amber-50" },
        { name: "Tens", icon: svgRod10(24), color: "from-sky-400 to-blue-500", border: "border-sky-500", bg: "bg-sky-50" },
        { name: "Ones", icon: svgCube1(20), color: "from-emerald-400 to-teal-500", border: "border-emerald-500", bg: "bg-emerald-50" }
      ];

      container.innerHTML =
        '<div class="space-y-4">' +
          // Castle Place-Value Towers
          '<div class="grid grid-cols-3 gap-3 max-w-2xl mx-auto">' +
            slots.map((cid, i) => {
              const tl = towerLabels[i];
              const card = cid !== null ? cards[cid] : null;
              return (
                '<div class="flex flex-col items-center">' +
                  '<div class="w-full py-1.5 rounded-t-2xl bg-gradient-to-r ' + tl.color + ' flex items-center justify-center gap-1.5 text-white font-display font-bold text-lg shadow-sm">' + tl.icon + tl.name + '</div>' +
                  '<button type="button" class="dcf-slot w-full min-h-[104px] rounded-b-3xl border-4 flex flex-col items-center justify-center transition-all ' +
                    (card ? tl.bg + ' ' + tl.border + ' shadow-md' : selectedCardId !== null ? 'bg-amber-50 border-amber-500 border-dashed tap-glow' : 'bg-white border-purple-300 border-dashed') +
                    (forged ? ' cpa-sparkle' : '') + '" data-slot="' + i + '">' +
                    '<span class="font-display font-bold text-5xl ' + (card ? 'text-purple-950' : 'text-purple-300') + '">' + (card ? card.digit : '?') + '</span>' +
                  '</button>' +
                '</div>'
              );
            }).join("") +
          '</div>' +

          // Live Base-10 CPA Block Mirror
          '<div class="rounded-3xl bg-white border-3 border-sky-200 p-3 flex flex-wrap items-center justify-center gap-3 min-h-[88px] shadow-sm">' +
            (hVal + tVal + oVal === 0
              ? '<span class="font-display font-bold text-xl text-sky-800/70">Place digit cards to forge blocks!</span>'
              : '<div class="flex flex-wrap items-center justify-center gap-2">' +
                  Array.from({ length: hVal }).map(() => svgFlat100(40)).join("") +
                  Array.from({ length: tVal }).map(() => svgRod10(38)).join("") +
                  Array.from({ length: oVal }).map(() => svgCube1(28)).join("") +
                '</div>' +
                '<div class="font-display font-bold text-2xl text-indigo-950 bg-indigo-50 px-3 py-1 rounded-xl">' +
                  (hVal * 100) + ' + ' + (tVal * 10) + ' + ' + oVal + (curNum !== null ? ' = ' + curNum : '') +
                '</div>') +
          '</div>' +

          // Draggable Digit Cards Tray
          '<div class="flex flex-wrap items-center justify-center gap-4 p-4 rounded-3xl bg-sky-50 border-2 border-sky-200">' +
            cards.map((c) => {
              const isUsed = used.has(c.id);
              const isSel = selectedCardId === c.id;
              return (
                '<button type="button" class="dcf-card min-w-[88px] min-h-[88px] rounded-3xl border-4 font-display font-bold text-5xl shadow-md transition-transform ' +
                  (isUsed ? 'opacity-25 pointer-events-none bg-slate-100 border-slate-300 text-slate-400' :
                    isSel ? 'bg-amber-200 border-amber-500 text-amber-950 scale-110 ring-4 ring-amber-300' :
                    'bg-white border-sky-500 text-sky-950 hover:scale-105 tap-glow') +
                  '" style="touch-action:none" data-card="' + c.id + '">' + c.digit + '</button>'
              );
            }).join("") +
          '</div>' +

          // Buttons
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="dcf-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Reset</button>' +
            '<button type="button" id="dcf-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-2xl">Forge Number ✓</button>' +
          '</div>' +
        '</div>';

      wireDragToZone(
        container,
        ".dcf-card",
        ".dcf-slot",
        (el, zone) => placeCard(Number(el.dataset.card), Number(zone.dataset.slot)),
        (el) => {
          const cid = Number(el.dataset.card);
          selectedCardId = selectedCardId === cid ? null : cid;
          api.playSfx("pop");
          draw();
        }
      );

      container.querySelectorAll(".dcf-slot").forEach((s) => s.addEventListener("click", () => {
        const sIdx = Number(s.dataset.slot);
        if (selectedCardId !== null) {
          placeCard(selectedCardId, sIdx);
        } else if (slots[sIdx] !== null) {
          slots[sIdx] = null;
          api.playSfx("hop");
          draw();
        }
      }));

      container.querySelector("#dcf-reset").addEventListener("click", () => {
        slots[0] = slots[1] = slots[2] = null; selectedCardId = null; api.playSfx("hop"); draw();
      });

      container.querySelector("#dcf-check").addEventListener("click", () => {
        const num = getNumber();
        if (num === null) { api.softWrong("Place all 3 digit cards in the castle towers!"); return; }
        if (cards[slots[0]].digit === 0) { api.softWrong("A 3-digit number cannot start with 0 in Hundreds!"); return; }
        const ok = typeof q.validate === "function" ? q.validate(num) : (num === q.target);
        if (ok) {
          forged = true;
          draw();
          api.pass(q.successMsg ? q.successMsg(num) : ("Forged " + num + "! Smart place value!"));
        } else {
          api.softWrong(q.wrongMsg ? q.wrongMsg(num) : ("You forged " + num + ". Try swapping the Hundreds digit!"));
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstCard = container.querySelector(".dcf-card:not(.pointer-events-none)");
        const firstSlot = container.querySelector(".dcf-slot");
        if (firstCard && firstSlot) setTimeout(() => api.showHandDemo(firstCard, firstSlot, { demoKey: "w2_l2_forge" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L3: SECRET NUMBER OWL (Street of 10 Cottages + 3 Clues Elimination)
  // =========================================================================
  function mountSecretStreetOwl(container, q, api) {
    const nums = q.houseNums; // e.g. [860..869]
    const lit = {};
    nums.forEach((n) => { lit[n] = true; });
    let solved = false;
    let demoShown = false;

    function draw() {
      const litNums = nums.filter((n) => lit[n]);
      container.innerHTML =
        '<div class="space-y-4">' +
          // Pip + 3 Clues Panel
          '<div class="rounded-3xl bg-gradient-to-r from-indigo-50 to-sky-50 border-3 border-indigo-300 p-4 space-y-2">' +
            '<div class="flex items-center gap-3 mb-1">' +
              Art.icon("owl", 54) +
              '<div class="font-display font-bold text-2xl text-indigo-950">Pip\'s 3 Clues — Tap houses that do NOT fit!</div>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">' +
              q.clues.map((cl, i) => {
                const satisfied = litNums.every((n) => cl.test(n));
                return (
                  '<button type="button" class="sno-clue min-h-[72px] rounded-2xl border-3 px-3 py-2 text-left flex items-center gap-2 transition-all ' +
                    (satisfied ? 'bg-emerald-50 border-emerald-500 text-emerald-950' : 'bg-white border-indigo-300 text-indigo-950') +
                    '" data-ci="' + i + '">' +
                    '<span class="text-2xl shrink-0">' + (satisfied ? '✅' : '🔊') + '</span>' +
                    '<span class="font-display font-bold text-xl leading-tight">' + H.escapeHtml(cl.text) + '</span>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</div>' +

          // Street of 10 Illustrated Cottages
          '<div class="rounded-3xl bg-gradient-to-b from-sky-100 via-emerald-50 to-emerald-100 border-3 border-emerald-300 p-4">' +
            '<div class="grid grid-cols-2 sm:grid-cols-5 gap-3">' +
              nums.map((n) => {
                const isLit = !!lit[n];
                return (
                  '<button type="button" class="sno-house min-h-[112px] rounded-2xl border-3 p-2 flex flex-col items-center justify-center transition-all ' +
                    (isLit ? 'bg-white/90 border-amber-400 shadow-md hover:scale-105' : 'bg-slate-200/70 border-slate-400 opacity-55') +
                    (solved && n === q.secret ? ' cpa-sparkle ring-4 ring-emerald-400' : '') +
                    '" data-n="' + n + '">' +
                    svgCottage(n, isLit, solved && n === q.secret) +
                    '<span class="font-display font-bold text-3xl mt-1 ' + (isLit ? 'text-purple-950' : 'text-slate-500 line-through') + '">' + n + '</span>' +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</div>' +

          // Check Row
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<button type="button" id="sno-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">💡 Light All</button>' +
            '<button type="button" id="sno-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-2xl">Open Secret House (' + litNums.length + ' lit) ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".sno-clue").forEach((b) => b.addEventListener("click", () => {
        const cl = q.clues[Number(b.dataset.ci)];
        api.speakAlways(cl.spoken || cl.text);
      }));

      container.querySelectorAll(".sno-house").forEach((b) => b.addEventListener("click", () => {
        const n = Number(b.dataset.n);
        lit[n] = !lit[n];
        api.playSfx(lit[n] ? "sparkle" : "pop");
        draw();
      }));

      container.querySelector("#sno-reset").addEventListener("click", () => {
        nums.forEach((n) => { lit[n] = true; });
        api.playSfx("hop");
        draw();
      });

      container.querySelector("#sno-check").addEventListener("click", () => {
        const remaining = nums.filter((n) => lit[n]);
        if (remaining.length === 1 && remaining[0] === q.secret) {
          solved = true;
          draw();
          api.pass("Hoot! " + q.secret + " matches all 3 clues!");
        } else if (!lit[q.secret]) {
          lit[q.secret] = true;
          draw();
          api.softWrong("Oops! You turned off " + q.secret + ", which matches all 3 clues! I lit it back up.");
        } else if (remaining.length > 1) {
          api.softWrong(remaining.length + " houses are still lit! Turn off the ones that break a clue.");
        } else {
          api.softWrong("Check each clue again and keep only the secret house lit!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstWrong = nums.find((n) => n !== q.secret);
        const hEl = container.querySelector('.sno-house[data-n="' + firstWrong + '"]');
        if (hEl) setTimeout(() => api.showHandDemo(hEl, hEl, { demoKey: "w2_l3_street" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L4: ANIMAL NUMBER TRAIN (Drag Multi-Rep Cars into Order on Track)
  // =========================================================================
  function mountAnimalNumberTrain(container, q, api) {
    const cars = q.cars.map((c, idx) => Object.assign({ id: idx }, c));
    const slots = cars.map(() => null);
    let selectedCarId = null;
    let trainGo = false;
    let demoShown = false;

    function renderCarContent(c) {
      const animal = Art.icon(c.animal, 44);
      if (c.rep === "blocks") {
        const h = Math.floor(c.val / 100), t = Math.floor((c.val % 100) / 10), u = c.val % 10;
        return (
          '<div class="flex flex-col items-center gap-1">' +
            animal +
            '<div class="flex flex-wrap justify-center gap-0.5">' +
              Array.from({ length: h }).map(() => svgFlat100(26)).join("") +
              Array.from({ length: t }).map(() => svgRod10(26)).join("") +
              Array.from({ length: u }).map(() => svgCube1(18)).join("") +
            '</div>' +
          '</div>'
        );
      }
      if (c.rep === "expanded") {
        const h = Math.floor(c.val / 100) * 100, t = Math.floor((c.val % 100) / 10) * 10, u = c.val % 10;
        const parts = [h, t, u].filter((x) => x > 0).join(" + ");
        return '<div class="flex flex-col items-center gap-1">' + animal + '<span class="font-display font-bold text-2xl text-indigo-950">' + parts + '</span></div>';
      }
      if (c.rep === "words") {
        const h = Math.floor(c.val / 100), t = Math.floor((c.val % 100) / 10), u = c.val % 10;
        return '<div class="flex flex-col items-center gap-1">' + animal + '<span class="font-display font-bold text-xl text-purple-950">' + h + 'H ' + t + 'T ' + u + 'O</span></div>';
      }
      return '<div class="flex flex-col items-center gap-1">' + animal + '<span class="font-display font-bold text-4xl text-sky-950">' + c.val + '</span></div>';
    }

    function placeCar(carId, slotIdx) {
      const prev = slots.indexOf(carId);
      if (prev >= 0) slots[prev] = null;
      slots[slotIdx] = carId;
      selectedCarId = null;
      api.playSfx("snap");
      draw();
    }

    function draw() {
      const used = new Set(slots.filter((s) => s !== null));
      const dirText = q.order === "desc" ? "BIGGEST → SMALLEST" : "SMALLEST → BIGGEST";

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-2xl bg-sky-100 border-3 border-sky-400 px-4 py-2 text-center font-display font-bold text-2xl text-sky-950">🚂 Order: ' + dirText + '</div>' +

          // Train Track with Locomotive + Slots
          '<div class="rounded-3xl bg-gradient-to-b from-sky-50 to-amber-50 border-3 border-amber-300 p-4 overflow-x-auto">' +
            '<div class="flex flex-wrap items-center justify-center gap-3 ' + (trainGo ? 'cpa-sparkle' : '') + '">' +
              '<div class="min-w-[84px] min-h-[112px] rounded-3xl bg-gradient-to-b from-rose-500 to-rose-700 text-white p-3 flex flex-col items-center justify-center shadow-md">' +
                '<span class="text-4xl">🚂</span>' +
                '<span class="font-display font-bold text-lg">' + (q.order === "desc" ? 'Max' : 'Min') + '</span>' +
              '</div>' +
              slots.map((cid, i) => {
                const car = cid !== null ? cars[cid] : null;
                return (
                  '<button type="button" class="ant-slot min-w-[148px] min-h-[124px] rounded-3xl border-4 p-2 flex flex-col items-center justify-center transition-all ' +
                    (car ? 'bg-white border-emerald-500 shadow-md' : selectedCarId !== null ? 'bg-amber-50 border-amber-500 border-dashed tap-glow' : 'bg-white/70 border-sky-400 border-dashed') +
                    '" data-slot="' + i + '">' +
                    '<span class="font-display font-bold text-lg text-slate-600 mb-1">Car #' + (i + 1) + '</span>' +
                    (car ? renderCarContent(car) : '<span class="font-display font-bold text-4xl text-sky-300">?</span>') +
                  '</button>'
                );
              }).join("") +
            '</div>' +
          '</div>' +

          // Unplaced Animal Cars
          '<div class="flex flex-wrap items-center justify-center gap-3 p-3 rounded-3xl bg-purple-50 border-2 border-purple-200">' +
            cars.map((c) => {
              const isUsed = used.has(c.id);
              const isSel = selectedCarId === c.id;
              return (
                '<button type="button" class="ant-car min-w-[148px] min-h-[116px] rounded-3xl border-4 p-2 flex flex-col items-center justify-center shadow-sm transition-transform ' +
                  (isUsed ? 'opacity-25 pointer-events-none bg-slate-100 border-slate-200' :
                    isSel ? 'bg-amber-200 border-amber-500 scale-105 ring-4 ring-amber-300' :
                    'bg-white border-purple-400 hover:scale-105 tap-glow') +
                  '" style="touch-action:none" data-car="' + c.id + '">' +
                  renderCarContent(c) +
                '</button>'
              );
            }).join("") +
          '</div>' +

          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="ant-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Reset</button>' +
            '<button type="button" id="ant-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl">Choo-Choo! Check ✓</button>' +
          '</div>' +
        '</div>';

      wireDragToZone(
        container,
        ".ant-car",
        ".ant-slot",
        (el, zone) => placeCar(Number(el.dataset.car), Number(zone.dataset.slot)),
        (el) => {
          const cid = Number(el.dataset.car);
          selectedCarId = selectedCarId === cid ? null : cid;
          api.playSfx("pop");
          draw();
        }
      );

      container.querySelectorAll(".ant-slot").forEach((s) => s.addEventListener("click", () => {
        const sIdx = Number(s.dataset.slot);
        if (selectedCarId !== null) placeCar(selectedCarId, sIdx);
        else if (slots[sIdx] !== null) { slots[sIdx] = null; api.playSfx("hop"); draw(); }
      }));

      container.querySelector("#ant-reset").addEventListener("click", () => {
        for (let i = 0; i < slots.length; i++) slots[i] = null;
        selectedCarId = null; api.playSfx("hop"); draw();
      });

      container.querySelector("#ant-check").addEventListener("click", () => {
        if (slots.some((s) => s === null)) { api.softWrong("Put every animal car onto the train track!"); return; }
        const placedVals = slots.map((id) => cars[id].val);
        const expected = placedVals.slice().sort((a, b) => q.order === "desc" ? b - a : a - b);
        const ok = placedVals.every((v, i) => v === expected[i]);
        if (ok) {
          trainGo = true;
          draw();
          api.pass("Choo-choo! Perfect order: " + placedVals.join(q.order === "desc" ? " > " : " < ") + "!");
        } else {
          api.softWrong("Compare the Hundreds first, then Tens! Check your car order.");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstCar = container.querySelector(".ant-car");
        const firstSlot = container.querySelector(".ant-slot");
        if (firstCar && firstSlot) setTimeout(() => api.showHandDemo(firstCar, firstSlot, { demoKey: "w2_l4_train" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L5: NUMBER CREATURES (DragonBox Nooms — Slice 2 Ways OR Merge Creatures!)
  // =========================================================================
  function mountNumberCreatures(container, q, api) {
    if (q.mode === "merge") {
      // Merge 2 creatures to form q.target
      let chosen = [];
      let demoShown = false;

      function drawMerge() {
        const sum = chosen.reduce((s, i) => s + q.pool[i], 0);
        container.innerHTML =
          '<div class="space-y-4 text-center">' +
            '<div class="rounded-3xl bg-gradient-to-r from-fuchsia-50 to-purple-50 border-3 border-fuchsia-300 p-4 flex flex-col items-center gap-2">' +
              '<div class="font-display font-bold text-2xl text-purple-950">Merge 2 creatures to make:</div>' +
              svgCreature(q.target, "#fde68a", "#d97706", 180) +
              '<div class="font-display font-bold text-2xl text-fuchsia-800 mt-1">' +
                (chosen.length === 0 ? 'Tap 2 creatures below!' : chosen.map((i) => q.pool[i]).join(" + ") + " = " + sum) +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap justify-center gap-4">' +
              q.pool.map((v, i) => {
                const on = chosen.includes(i);
                return (
                  '<button type="button" class="nc-pick min-h-[96px] rounded-3xl p-1 transition-transform ' + (on ? 'ring-4 ring-emerald-500 scale-105' : 'hover:scale-105 tap-glow') + '" data-i="' + i + '">' +
                    svgCreature(v, on ? "#d1fae5" : "#e0f2fe", on ? "#059669" : "#0284c7", 130) +
                  '</button>'
                );
              }).join("") +
            '</div>' +
            '<div class="flex justify-center gap-3">' +
              '<button type="button" id="nc-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl">↺ Clear</button>' +
              '<button type="button" id="nc-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white text-2xl">Merge Creatures ✓</button>' +
            '</div>' +
          '</div>';

        container.querySelectorAll(".nc-pick").forEach((b) => b.addEventListener("click", () => {
          const i = Number(b.dataset.i);
          if (chosen.includes(i)) chosen = chosen.filter((x) => x !== i);
          else if (chosen.length < 2) chosen.push(i);
          else chosen = [chosen[1], i];
          api.playSfx("pop");
          drawMerge();
        }));
        container.querySelector("#nc-clear").addEventListener("click", () => { chosen = []; api.playSfx("hop"); drawMerge(); });
        container.querySelector("#nc-check").addEventListener("click", () => {
          if (chosen.length !== 2) { api.softWrong("Pick 2 creatures to merge together!"); return; }
          const a = q.pool[chosen[0]], b = q.pool[chosen[1]];
          if (a + b === q.target) api.pass("Merged! " + a + " + " + b + " = " + q.target + "!");
          else api.softWrong(a + " + " + b + " = " + (a + b) + ". Try another pair to make " + q.target + "!");
        });

        if (!demoShown) {
          demoShown = true;
          const p0 = container.querySelector(".nc-pick");
          if (p0) setTimeout(() => api.showHandDemo(p0, p0, { demoKey: "w2_l5_merge" }), 450);
        }
      }
      drawMerge();
      return;
    }

    // Slice mode: drag slider to cut creature into 2 parts (find 2 different ways if q.waysNeeded === 2)
    const step = q.step || 10;
    let leftPart = Math.floor(q.whole / 2 / step) * step;
    const savedWays = [];
    const waysNeeded = q.waysNeeded || 2;
    let demoShown = false;

    function drawSlice() {
      const rightPart = q.whole - leftPart;
      const pct = Math.round((leftPart / q.whole) * 100);
      container.innerHTML =
        '<div class="space-y-4">' +
          // Saved Ways Badges
          '<div class="flex flex-wrap items-center justify-center gap-2">' +
            '<span class="font-display font-bold text-xl text-purple-950">Ways Found (' + savedWays.length + '/' + waysNeeded + '):</span>' +
            (savedWays.length === 0
              ? '<span class="px-3 py-1 rounded-xl bg-purple-100 text-purple-800 font-bold text-lg">Slice the creature below!</span>'
              : savedWays.map((w) => '<span class="px-3 py-1 rounded-xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-display font-bold text-xl">✓ ' + w[0] + ' + ' + w[1] + '</span>').join("")) +
          '</div>' +

          // Split Creature Visual
          '<div class="rounded-3xl bg-white border-3 border-purple-300 p-4 space-y-4 shadow-sm">' +
            '<div class="flex flex-wrap items-center justify-center gap-4">' +
              svgCreature(leftPart, "#bae6fd", "#0284c7", 110 + pct) +
              '<span class="font-display font-bold text-4xl text-purple-700">+</span>' +
              svgCreature(rightPart, "#fbcfe8", "#db2777", 110 + (100 - pct)) +
              '<span class="font-display font-bold text-4xl text-purple-950">= ' + q.whole + '</span>' +
            '</div>' +
            // Proportional CPA Blocks below each half
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
              Art.renderCPAQuantity({ total: leftPart, item: "crystal", title: "Left Part", tone: "blue" }) +
              Art.renderCPAQuantity({ total: rightPart, item: "crystal-pink", title: "Right Part", tone: "pink" }) +
            '</div>' +
            // Big Tactile Slice Slider + Nudge Buttons
            '<div class="flex items-center gap-3 px-2">' +
              '<button type="button" id="nc-minus" class="min-w-[72px] min-h-[72px] rounded-2xl bg-sky-100 border-3 border-sky-400 font-display font-bold text-3xl text-sky-950">−' + step + '</button>' +
              '<input id="nc-slider" type="range" min="' + step + '" max="' + (q.whole - step) + '" step="' + step + '" value="' + leftPart + '" class="flex-1 h-10 accent-fuchsia-600 cursor-pointer" style="touch-action:none"/>' +
              '<button type="button" id="nc-plus" class="min-w-[72px] min-h-[72px] rounded-2xl bg-pink-100 border-3 border-pink-400 font-display font-bold text-3xl text-pink-950">+' + step + '</button>' +
            '</div>' +
          '</div>' +

          '<div class="flex justify-center">' +
            '<button type="button" id="nc-save" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white text-2xl">✂️ Slice Creature! ✓</button>' +
          '</div>' +
        '</div>';

      Art.wireCPAInteractions(container, api);

      container.querySelector("#nc-slider").addEventListener("input", (ev) => {
        leftPart = Number(ev.target.value);
        api.playSfx("cut");
        drawSlice();
      });
      container.querySelector("#nc-minus").addEventListener("click", () => {
        if (leftPart - step >= step) { leftPart -= step; api.playSfx("cut"); drawSlice(); }
      });
      container.querySelector("#nc-plus").addEventListener("click", () => {
        if (leftPart + step <= q.whole - step) { leftPart += step; api.playSfx("cut"); drawSlice(); }
      });
      container.querySelector("#nc-save").addEventListener("click", () => {
        const a = Math.min(leftPart, rightPart), b = Math.max(leftPart, rightPart);
        const dup = savedWays.some((w) => Math.min(w[0], w[1]) === a && Math.max(w[0], w[1]) === b);
        if (dup) {
          api.softWrong("You already found " + leftPart + " + " + rightPart + "! Slide to slice a DIFFERENT way!");
          return;
        }
        savedWays.push([leftPart, rightPart]);
        api.playSfx("sparkle");
        if (savedWays.length >= waysNeeded) {
          drawSlice();
          api.pass("Awesome! You split " + q.whole + " in " + waysNeeded + " creative ways!");
        } else {
          api.speak("Nice split! " + leftPart + " plus " + rightPart + "! Now slice it another way!");
          drawSlice();
        }
      });

      if (!demoShown) {
        demoShown = true;
        const sl = container.querySelector("#nc-slider");
        if (sl) setTimeout(() => api.showHandDemo(sl, sl, { demoKey: "w2_l5_slice" }), 450);
      }
    }
    drawSlice();
  }

  // =========================================================================
  // L6: EVEN & ODD SOCKS (Pair Loose Socks on Clothesline + Discover Ones Rule)
  // =========================================================================
  function mountEvenOddSocks(container, q, api) {
    const num = q.num;
    const h = Math.floor(num / 100);
    const t = Math.floor((num % 100) / 10);
    const ones = num % 10;
    const socks = Array.from({ length: ones }).map((_, i) => ({
      id: i,
      paired: false,
      color: ["#f472b6", "#38bdf8", "#a78bfa", "#fb923c", "#34d399"][Math.floor(i / 2) % 5],
      stripe: "#fef08a"
    }));
    let selectedSock = null;
    let pairsMade = 0;
    let stagePhase = "pair"; // "pair" -> ("rule" if q.askRuleDigit) -> done
    let demoShown = false;

    function remainingUnpaired() { return socks.filter((s) => !s.paired); }

    function tryPair(idA, idB) {
      if (idA === idB) { selectedSock = null; draw(); return; }
      const sA = socks[idA], sB = socks[idB];
      if (!sA || !sB || sA.paired || sB.paired) return;
      sA.paired = true;
      sB.paired = true;
      pairsMade++;
      selectedSock = null;
      api.playSfx("snap");
      api.speak("Nice pair!");
      draw();
    }

    function draw() {
      const rem = remainingUnpaired();
      const canDecide = rem.length <= 1;
      const isEven = (num % 2 === 0);

      if (stagePhase === "rule") {
        const digits = String(num).split("");
        container.innerHTML =
          '<div class="space-y-5 text-center">' +
            '<div class="font-display font-bold text-2xl text-purple-950">Smart Thinker! Which digit in ' + num + ' decided Even or Odd?</div>' +
            '<div class="flex justify-center gap-4">' +
              digits.map((d, idx) =>
                '<button type="button" class="eos-digit min-w-[96px] min-h-[104px] rounded-3xl border-4 bg-white border-purple-400 font-display font-bold text-5xl text-purple-950 shadow-md hover:scale-105 tap-glow" data-idx="' + idx + '">' +
                  d +
                  '<div class="text-lg font-bold text-purple-600">' + (idx === 0 ? 'H' : idx === 1 ? 'T' : 'O') + '</div>' +
                '</button>'
              ).join("") +
            '</div>' +
          '</div>';
        container.querySelectorAll(".eos-digit").forEach((b) => b.addEventListener("click", () => {
          const idx = Number(b.dataset.idx);
          if (idx === digits.length - 1) {
            api.pass("Brilliant! Only the Ones digit (" + digits[idx] + ") decides Even or Odd!");
          } else {
            api.softWrong("Hundreds and Tens are always made of pairs! Tap the ONES digit!");
          }
        }));
        return;
      }

      container.innerHTML =
        '<div class="space-y-4">' +
          // Folded Pairs Banner (Hundreds & Tens already in neat pairs)
          '<div class="rounded-3xl bg-sky-50 border-3 border-sky-300 p-3 flex flex-wrap items-center justify-between gap-3">' +
            '<div class="font-display font-bold text-3xl text-sky-950">' + num + ' Socks</div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              (h > 0 ? '<span class="px-3 py-1.5 rounded-2xl bg-amber-100 border-2 border-amber-400 font-display font-bold text-xl text-amber-950">📦 ' + (h * 100) + ' = ' + (h * 50) + ' pairs ✓</span>' : '') +
              (t > 0 ? '<span class="px-3 py-1.5 rounded-2xl bg-violet-100 border-2 border-violet-400 font-display font-bold text-xl text-violet-950">🎒 ' + (t * 10) + ' = ' + (t * 5) + ' pairs ✓</span>' : '') +
              '<span class="px-3 py-1.5 rounded-2xl bg-pink-100 border-2 border-pink-400 font-display font-bold text-xl text-pink-950">🧦 ' + ones + ' loose</span>' +
            '</div>' +
          '</div>' +

          // Clothesline with Loose Socks
          '<div class="rounded-3xl bg-gradient-to-b from-pink-50 to-amber-50 border-3 border-pink-300 p-4">' +
            '<div class="font-display font-bold text-xl text-pink-950 text-center mb-3">' +
              (rem.length > 1 ? 'Pair the loose socks! Drag or tap 2 socks together.' :
               rem.length === 1 ? '1 lonely sock left over!' : 'All socks are neatly paired!') +
            '</div>' +
            '<div class="flex flex-wrap items-center justify-center gap-3 min-h-[96px]">' +
              (rem.length === 0
                ? '<div class="font-display font-bold text-2xl text-emerald-700">✨ 0 Loose Socks Left!</div>'
                : rem.map((s) => {
                    const sel = selectedSock === s.id;
                    return (
                      '<button type="button" class="eos-sock min-w-[82px] min-h-[82px] rounded-2xl border-3 p-2 flex items-center justify-center shadow-sm transition-transform ' +
                        (sel ? 'bg-amber-200 border-amber-500 scale-110 ring-4 ring-amber-300' : 'bg-white border-pink-400 hover:scale-105 tap-glow') +
                        '" style="touch-action:none" data-sid="' + s.id + '">' +
                        svgSock(s.color, s.stripe, 58) +
                      '</button>'
                    );
                  }).join("")) +
            '</div>' +
            (pairsMade > 0
              ? '<div class="mt-3 pt-3 border-t-2 border-pink-200 flex flex-wrap items-center justify-center gap-2">' +
                  '<span class="font-display font-bold text-lg text-emerald-800">Paired:</span>' +
                  Array.from({ length: pairsMade }).map(() => '<span class="px-2 py-1 rounded-xl bg-emerald-100 border border-emerald-400 inline-flex items-center">' + svgSock("#34d399", "#fef08a", 30) + svgSock("#34d399", "#fef08a", 30) + '</span>').join("") +
                '</div>'
              : '') +
          '</div>' +

          // Decision Baskets (Unlocked once all possible pairs are made)
          '<div class="grid grid-cols-2 gap-4 max-w-xl mx-auto">' +
            '<button type="button" id="eos-even" class="btn-magic min-h-[84px] text-2xl ' + (canDecide ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white tap-glow' : 'bg-slate-200 text-slate-500') + '">EVEN (All Paired!)</button>' +
            '<button type="button" id="eos-odd" class="btn-magic min-h-[84px] text-2xl ' + (canDecide ? 'bg-gradient-to-r from-fuchsia-500 to-rose-600 text-white tap-glow' : 'bg-slate-200 text-slate-500') + '">ODD (1 Left Over!)</button>' +
          '</div>' +
        '</div>';

      wireDragToZone(
        container,
        ".eos-sock",
        ".eos-sock",
        (el, zone) => tryPair(Number(el.dataset.sid), Number(zone.dataset.sid)),
        (el) => {
          const sid = Number(el.dataset.sid);
          if (selectedSock === null) { selectedSock = sid; api.playSfx("pop"); draw(); }
          else tryPair(selectedSock, sid);
        }
      );

      container.querySelector("#eos-even").addEventListener("click", () => {
        if (!canDecide) { api.softWrong("Pair all the loose socks first!"); return; }
        if (isEven) {
          if (q.askRuleDigit) { stagePhase = "rule"; api.playSfx("sparkle"); api.speak("Yes, even! Now tap the digit that decided!"); draw(); }
          else api.pass(num + " is EVEN! Every single sock has a partner!");
        } else {
          api.softWrong("Look! There is 1 lonely sock left without a partner!");
        }
      });

      container.querySelector("#eos-odd").addEventListener("click", () => {
        if (!canDecide) { api.softWrong("Pair all the loose socks first!"); return; }
        if (!isEven) {
          if (q.askRuleDigit) { stagePhase = "rule"; api.playSfx("sparkle"); api.speak("Yes, odd! Now tap the digit that decided!"); draw(); }
          else api.pass(num + " is ODD! One lonely sock was left over!");
        } else {
          api.softWrong("Look! Every sock has a partner — zero left over!");
        }
      });

      if (!demoShown && rem.length >= 2) {
        demoShown = true;
        const els = container.querySelectorAll(".eos-sock");
        if (els.length >= 2) setTimeout(() => api.showHandDemo(els[0], els[1], { demoKey: "w2_l6_socks" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L7: FIREFLY FLASH (Mathwelt Blitz-Blick — Flash -> Reconstruct in Ten-Frames)
  // =========================================================================
  function mountFireflyFlash(container, q, api) {
    let phase = "flash"; // "flash" | "build" | "talk"
    const numFrames = q.frames || 3;
    const totalCells = numFrames * 10;
    const filled = Array(totalCells).fill(false);
    let flashTimer = null;
    let demoShown = false;

    function countFilled() { return filled.filter(Boolean).length; }

    function startFlash() {
      phase = "flash";
      draw();
      if (flashTimer) clearTimeout(flashTimer);
      flashTimer = setTimeout(() => {
        phase = "build";
        draw();
      }, 2800);
    }

    function renderFrame(frameIdx, activeIndices, interactive) {
      let cells = "";
      for (let c = 0; c < 10; c++) {
        const gIdx = frameIdx * 10 + c;
        const on = activeIndices ? activeIndices.has(gIdx) : filled[gIdx];
        if (interactive) {
          cells +=
            '<button type="button" class="ff-cell min-w-[72px] min-h-[72px] rounded-xl border-2 flex items-center justify-center transition-all ' +
              (on ? 'bg-indigo-900 border-amber-400 shadow-inner' : 'bg-slate-800/80 border-slate-600 hover:border-amber-300') +
              '" data-ci="' + gIdx + '">' + (on ? svgFirefly(36) : '') + '</button>';
        } else {
          cells +=
            '<div class="min-w-[72px] min-h-[72px] rounded-xl border-2 flex items-center justify-center ' +
              (on ? 'bg-indigo-900 border-amber-400 cpa-sparkle' : 'bg-slate-800/80 border-slate-700') +
              '">' + (on ? svgFirefly(38) : '') + '</div>';
        }
      }
      return (
        '<div class="rounded-2xl bg-slate-900/90 border-2 border-indigo-500 p-2 inline-grid grid-cols-5 gap-1.5">' +
          cells +
        '</div>'
      );
    }

    function draw() {
      const targetSet = new Set(q.patternIndices);

      if (phase === "flash") {
        container.innerHTML =
          '<div class="rounded-3xl bg-gradient-to-b from-indigo-950 via-slate-900 to-indigo-950 text-white p-5 space-y-4 text-center shadow-lg">' +
            '<div class="font-display font-bold text-3xl text-amber-300">✨ Watch the Fireflies! ✨</div>' +
            '<div class="flex flex-wrap justify-center gap-3">' +
              Array.from({ length: numFrames }).map((_, fi) => renderFrame(fi, targetSet, false)).join("") +
            '</div>' +
            '<button type="button" id="ff-ready" class="btn-magic min-h-[72px] px-8 bg-amber-400 text-slate-950 text-2xl">I Saw Them! Build Now →</button>' +
          '</div>';
        container.querySelector("#ff-ready").addEventListener("click", () => {
          if (flashTimer) clearTimeout(flashTimer);
          phase = "build";
          draw();
        });
        return;
      }

      if (phase === "talk") {
        container.innerHTML =
          '<div class="rounded-3xl bg-indigo-50 border-3 border-indigo-300 p-5 space-y-4 text-center">' +
            '<div class="font-display font-bold text-2xl text-indigo-950">You built ' + q.target + '! How did your brain see them?</div>' +
            '<div class="flex flex-wrap justify-center gap-4">' +
              q.talkOptions.map((opt, idx) =>
                '<button type="button" class="ff-talk btn-magic min-h-[80px] px-8 bg-white border-3 border-indigo-400 text-indigo-950 text-2xl" data-ti="' + idx + '">' + H.escapeHtml(opt) + '</button>'
              ).join("") +
            '</div>' +
          '</div>';
        container.querySelectorAll(".ff-talk").forEach((b) => b.addEventListener("click", () => {
          const chosen = q.talkOptions[Number(b.dataset.ti)];
          api.pass("Smart strategy: " + chosen + " = " + q.target + "!");
        }));
        return;
      }

      const cur = countFilled();
      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-indigo-950 to-slate-900 text-white p-4 space-y-3 text-center">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<span class="font-display font-bold text-2xl text-amber-300 inline-flex items-center gap-2">' + svgFirefly(36) + 'Build what you saw: ' + cur + ' fireflies</span>' +
              '<button type="button" id="ff-peek" class="min-h-[72px] px-5 rounded-2xl bg-amber-400 text-slate-950 font-display font-bold text-xl">🔦 Flash Again</button>' +
            '</div>' +
            '<div class="flex flex-wrap justify-center gap-3">' +
              Array.from({ length: numFrames }).map((_, fi) => renderFrame(fi, null, true)).join("") +
            '</div>' +
            // Quick +10 Frame / Clear controls
            '<div class="flex flex-wrap justify-center gap-3 pt-1">' +
              '<button type="button" id="ff-add10" class="min-h-[72px] px-6 rounded-2xl bg-indigo-700 border-2 border-amber-300 text-amber-200 font-display font-bold text-xl">+10 Full Frame</button>' +
              '<button type="button" id="ff-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-700 border-2 border-slate-500 text-white font-display font-bold text-xl">↺ Clear</button>' +
              '<button type="button" id="ff-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Check Fireflies ✓</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelector("#ff-peek").addEventListener("click", () => { api.playSfx("sparkle"); startFlash(); });
      container.querySelectorAll(".ff-cell").forEach((b) => b.addEventListener("click", () => {
        const idx = Number(b.dataset.ci);
        filled[idx] = !filled[idx];
        api.playSfx(filled[idx] ? "crystal" : "pop");
        draw();
      }));
      container.querySelector("#ff-add10").addEventListener("click", () => {
        for (let f = 0; f < numFrames; f++) {
          let emptyInFrame = false;
          for (let c = 0; c < 10; c++) if (!filled[f * 10 + c]) emptyInFrame = true;
          if (emptyInFrame) {
            for (let c = 0; c < 10; c++) filled[f * 10 + c] = true;
            api.playSfx("bundle");
            draw();
            return;
          }
        }
      });
      container.querySelector("#ff-clear").addEventListener("click", () => {
        filled.fill(false); api.playSfx("hop"); draw();
      });
      container.querySelector("#ff-check").addEventListener("click", () => {
        const c = countFilled();
        if (c === q.target) {
          if (q.talkOptions && q.talkOptions.length) {
            phase = "talk";
            api.playSfx("sparkle");
            api.speak("Awesome! How did you count them?");
            draw();
          } else {
            api.pass("Eagle eyes! You reconstructed all " + q.target + " fireflies!");
          }
        } else {
          api.softWrong("You placed " + c + " fireflies. Tap Flash Again to peek at the groups of 10!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const fBtn = container.querySelector("#ff-add10");
        if (fBtn) setTimeout(() => api.showHandDemo(fBtn, fBtn, { demoKey: "w2_l7_flash" }), 450);
      }
    }
    startFlash();
  }

  // =========================================================================
  // L8: BOSS — PIP THE OWL'S 3-RUNE OBSERVATORY (Open-Ended Multi-Solution!)
  // =========================================================================
  function mountPipBossVault(container, q, api) {
    let h = q.startH || 0;
    let t = q.startT || 0;
    let u = q.startU || 0;
    const foundSolutions = [];
    const needSolutions = q.solutionsNeeded || 1;
    let demoShown = false;

    function total() { return h * 100 + t * 10 + u; }

    function draw() {
      const val = total();
      const runeResults = q.runes.map((r) => ({ text: r.text, ok: val >= 100 && r.test(val) }));
      const allOk = runeResults.every((r) => r.ok);

      container.innerHTML =
        '<div class="space-y-4">' +
          // Boss Header + 3 Glowing Runes
          '<div class="rounded-3xl bg-gradient-to-r from-indigo-950 via-purple-900 to-indigo-950 text-white p-4 space-y-3 shadow-lg">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div class="flex items-center gap-3">' +
                Art.icon("owl", 56) +
                '<div>' +
                  '<div class="font-display font-bold text-2xl text-amber-300">Pip\'s Observatory Door</div>' +
                  '<div class="text-lg font-bold text-purple-200">Keys Found: ' + foundSolutions.length + ' / ' + needSolutions +
                    (foundSolutions.length ? ' (' + foundSolutions.join(', ') + ')' : '') + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="font-display font-bold text-4xl px-5 py-2 rounded-2xl ' + (allOk ? 'bg-emerald-500 text-white cpa-sparkle' : 'bg-white/15 text-amber-200') + '">' + val + '</div>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">' +
              runeResults.map((r) =>
                '<div class="rounded-2xl border-3 px-3 py-2.5 flex items-center gap-2 font-display font-bold text-xl ' +
                  (r.ok ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100' : 'bg-white/10 border-purple-400/50 text-purple-100') + '">' +
                  '<span class="text-2xl">' + (r.ok ? '✅' : '🔮') + '</span>' +
                  '<span>' + H.escapeHtml(r.text) + '</span>' +
                '</div>'
              ).join("") +
            '</div>' +
          '</div>' +

          // Tactile 3D Block Controls (Add / Remove H, T, O)
          '<div class="grid grid-cols-3 gap-3">' +
            [
              { k: "H", label: "Hundreds", count: h, svg: svgFlat100(44), bg: "bg-amber-50 border-amber-400" },
              { k: "T", label: "Tens",     count: t, svg: svgRod10(42),   bg: "bg-sky-50 border-sky-400" },
              { k: "U", label: "Ones",     count: u, svg: svgCube1(34),   bg: "bg-emerald-50 border-emerald-400" }
            ].map((col) =>
              '<div class="rounded-3xl border-3 p-3 flex flex-col items-center gap-2 ' + col.bg + '">' +
                '<div class="font-display font-bold text-xl text-slate-900">' + col.label + '</div>' +
                col.svg +
                '<div class="font-display font-bold text-4xl text-slate-950">' + col.count + '</div>' +
                '<div class="flex gap-2">' +
                  '<button type="button" class="pb-dec min-w-[72px] min-h-[72px] rounded-2xl bg-white border-3 border-slate-400 font-display font-bold text-3xl text-slate-900" data-k="' + col.k + '">−</button>' +
                  '<button type="button" class="pb-inc min-w-[72px] min-h-[72px] rounded-2xl bg-white border-3 border-purple-500 font-display font-bold text-3xl text-purple-950 tap-glow" data-k="' + col.k + '">+</button>' +
                '</div>' +
              '</div>'
            ).join("") +
          '</div>' +

          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="pb-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl">↺ Clear</button>' +
            '<button type="button" id="pb-unlock" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-amber-500 to-fuchsia-600 text-white text-2xl">🔑 Unlock Rune Door ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".pb-inc").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.k;
        if (k === "H" && h < 9) h++;
        if (k === "T") { t++; if (t >= 10) { t = 0; if (h < 9) h++; api.playSfx("bundle"); } }
        if (k === "U") { u++; if (u >= 10) { u = 0; t++; if (t >= 10) { t = 0; if (h < 9) h++; } api.playSfx("bundle"); } }
        api.playSfx("snap");
        draw();
      }));
      container.querySelectorAll(".pb-dec").forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.k;
        if (k === "H" && h > 0) h--;
        if (k === "T" && t > 0) t--;
        if (k === "U" && u > 0) u--;
        api.playSfx("pop");
        draw();
      }));
      container.querySelector("#pb-reset").addEventListener("click", () => { h = 0; t = 0; u = 0; api.playSfx("hop"); draw(); });

      container.querySelector("#pb-unlock").addEventListener("click", () => {
        const cur = total();
        if (!allOk) {
          const bad = runeResults.find((r) => !r.ok);
          api.softWrong("Check the rune: " + (bad ? bad.text : "Make all 3 runes turn green!"));
          return;
        }
        if (foundSolutions.includes(cur)) {
          api.softWrong("You already used " + cur + "! Build a DIFFERENT number that opens all 3 runes!");
          return;
        }
        foundSolutions.push(cur);
        api.playSfx("fanfare");
        if (foundSolutions.length >= needSolutions) {
          draw();
          api.pass("Hoot-hooray! You unlocked Pip's door with " + foundSolutions.join(" and ") + "!");
        } else {
          api.speak("Yes! " + cur + " works! Now build ANOTHER number that opens all three runes!");
          h = Math.floor(cur / 100); t = Math.floor((cur % 100) / 10); u = cur % 10;
          draw();
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstInc = container.querySelector(".pb-inc");
        if (firstInc) setTimeout(() => api.showHandDemo(firstInc, firstInc, { demoKey: "w2_l8_boss" }), 450);
      }
    }
    draw();
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w2 = {
    mountBlockBank3D,
    mountDigitCardForge20X,
    mountSecretStreetOwl,
    mountAnimalNumberTrain,
    mountNumberCreatures,
    mountEvenOddSocks,
    mountFireflyFlash,
    mountPipBossVault
  };
})(window);
