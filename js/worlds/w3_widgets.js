/* World 3: Fairy Logic Grove — 20X Custom Interactive Widgets
 * Standards: CPA illustrations, >=72px targets, >=20px text, >=28px numbers,
 * Pointer drag + tap fallback, zero pick-1-of-4, showHandDemo.
 */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  function svgFrog(size) {
    const s = size || 54;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true">' +
        '<ellipse cx="32" cy="40" rx="22" ry="16" fill="#22c55e" stroke="#14532d" stroke-width="3"/>' +
        '<circle cx="21" cy="22" r="9" fill="#4ade80" stroke="#14532d" stroke-width="3"/>' +
        '<circle cx="43" cy="22" r="9" fill="#4ade80" stroke="#14532d" stroke-width="3"/>' +
        '<circle cx="21" cy="22" r="4" fill="#0f172a"/><circle cx="43" cy="22" r="4" fill="#0f172a"/>' +
        '<circle cx="22.5" cy="20.5" r="1.5" fill="#fff"/><circle cx="44.5" cy="20.5" r="1.5" fill="#fff"/>' +
        '<path d="M22 42 Q32 50 42 42" fill="none" stroke="#14532d" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="17" cy="38" r="3.5" fill="#f472b6" opacity="0.7"/><circle cx="47" cy="38" r="3.5" fill="#f472b6" opacity="0.7"/>' +
      '</svg>'
    );
  }

  function svgGearMachine(reverse, ruleKnown, ruleLabel) {
    const body = reverse ? "#7e22ce" : "#0284c7";
    const accent = reverse ? "#f0abfc" : "#bae6fd";
    return (
      '<svg width="240" height="110" viewBox="0 0 240 110" aria-hidden="true">' +
        '<rect x="44" y="14" width="152" height="82" rx="18" fill="' + body + '" stroke="#1e1b4b" stroke-width="3.5"/>' +
        '<polygon points="10,36 44,26 44,84 10,74" fill="' + accent + '" stroke="#1e1b4b" stroke-width="3"/>' +
        '<polygon points="230,36 196,26 196,84 230,74" fill="#fde68a" stroke="#1e1b4b" stroke-width="3"/>' +
        '<circle cx="92" cy="55" r="20" fill="#fbbf24" stroke="#92400e" stroke-width="3" stroke-dasharray="6 4"/>' +
        '<circle cx="148" cy="55" r="16" fill="#f472b6" stroke="#831843" stroke-width="3" stroke-dasharray="5 3"/>' +
        '<rect x="74" y="37" width="92" height="36" rx="10" fill="#fff" stroke="#1e1b4b" stroke-width="2.5"/>' +
        '<text x="120" y="63" text-anchor="middle" font-size="22" font-weight="800" fill="#1e1b4b" font-family="Fredoka,sans-serif">' +
          (ruleKnown ? ruleLabel : (reverse ? '← ? ←' : '→ ? →')) +
        '</text>' +
        '<text x="26" y="61" text-anchor="middle" font-size="16" font-weight="800" fill="#1e1b4b" font-family="Fredoka,sans-serif">IN</text>' +
        '<text x="214" y="61" text-anchor="middle" font-size="15" font-weight="800" fill="#1e1b4b" font-family="Fredoka,sans-serif">OUT</text>' +
      '</svg>'
    );
  }

  function svgFairyTree(whole, leftVal, rightVal, bloom) {
    return (
      '<svg width="320" height="190" viewBox="0 0 320 190" aria-hidden="true">' +
        // Trunk & Branches
        '<path d="M148 182 L148 100 L82 140" stroke="#92400e" stroke-width="16" stroke-linecap="round" fill="none"/>' +
        '<path d="M172 182 L172 100 L238 140" stroke="#92400e" stroke-width="16" stroke-linecap="round" fill="none"/>' +
        '<rect x="148" y="100" width="24" height="82" fill="#92400e"/>' +
        // Leafy Canopy
        '<circle cx="160" cy="58" r="50" fill="' + (bloom ? '#10b981' : '#22c55e') + '" stroke="#14532d" stroke-width="3.5"/>' +
        '<circle cx="118" cy="70" r="34" fill="#4ade80" stroke="#14532d" stroke-width="3"/>' +
        '<circle cx="202" cy="70" r="34" fill="#4ade80" stroke="#14532d" stroke-width="3"/>' +
        // Whole Badge in Canopy
        '<rect x="114" y="34" width="92" height="46" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3.5"/>' +
        '<text x="160" y="66" text-anchor="middle" font-size="30" font-weight="800" fill="#78350f" font-family="Fredoka,sans-serif">' + whole + '</text>' +
        // Left & Right Branch Badges
        '<rect x="26" y="126" width="96" height="48" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.5"/>' +
        '<text x="74" y="159" text-anchor="middle" font-size="28" font-weight="800" fill="#0c4a6e" font-family="Fredoka,sans-serif">' + leftVal + '</text>' +
        '<rect x="198" y="126" width="96" height="48" rx="14" fill="#fce7f3" stroke="#db2777" stroke-width="3.5"/>' +
        '<text x="246" y="159" text-anchor="middle" font-size="28" font-weight="800" fill="#831843" font-family="Fredoka,sans-serif">' + rightVal + '</text>' +
        (bloom ? '<text x="160" y="22" text-anchor="middle" font-size="22">🌸 ✨ 🌸</text>' : '') +
      '</svg>'
    );
  }

  // =========================================================================
  // L1: FAIRY BALANCE SCALE (Tilting SVG Scale + Crystal Weights +100/+10/+1)
  // =========================================================================
  function mountFairyBalance20X(container, q, api) {
    const leftVal = q.leftVal;
    const rightBase = q.rightBase;
    let added = q.startAdded || 0;
    let demoShown = false;

    function rightTotal() { return rightBase + added; }

    function adjust(delta) {
      const next = added + delta;
      if (rightBase + next < 0 || next > 900) { api.playSfx("soft"); return; }
      added = next;
      api.playSfx(delta > 0 ? "crystal" : "pop");
      draw();
    }

    function draw() {
      const rTot = rightTotal();
      const diff = rTot - leftVal;
      const balanced = diff === 0;
      const angle = Math.max(-15, Math.min(15, diff * 0.14));

      container.innerHTML =
        '<div class="space-y-4">' +
          // Live Tilting Balance Scale SVG
          '<div class="rounded-3xl bg-gradient-to-b from-fuchsia-50 to-purple-50 border-3 border-fuchsia-300 p-4 flex flex-col items-center gap-2">' +
            '<svg width="420" height="190" viewBox="0 0 420 190" class="max-w-full h-auto">' +
              '<polygon points="184,180 236,180 210,104" fill="#9333ea" stroke="#581c87" stroke-width="3"/>' +
              '<rect x="160" y="176" width="100" height="12" rx="6" fill="#581c87"/>' +
              '<g transform="rotate(' + angle + ' 210 104)">' +
                '<rect x="48" y="98" width="324" height="12" rx="6" fill="#4c1d95"/>' +
                // Left Pan
                '<line x1="86" y1="104" x2="86" y2="82" stroke="#7c3aed" stroke-width="4"/>' +
                '<rect x="26" y="34" width="124" height="52" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.5"/>' +
                '<text x="88" y="55" text-anchor="middle" font-size="16" font-weight="700" fill="#0369a1" font-family="Fredoka,sans-serif">' + H.escapeHtml(q.leftLabel) + '</text>' +
                '<text x="88" y="79" text-anchor="middle" font-size="26" font-weight="800" fill="#0c4a6e" font-family="Fredoka,sans-serif">' + leftVal + '</text>' +
                // Right Pan
                '<line x1="334" y1="104" x2="334" y2="82" stroke="#7c3aed" stroke-width="4"/>' +
                '<rect x="270" y="34" width="124" height="52" rx="14" fill="' + (balanced ? '#d1fae5' : '#fce7f3') + '" stroke="' + (balanced ? '#059669' : '#db2777') + '" stroke-width="3.5"/>' +
                '<text x="332" y="55" text-anchor="middle" font-size="16" font-weight="700" fill="' + (balanced ? '#047857' : '#9d174d') + '" font-family="Fredoka,sans-serif">' + rightBase + (added >= 0 ? ' + ' + added : ' − ' + Math.abs(added)) + '</text>' +
                '<text x="332" y="79" text-anchor="middle" font-size="26" font-weight="800" fill="' + (balanced ? '#065f46' : '#831843') + '" font-family="Fredoka,sans-serif">' + rTot + '</text>' +
              '</g>' +
              '<circle cx="210" cy="104" r="13" fill="' + (balanced ? '#34d399' : '#fbbf24') + '" stroke="#581c87" stroke-width="3"/>' +
            '</svg>' +
            // Live Equation Bar
            '<div class="font-display font-bold text-3xl px-5 py-2 rounded-2xl ' + (balanced ? 'bg-emerald-100 border-2 border-emerald-500 text-emerald-950 cpa-sparkle' : 'bg-white border-2 border-fuchsia-300 text-purple-950') + '">' +
              H.escapeHtml(q.leftLabel) + ' = ' + rightBase + ' + ' + added +
            '</div>' +
          '</div>' +

          // Crystal Weight Buttons (+100, +10, +1 and -100, -10, -1)
          '<div class="grid grid-cols-3 sm:grid-cols-6 gap-2.5">' +
            [
              { d: 100,  label: "+100", icon: Art.icon("chest", 28),   cls: "bg-amber-50 border-amber-400 text-amber-950 tap-glow" },
              { d: 10,   label: "+10",  icon: Art.icon("bag", 26),     cls: "bg-sky-50 border-sky-400 text-sky-950 tap-glow" },
              { d: 1,    label: "+1",   icon: Art.icon("crystal", 24), cls: "bg-emerald-50 border-emerald-400 text-emerald-950 tap-glow" },
              { d: -100, label: "−100", icon: "",                      cls: "bg-rose-50 border-rose-300 text-rose-900" },
              { d: -10,  label: "−10",  icon: "",                      cls: "bg-rose-50 border-rose-300 text-rose-900" },
              { d: -1,   label: "−1",   icon: "",                      cls: "bg-rose-50 border-rose-300 text-rose-900" }
            ].map((w) =>
              '<button type="button" class="fb-w min-h-[76px] rounded-2xl border-3 p-2 flex flex-col items-center justify-center font-display font-bold text-2xl shadow-sm hover:scale-105 transition-transform ' + w.cls + '" data-d="' + w.d + '">' +
                w.icon + '<span>' + w.label + '</span>' +
              '</button>'
            ).join("") +
          '</div>' +

          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="fb-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl">↺ Reset</button>' +
            '<button type="button" id="fb-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white text-2xl">Check Balance ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".fb-w").forEach((b) => b.addEventListener("click", () => adjust(Number(b.dataset.d))));
      container.querySelector("#fb-reset").addEventListener("click", () => { added = q.startAdded || 0; api.playSfx("hop"); draw(); });
      container.querySelector("#fb-check").addEventListener("click", () => {
        if (rightTotal() === leftVal) {
          api.pass("Perfect balance! Both pans equal " + leftVal + " (missing weight: " + added + ")!");
        } else if (rightTotal() < leftVal) {
          api.softWrong("Right pan is too light (" + rightTotal() + " vs " + leftVal + "). Add more crystals!");
        } else {
          api.softWrong("Right pan is too heavy (" + rightTotal() + " vs " + leftVal + "). Take some crystals off!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstW = container.querySelector(".fb-w");
        if (firstW) setTimeout(() => api.showHandDemo(firstW, firstW, { demoKey: "w3_l1_scale" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L2: SWISS NUMBER BRICK WALL (Zahlenbuch Pyramid + Support Highlight + NumPad)
  // =========================================================================
  function mountSwissBrickWall(container, q, api) {
    // 6 bricks: index 0=top, 1=midL, 2=midR, 3=botL, 4=botM, 5=botR
    // Supports: 0 -> [1,2], 1 -> [3,4], 2 -> [4,5]
    const supports = { 0: [1, 2], 1: [3, 4], 2: [4, 5] };
    const vals = q.initial.slice(); // null where missing
    const fixed = q.initial.map((v) => v !== null);
    let selectedIdx = vals.findIndex((v) => v === null);
    let inspectIdx = selectedIdx;
    let demoShown = false;

    function draw() {
      const litSupports = new Set(supports[inspectIdx] || []);
      function brickBtn(idx) {
        const v = vals[idx];
        const isFixed = fixed[idx];
        const isSel = selectedIdx === idx;
        const isSup = litSupports.has(idx);
        return (
          '<button type="button" class="bw-brick min-w-[104px] min-h-[76px] px-4 rounded-2xl border-4 font-display font-bold text-3xl shadow-sm transition-all ' +
            (isSel ? 'bg-amber-100 border-amber-500 text-amber-950 ring-4 ring-amber-300 scale-105' :
             isSup ? 'bg-sky-100 border-sky-500 text-sky-950 ring-4 ring-sky-200' :
             isFixed ? 'bg-stone-100 border-stone-400 text-stone-900' :
             v !== null ? 'bg-emerald-100 border-emerald-500 text-emerald-950' :
             'bg-white border-fuchsia-400 border-dashed text-fuchsia-600 tap-glow') +
            '" data-bi="' + idx + '">' + (v !== null ? v : '?') + '</button>'
        );
      }

      const supPair = supports[inspectIdx];
      const ruleText = supPair
        ? (vals[supPair[0]] !== null ? vals[supPair[0]] : '?') + ' + ' + (vals[supPair[1]] !== null ? vals[supPair[1]] : '?') + ' = ' + (vals[inspectIdx] !== null ? vals[inspectIdx] : '?')
        : 'Base Brick (supports the brick above!)';

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-amber-50 to-stone-100 border-3 border-amber-300 p-4 flex flex-col items-center gap-3">' +
            '<div class="flex items-center gap-2 font-display font-bold text-2xl text-amber-950">' +
              Art.icon("crystal", 34) + '<span>' + ruleText + '</span>' +
            '</div>' +
            // Pyramid Rows
            '<div class="flex justify-center">' + brickBtn(0) + '</div>' +
            '<div class="flex justify-center gap-3">' + brickBtn(1) + brickBtn(2) + '</div>' +
            '<div class="flex justify-center gap-3">' + brickBtn(3) + brickBtn(4) + brickBtn(5) + '</div>' +
          '</div>' +
          '<div id="bw-np"></div>' +
        '</div>';

      container.querySelectorAll(".bw-brick").forEach((b) => b.addEventListener("click", () => {
        const idx = Number(b.dataset.bi);
        inspectIdx = idx;
        if (!fixed[idx]) selectedIdx = idx;
        api.playSfx("pop");
        draw();
      }));

      W.mountInlineNumPad(container.querySelector("#bw-np"), {
        cta: "Place Brick ✓",
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type the number for the glowing brick!"),
        onSubmit: (v) => {
          const num = Number(v);
          if (selectedIdx < 0 || fixed[selectedIdx]) {
            api.softWrong("Tap an empty ? brick first!");
            return;
          }
          if (num === q.solution[selectedIdx]) {
            vals[selectedIdx] = num;
            api.playSfx("sparkle");
            const nextEmpty = vals.findIndex((x) => x === null);
            if (nextEmpty < 0) {
              selectedIdx = -1;
              draw();
              api.pass("Brick wall complete! Top stone is " + q.solution[0] + "!");
            } else {
              selectedIdx = nextEmpty;
              inspectIdx = nextEmpty;
              api.speak("Nice brick! Now fill the next glowing brick!");
              draw();
            }
          } else {
            api.softWrong("Check the two supporting bricks below: Left + Right = Top!");
          }
        }
      });

      if (!demoShown) {
        demoShown = true;
        const bEl = container.querySelector('.bw-brick[data-bi="' + selectedIdx + '"]');
        if (bEl) setTimeout(() => api.showHandDemo(bEl, bEl, { demoKey: "w3_l2_wall" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L3: JUMPING FROG EMPTY NUMBER LINE (Dutch Rekenweb — Choose Your Own Jumps!)
  // =========================================================================
  function mountFrogNumberLine20X(container, q, api) {
    const start = q.start;
    const target = q.target;
    const isBack = target < start;
    const hops = []; // array of signed deltas e.g. +100, +10, +1 or -100, -10, -1
    let demoShown = false;

    function currentPos() { return start + hops.reduce((s, d) => s + d, 0); }

    function doHop(d) {
      const next = currentPos() + d;
      if (next < 0 || next > 1100) { api.playSfx("soft"); return; }
      hops.push(d);
      api.playSfx("hop");
      draw();
    }

    function draw() {
      const cur = currentPos();
      const landed = cur === target;
      const minV = Math.min(start, target, cur) - 10;
      const maxV = Math.max(start, target, cur) + 10;
      const span = Math.max(20, maxV - minV);
      const xOf = (v) => Math.round(44 + ((v - minV) / span) * 472);

      // Build jump arc SVG paths
      let pos = start;
      let arcsSvg = "";
      hops.forEach((d) => {
        const x1 = xOf(pos), x2 = xOf(pos + d);
        const mx = (x1 + x2) / 2;
        const hArc = Math.min(54, Math.max(24, Math.abs(x2 - x1) * 0.35));
        arcsSvg +=
          '<path d="M ' + x1 + ' 105 Q ' + mx + ' ' + (105 - hArc) + ' ' + x2 + ' 105" fill="none" stroke="' + (d > 0 ? '#059669' : '#db2777') + '" stroke-width="3.5" stroke-dasharray="6 4"/>' +
          '<text x="' + mx + '" y="' + (100 - hArc * 0.6) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + (d > 0 ? '#047857' : '#9d174d') + '" font-family="Fredoka,sans-serif">' + (d > 0 ? '+' + d : d) + '</text>';
        pos += d;
      });

      const frogX = xOf(cur);
      const targetX = xOf(target);
      const jumpSum = cur - start;
      const btnSteps = isBack ? [-100, -10, -1, 10, 1] : [100, 10, 1, -10, -1];

      container.innerHTML =
        '<div class="space-y-4">' +
          // River & Empty Number Line SVG
          '<div class="rounded-3xl bg-gradient-to-b from-sky-100 via-teal-50 to-emerald-100 border-3 border-teal-400 p-4 space-y-3">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div class="flex items-center gap-2">' + svgFrog(46) + '<span class="font-display font-bold text-2xl text-emerald-950">Frog at: ' + cur + '</span></div>' +
              '<span class="font-display font-bold text-2xl px-4 py-1.5 rounded-2xl bg-amber-100 border-2 border-amber-400 text-amber-950">👑 Goal: ' + target + '</span>' +
            '</div>' +
            '<svg width="560" height="145" viewBox="0 0 560 145" class="w-full h-auto">' +
              '<line x1="30" y1="108" x2="530" y2="108" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>' +
              arcsSvg +
              // Start marker
              '<circle cx="' + xOf(start) + '" cy="108" r="8" fill="#0284c7"/>' +
              '<text x="' + xOf(start) + '" y="135" text-anchor="middle" font-size="20" font-weight="800" fill="#0c4a6e" font-family="Fredoka,sans-serif">' + start + '</text>' +
              // Target Crown Lily Pad
              '<ellipse cx="' + targetX + '" cy="108" rx="22" ry="10" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>' +
              '<text x="' + targetX + '" y="135" text-anchor="middle" font-size="20" font-weight="800" fill="#854d0e" font-family="Fredoka,sans-serif">' + target + '</text>' +
              // Frog Marker
              '<circle cx="' + frogX + '" cy="92" r="16" fill="' + (landed ? '#10b981' : '#22c55e') + '" stroke="#14532d" stroke-width="3"/>' +
              '<text x="' + frogX + '" y="99" text-anchor="middle" font-size="20">🐸</text>' +
            '</svg>' +
            '<div class="font-display font-bold text-xl text-center text-teal-950">' +
              'Total Jumped: ' + (jumpSum >= 0 ? '+' + jumpSum : jumpSum) + ' (' + hops.length + ' hops)' +
            '</div>' +
          '</div>' +

          // Big Lily Pad Hop Buttons
          '<div class="flex flex-wrap justify-center gap-3">' +
            btnSteps.map((d) =>
              '<button type="button" class="fl-hop min-w-[88px] min-h-[76px] px-4 rounded-3xl border-3 font-display font-bold text-3xl shadow-sm transition-transform hover:scale-105 ' +
                (d > 0 ? 'bg-emerald-50 border-emerald-500 text-emerald-950 tap-glow' : 'bg-pink-50 border-pink-400 text-pink-950') +
                '" data-d="' + d + '">' + (d > 0 ? '+' + d : '−' + Math.abs(d)) + '</button>'
            ).join("") +
          '</div>' +

          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="fl-undo" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl">↩ Undo Hop</button>' +
            '<button type="button" id="fl-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl">Land on Crown ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".fl-hop").forEach((b) => b.addEventListener("click", () => doHop(Number(b.dataset.d))));
      container.querySelector("#fl-undo").addEventListener("click", () => { if (hops.length) { hops.pop(); api.playSfx("pop"); draw(); } });
      container.querySelector("#fl-check").addEventListener("click", () => {
        if (currentPos() === target) {
          api.pass("Ribbit! Landed on " + target + " with a jump of " + (target - start) + "!");
        } else {
          const rem = target - currentPos();
          api.softWrong("Frog is at " + currentPos() + ", goal is " + target + ". You need " + (rem > 0 ? "+" + rem : rem) + " more!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstH = container.querySelector(".fl-hop");
        if (firstH) setTimeout(() => api.showHandDemo(firstH, firstH, { demoKey: "w3_l3_frog" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L4: PART-WHOLE FAIRY TREE (Singapore Number Bonds + Fact Family)
  // =========================================================================
  function mountPartWholeTree(container, q, api) {
    const whole = q.whole;
    const partA = q.partA;
    let partB = 0;
    let phase = "build"; // "build" -> ("family" if q.askFactFamily)
    let demoShown = false;

    function draw() {
      const bloom = partA + partB === whole;

      if (phase === "family") {
        const missingAns = whole - partA;
        container.innerHTML =
          '<div class="space-y-4 text-center">' +
            '<div class="rounded-3xl bg-emerald-50 border-3 border-emerald-400 p-4 flex flex-col items-center gap-2">' +
              svgFairyTree(whole, partA, partB, true) +
              '<div class="font-display font-bold text-2xl text-emerald-950">Fact Family! Since ' + partA + ' + ' + partB + ' = ' + whole + '...</div>' +
              '<div class="font-display font-bold text-4xl text-fuchsia-700 bg-white px-5 py-2 rounded-2xl border-2 border-fuchsia-300">' + whole + ' − ' + partA + ' = ?</div>' +
            '</div>' +
            '<div id="pwt-np"></div>' +
          '</div>';
        W.mountInlineNumPad(container.querySelector("#pwt-np"), {
          cta: "Complete Fact Family ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type the missing part from the tree!"),
          onSubmit: (v) => {
            if (Number(v) === missingAns) {
              api.pass("Fact family master! " + whole + " − " + partA + " = " + missingAns + "!");
            } else {
              api.softWrong("Look at the right branch of the tree: " + partA + " + " + partB + " = " + whole + "!");
            }
          }
        });
        return;
      }

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-b from-emerald-50 to-amber-50 border-3 border-emerald-300 p-4 flex flex-col items-center gap-2">' +
            svgFairyTree(whole, partA, partB, bloom) +
            '<div class="font-display font-bold text-3xl text-emerald-950 bg-white px-4 py-1.5 rounded-2xl border-2 border-emerald-300">' +
              partA + ' + ' + partB + ' = ' + (partA + partB) + ' (Goal: ' + whole + ')' +
            '</div>' +
          '</div>' +

          // Fruit Basket Controls for Right Branch
          '<div class="grid grid-cols-3 sm:grid-cols-6 gap-2.5">' +
            [
              { d: 100,  label: "+100", icon: Art.icon("chest", 28),      cls: "bg-amber-50 border-amber-400 text-amber-950 tap-glow" },
              { d: 10,   label: "+10",  icon: Art.icon("bag", 26),        cls: "bg-sky-50 border-sky-400 text-sky-950 tap-glow" },
              { d: 1,    label: "+1",   icon: Art.icon("strawberry", 24), cls: "bg-pink-50 border-pink-400 text-pink-950 tap-glow" },
              { d: -100, label: "−100", icon: "",                         cls: "bg-slate-100 border-slate-300 text-slate-800" },
              { d: -10,  label: "−10",  icon: "",                         cls: "bg-slate-100 border-slate-300 text-slate-800" },
              { d: -1,   label: "−1",   icon: "",                         cls: "bg-slate-100 border-slate-300 text-slate-800" }
            ].map((b) =>
              '<button type="button" class="pwt-btn min-h-[76px] rounded-2xl border-3 p-2 flex flex-col items-center justify-center font-display font-bold text-2xl shadow-sm ' + b.cls + '" data-d="' + b.d + '">' +
                b.icon + '<span>' + b.label + '</span>' +
              '</button>'
            ).join("") +
          '</div>' +

          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="pwt-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl">↺ Clear Branch</button>' +
            '<button type="button" id="pwt-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-2xl">Bloom Tree ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".pwt-btn").forEach((b) => b.addEventListener("click", () => {
        const next = partB + Number(b.dataset.d);
        if (next < 0 || next > 999) { api.playSfx("soft"); return; }
        partB = next;
        api.playSfx(Number(b.dataset.d) > 0 ? "sparkle" : "pop");
        draw();
      }));
      container.querySelector("#pwt-reset").addEventListener("click", () => { partB = 0; api.playSfx("hop"); draw(); });
      container.querySelector("#pwt-check").addEventListener("click", () => {
        if (partA + partB === whole) {
          if (q.askFactFamily) {
            phase = "family";
            api.playSfx("fanfare");
            api.speak("The tree bloomed! Now complete the subtraction twin!");
            draw();
          } else {
            api.pass("The fairy tree bloomed! " + partA + " + " + partB + " = " + whole + "!");
          }
        } else {
          api.softWrong(partA + " + " + partB + " = " + (partA + partB) + ". Make both branches add to " + whole + "!");
        }
      });

      if (!demoShown) {
        demoShown = true;
        const firstB = container.querySelector(".pwt-btn");
        if (firstB) setTimeout(() => api.showHandDemo(firstB, firstB, { demoKey: "w3_l4_tree" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L5: MAGIC RULE MACHINE (Test Lab + Forward Predict + REVERSE Mode!)
  // =========================================================================
  function mountRuleMachine20X(container, q, api) {
    const tested = [];
    let demoShown = false;

    function draw() {
      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-r from-indigo-50 to-fuchsia-50 border-3 border-indigo-300 p-4 flex flex-col items-center gap-3">' +
            svgGearMachine(q.reverse, false, q.ruleLabel) +
            // Examples + Tested Table
            '<div class="flex flex-wrap justify-center gap-2.5">' +
              q.examples.concat(tested).map((ex) =>
                '<div class="px-4 py-2 rounded-2xl bg-white border-2 border-indigo-300 font-display font-bold text-2xl text-indigo-950 shadow-sm">' +
                  ex.inVal + ' <span class="text-fuchsia-600">→</span> ' + ex.outVal +
                '</div>'
              ).join("") +
            '</div>' +
            // Interactive Test Button (let Amalia test 100 or 200 to discover the rule!)
            '<div class="flex flex-wrap items-center justify-center gap-2">' +
              (q.testInputs || [100, 200]).map((ti) =>
                '<button type="button" class="rm-test min-h-[72px] px-5 rounded-2xl bg-amber-100 border-3 border-amber-400 font-display font-bold text-xl text-amber-950 hover:scale-105 tap-glow" data-ti="' + ti + '">⚙️ Test ' + ti + '</button>'
              ).join("") +
            '</div>' +
            // Target Mystery Row
            '<div class="rounded-2xl px-6 py-3 font-display font-bold text-3xl ' + (q.reverse ? 'bg-purple-900 text-amber-300' : 'bg-sky-900 text-amber-300') + '">' +
              (q.reverse
                ? 'REVERSE! ? → ' + q.askOut + ' (What went IN?)'
                : 'PREDICT! ' + q.askIn + ' → ? (What comes OUT?)') +
            '</div>' +
          '</div>' +
          '<div id="rm-np"></div>' +
        '</div>';

      container.querySelectorAll(".rm-test").forEach((b) => b.addEventListener("click", () => {
        const ti = Number(b.dataset.ti);
        if (!tested.some((x) => x.inVal === ti)) {
          tested.push({ inVal: ti, outVal: q.applyRule(ti) });
          api.playSfx("crystal");
          api.speak(ti + " goes in, and " + q.applyRule(ti) + " comes out!");
          draw();
        }
      }));

      W.mountInlineNumPad(container.querySelector("#rm-np"), {
        cta: q.reverse ? "Check Input ✓" : "Check Output ✓",
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type your prediction on the keypad!"),
        onSubmit: (v) => {
          if (Number(v) === q.target) {
            api.pass("Machine mastered! Rule is " + q.ruleLabel + ", so the answer is " + q.target + "!");
          } else {
            api.softWrong(q.reverse
              ? "The machine rule is " + q.ruleLabel + ". Run it BACKWARDS from " + q.askOut + "!"
              : "Watch the examples carefully! Tap Test 100 to see what the machine does!");
          }
        }
      });

      if (!demoShown) {
        demoShown = true;
        const tBtn = container.querySelector(".rm-test");
        if (tBtn) setTimeout(() => api.showHandDemo(tBtn, tBtn, { demoKey: "w3_l5_machine" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L6: STEPPING STONES (River Stones with Jump Arches + NumPad + Fix Broken Stone!)
  // =========================================================================
  function mountSteppingStones20X(container, q, api) {
    const stones = q.initial.slice(); // null = missing, or wrong number if q.fixIndex !== undefined
    const isFixMode = q.fixIndex !== undefined;
    let selectedIdx = isFixMode ? -1 : stones.findIndex((s) => s === null);
    let demoShown = false;

    function draw() {
      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-gradient-to-r from-sky-200 via-cyan-100 to-teal-200 border-3 border-cyan-500 p-4 space-y-3">' +
            '<div class="flex items-center justify-between">' +
              '<div class="flex items-center gap-2">' + Art.icon("bunny", 44) + '<span class="font-display font-bold text-2xl text-cyan-950">' + (isFixMode ? 'Tap the BROKEN stone to fix it!' : 'Step jump: ' + (q.step > 0 ? '+' + q.step : q.step)) + '</span></div>' +
              '<span class="px-3 py-1 rounded-xl bg-white/90 border-2 border-cyan-400 font-display font-bold text-xl text-cyan-950">Jump ' + (q.step > 0 ? '+' + q.step : q.step) + '</span>' +
            '</div>' +
            '<div class="flex flex-wrap items-center justify-center gap-2">' +
              stones.map((val, i) => {
                const isSel = selectedIdx === i;
                const isBlank = val === null;
                return (
                  (i > 0 ? '<span class="font-display font-bold text-xl text-cyan-800">' + (q.step > 0 ? '+' + q.step : q.step) + '→</span>' : '') +
                  '<button type="button" class="ss-stone min-w-[92px] min-h-[84px] px-3 rounded-full border-4 font-display font-bold text-3xl shadow-md transition-all ' +
                    (isSel ? 'bg-amber-200 border-amber-500 text-amber-950 scale-110 ring-4 ring-amber-300' :
                     isBlank ? 'bg-white border-fuchsia-500 border-dashed text-fuchsia-600 tap-glow' :
                     'bg-stone-100 border-stone-500 text-stone-900 hover:scale-105') +
                    '" data-si="' + i + '">' + (isBlank ? '?' : val) + '</button>'
                );
              }).join("") +
            '</div>' +
          '</div>' +
          '<div id="ss-np"></div>' +
        '</div>';

      container.querySelectorAll(".ss-stone").forEach((b) => b.addEventListener("click", () => {
        const i = Number(b.dataset.si);
        if (isFixMode) {
          if (i === q.fixIndex) {
            selectedIdx = i;
            api.playSfx("sparkle");
            api.speak("Good catch! That stone is broken. Type the right number!");
            draw();
          } else {
            api.softWrong("Stone " + stones[i] + " fits the " + (q.step > 0 ? "+" + q.step : q.step) + " jump! Find the one that breaks the pattern!");
          }
        } else if (q.initial[i] === null) {
          selectedIdx = i;
          api.playSfx("pop");
          draw();
        }
      }));

      W.mountInlineNumPad(container.querySelector("#ss-np"), {
        cta: "Set Stone ✓",
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type the missing stone number!"),
        onSubmit: (v) => {
          if (selectedIdx < 0) { api.softWrong(isFixMode ? "Tap the broken stone first!" : "Tap a ? stone first!"); return; }
          const num = Number(v);
          if (num === q.solution[selectedIdx]) {
            stones[selectedIdx] = num;
            api.playSfx("sparkle");
            if (isFixMode) {
              draw();
              api.pass("Stone fixed! Clover crossed the river safely!");
              return;
            }
            const nextBlank = stones.findIndex((s) => s === null);
            if (nextBlank < 0) {
              selectedIdx = -1;
              draw();
              api.pass("All stepping stones placed! Clover hopped across!");
            } else {
              selectedIdx = nextBlank;
              api.speak("Great stone! Now fill the next missing stone!");
              draw();
            }
          } else {
            api.softWrong("Jump by " + (q.step > 0 ? "+" + q.step : q.step) + " from the stone next to it!");
          }
        }
      });

      if (!demoShown) {
        demoShown = true;
        const targetEl = container.querySelector(isFixMode ? ".ss-stone" : '.ss-stone[data-si="' + selectedIdx + '"]');
        if (targetEl) setTimeout(() => api.showHandDemo(targetEl, targetEl, { demoKey: "w3_l6_stones" }), 450);
      }
    }
    draw();
  }

  // =========================================================================
  // L7: SPOT THE PATTERN (Swiss Lehrplan 21 Päckchen — Build 4th Row + Explain!)
  // =========================================================================
  function mountVariationPattern(container, q, api) {
    let phase = "solve"; // "solve" -> "explain"

    function draw() {
      if (phase === "explain") {
        container.innerHTML =
          '<div class="space-y-4 text-center">' +
            '<div class="rounded-3xl bg-purple-50 border-3 border-purple-300 p-5 space-y-4">' +
              '<div class="flex items-center justify-center gap-3">' + Art.icon("owl", 48) + '<span class="font-display font-bold text-2xl text-purple-950">You solved Row 4! What pattern did you spot?</span></div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
                q.explainChoices.map((ec, idx) =>
                  '<button type="button" class="vp-exp btn-magic min-h-[84px] px-5 bg-white border-3 border-purple-400 text-purple-950 text-xl" data-ei="' + idx + '">' + H.escapeHtml(ec.text) + '</button>'
                ).join("") +
              '</div>' +
            '</div>' +
          '</div>';
        container.querySelectorAll(".vp-exp").forEach((b) => b.addEventListener("click", () => {
          const ec = q.explainChoices[Number(b.dataset.ei)];
          if (ec.correct) api.pass("Brilliant math eye! " + ec.text);
          else api.softWrong("Look at how the first number and the answer changed from Row 1 to Row 3!");
        }));
        return;
      }

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="rounded-3xl bg-white border-3 border-fuchsia-300 p-4 space-y-2.5 shadow-sm">' +
            q.rows.map((r, idx) =>
              '<div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl ' + (idx === 3 ? 'bg-amber-100 border-3 border-amber-500' : 'bg-fuchsia-50/70 border-2 border-fuchsia-200') + '">' +
                '<div class="flex items-center gap-2">' +
                  Art.icon("crystal", 26) +
                  '<span class="font-display font-bold text-xl text-purple-700">Row ' + (idx + 1) + '</span>' +
                '</div>' +
                '<div class="font-display font-bold text-3xl text-purple-950">' + H.escapeHtml(r) + '</div>' +
              '</div>'
            ).join("") +
          '</div>' +
          '<div id="vp-np"></div>' +
        '</div>';

      W.mountInlineNumPad(container.querySelector("#vp-np"), {
        cta: "Complete Row 4 ✓",
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type the missing number for Row 4!"),
        onSubmit: (v) => {
          if (Number(v) === q.target) {
            if (q.explainChoices && q.explainChoices.length) {
              phase = "explain";
              api.playSfx("sparkle");
              api.speak("Awesome! Now tap what changed from row to row!");
              draw();
            } else {
              api.pass("Pattern pro! Row 4 finishes with " + q.target + "!");
            }
          } else {
            api.softWrong("Compare Row 1, Row 2, and Row 3 — how much did the answer change each time?");
          }
        }
      });
    }
    draw();
  }

  // =========================================================================
  // L8: BOSS — FAIRY QUEEN'S RELATION MAZE (20-Tile Enchanted Grid Elimination)
  // =========================================================================
  function mountFairyQueenMaze(container, q, api) {
    const nums = q.gridNums; // 20 numbers e.g. 241..260
    const active = {};
    nums.forEach((n) => { active[n] = true; });
    let unlocked = false;
    let demoShown = false;

    function draw() {
      const rem = nums.filter((n) => active[n]);
      container.innerHTML =
        '<div class="space-y-4">' +
          // Fairy Queen + Conditions
          '<div class="rounded-3xl bg-gradient-to-r from-fuchsia-900 via-purple-900 to-indigo-900 text-white p-4 space-y-3 shadow-lg">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<div class="flex items-center gap-3">' +
                Art.icon("unicorn", 52) +
                '<div>' +
                  '<div class="font-display font-bold text-2xl text-amber-300">👑 Fairy Queen\'s Gate</div>' +
                  '<div class="text-lg font-bold text-fuchsia-200">Cross out numbers that break a rule! (' + q.targets.length + (q.targets.length > 1 ? ' keys hide here!)' : ' key hides here!)') + '</div>' +
                '</div>' +
              '</div>' +
              '<span class="px-4 py-1.5 rounded-2xl bg-white/15 font-display font-bold text-2xl text-amber-200">' + rem.length + ' left</span>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">' +
              q.rules.map((r) => {
                const ok = rem.length > 0 && rem.every((n) => r.test(n));
                return (
                  '<div class="rounded-2xl border-2 px-3 py-2 flex items-center gap-2 font-display font-bold text-xl ' +
                    (ok ? 'bg-emerald-500/30 border-emerald-400 text-emerald-100' : 'bg-white/10 border-fuchsia-300/50 text-white') + '">' +
                    '<span>' + (ok ? '✅' : '🔮') + '</span><span>' + H.escapeHtml(r.text) + '</span>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</div>' +

          // 4x5 Enchanted Number Grid (>=72px tiles!)
          '<div class="grid grid-cols-4 sm:grid-cols-5 gap-2.5 p-3 rounded-3xl bg-fuchsia-50 border-3 border-fuchsia-300">' +
            nums.map((n) => {
              const on = !!active[n];
              return (
                '<button type="button" class="fq-tile min-h-[72px] rounded-2xl border-3 font-display font-bold text-3xl transition-all ' +
                  (on ? 'bg-white border-fuchsia-400 text-purple-950 shadow-sm hover:scale-105' : 'bg-slate-200 border-slate-300 text-slate-400 line-through opacity-55') +
                  (unlocked && on ? ' cpa-sparkle bg-emerald-100 border-emerald-500' : '') +
                  '" data-n="' + n + '">' + n + '</button>'
              );
            }).join("") +
          '</div>' +

          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="fq-reset" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl">↺ Reset Grid</button>' +
            '<button type="button" id="fq-check" class="btn-magic min-h-[76px] px-10 bg-gradient-to-r from-fuchsia-500 to-amber-500 text-white text-2xl">👑 Unlock Royal Gate ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".fq-tile").forEach((b) => b.addEventListener("click", () => {
        const n = Number(b.dataset.n);
        active[n] = !active[n];
        api.playSfx(active[n] ? "sparkle" : "pop");
        draw();
      }));
      container.querySelector("#fq-reset").addEventListener("click", () => {
        nums.forEach((n) => { active[n] = true; });
        api.playSfx("hop");
        draw();
      });
      container.querySelector("#fq-check").addEventListener("click", () => {
        const left = nums.filter((n) => active[n]);
        const expected = q.targets.slice().sort((a, b) => a - b);
        const same = left.length === expected.length && left.every((v, i) => v === expected[i]);
        if (same) {
          unlocked = true;
          draw();
          api.pass("Royal Gate unlocked! Magic key" + (expected.length > 1 ? "s: " : ": ") + expected.join(" and ") + "!");
        } else {
          const missed = expected.filter((t) => !active[t]);
          if (missed.length) {
            missed.forEach((m) => { active[m] = true; });
            draw();
            api.softWrong("Oops! " + missed.join(", ") + " fits ALL rules! I lit it back up for you.");
          } else {
            api.softWrong(left.length + " tiles are still glowing! Cross out the ones that break a rule.");
          }
        }
      });

      if (!demoShown) {
        demoShown = true;
        const bad = nums.find((n) => !q.targets.includes(n));
        const el = container.querySelector('.fq-tile[data-n="' + bad + '"]');
        if (el) setTimeout(() => api.showHandDemo(el, el, { demoKey: "w3_l8_boss" }), 450);
      }
    }
    draw();
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w3 = {
    mountFairyBalance20X,
    mountSwissBrickWall,
    mountFrogNumberLine20X,
    mountPartWholeTree,
    mountRuleMachine20X,
    mountSteppingStones20X,
    mountVariationPattern,
    mountFairyQueenMaze
  };
})(window);
