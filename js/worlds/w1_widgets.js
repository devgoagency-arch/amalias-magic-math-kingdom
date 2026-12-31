/* World 1 — Crystal Tower Custom 20X Interactive Widgets (CPA, >=72px targets, >=20px text, >=28px numbers) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

  // ---- L1: TOWER CRYSTAL COMBINER (CPA + Auto-Bundle + Lit Floors) ----
  function mountTowerCombiner(container, q, api) {
    const nums = q.addends; // [a, b] or [a, b, c]
    const ans = nums.reduce((s, n) => s + n, 0);
    const added = nums.map(() => false);
    let estimateDone = !q.askEstimate;
    let combinedH = 0, combinedT = 0, combinedU = 0;
    let demoDone = false;

    function addGroup(idx) {
      if (added[idx]) return;
      added[idx] = true;
      const n = nums[idx];
      combinedH += Math.floor(n / 100);
      combinedT += Math.floor((n % 100) / 10);
      combinedU += n % 10;
      let bundledMsg = "";
      if (combinedU >= 10) {
        const carryT = Math.floor(combinedU / 10);
        combinedU %= 10;
        combinedT += carryT;
        bundledMsg = "Ten ones bundled into a ten!";
        api.playSfx("bundle");
      }
      if (combinedT >= 10) {
        const carryH = Math.floor(combinedT / 10);
        combinedT %= 10;
        combinedH += carryH;
        bundledMsg = "Ten tens bundled into a hundred!";
        api.playSfx("bundle");
      }
      if (bundledMsg) api.speak(bundledMsg);
      else api.playSfx("crystal");
      draw();
    }

    function draw() {
      const allAdded = added.every(Boolean);
      const currentTotal = combinedH * 100 + combinedT * 10 + combinedU;

      // Estimation gate on deeper puzzles
      if (!estimateDone) {
        const pivot = q.estimatePivot || 500;
        container.innerHTML =
          '<div class="space-y-5 text-center">' +
            '<div class="font-display font-bold text-2xl text-purple-950">First, estimate! Will ' + nums.join(" + ") + ' be MORE or LESS than ' + pivot + '?</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
              nums.map((n, i) => Art.renderCPAQuantity({ total: n, item: "crystal", title: "Chest " + (i + 1), tone: i === 0 ? "purple" : i === 1 ? "blue" : "pink" })).join("") +
            '</div>' +
            '<div class="flex flex-wrap justify-center gap-4">' +
              '<button type="button" id="est-less" class="btn-magic min-h-[76px] px-8 bg-sky-500 text-white text-2xl">Less than ' + pivot + '</button>' +
              '<button type="button" id="est-more" class="btn-magic min-h-[76px] px-8 bg-fuchsia-600 text-white text-2xl">More than ' + pivot + '</button>' +
            '</div>' +
          '</div>';
        Art.wireCPAInteractions(container, api);
        const isMore = ans > pivot;
        container.querySelector("#est-less").addEventListener("click", () => {
          estimateDone = true;
          api.playSfx(!isMore ? "sparkle" : "hop");
          api.speak(!isMore ? "Great estimate! Now let us combine the crystals!" : "Good guess! Let us combine them and see!");
          draw();
        });
        container.querySelector("#est-more").addEventListener("click", () => {
          estimateDone = true;
          api.playSfx(isMore ? "sparkle" : "hop");
          api.speak(isMore ? "Great estimate! Now let us combine the crystals!" : "Good guess! Let us combine them and see!");
          draw();
        });
        return;
      }

      const eqLines = nums.map((n, i) => '<div class="font-display font-bold text-3xl text-right ' + (added[i] ? 'text-emerald-700' : 'text-purple-950') + '">' + (i > 0 ? '+ ' : '') + n + '</div>').join("");

      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">' +
            // Left: Crystal Chests to tap into the Tower
            '<div class="lg:col-span-2 space-y-3">' +
              '<div class="grid grid-cols-1 sm:grid-cols-' + Math.min(nums.length, 3) + ' gap-3">' +
                nums.map((n, i) =>
                  '<button type="button" class="tc-group text-left rounded-3xl border-3 p-3 transition-all ' +
                    (added[i] ? 'bg-emerald-50 border-emerald-400 opacity-60' : 'bg-white border-purple-400 shadow-md hover:scale-[1.02] tap-glow') +
                    '" data-i="' + i + '" style="min-height:96px">' +
                    '<div class="flex items-center justify-between mb-2">' +
                      '<span class="font-display font-bold text-xl text-purple-900">' + (added[i] ? '✓ In Tower' : 'Tap to Add') + '</span>' +
                      '<span class="font-display font-bold text-3xl text-purple-950">' + n + '</span>' +
                    '</div>' +
                    '<div class="flex flex-wrap gap-1.5 justify-center">' +
                      Array.from({ length: Math.floor(n / 100) }).map(() => Art.icon("chest", 36)).join("") +
                      Array.from({ length: Math.floor((n % 100) / 10) }).map(() => Art.icon("bag", 30)).join("") +
                      Array.from({ length: n % 10 }).map(() => Art.icon("crystal", 26)).join("") +
                    '</div>' +
                  '</button>'
                ).join("") +
              '</div>' +
              // Tower Core showing combined H/T/O
              '<div class="rounded-3xl bg-gradient-to-r from-violet-900 to-fuchsia-900 text-white p-4 shadow-md">' +
                '<div class="flex flex-wrap items-center justify-between gap-2 mb-2">' +
                  '<span class="font-display font-bold text-xl text-amber-200">🏰 Tower Crystal Core</span>' +
                  '<span class="font-display font-bold text-3xl">' + combinedH + 'H • ' + combinedT + 'T • ' + combinedU + 'O</span>' +
                '</div>' +
                '<div class="flex flex-wrap items-center justify-center gap-2 min-h-[64px]">' +
                  (currentTotal === 0
                    ? '<span class="text-xl font-bold text-purple-200">Tap each chest above!</span>'
                    : Array.from({ length: combinedH }).map(() => Art.icon("chest", 42)).join("") +
                      Array.from({ length: combinedT }).map(() => Art.icon("bag", 36)).join("") +
                      Array.from({ length: combinedU }).map(() => Art.icon("crystal", 32)).join("")) +
                '</div>' +
              '</div>' +
            '</div>' +
            // Right: Vertical Column Sum
            '<div class="rounded-3xl bg-white border-3 border-purple-300 p-4 flex flex-col items-center justify-center shadow-sm">' +
              '<div class="w-40 border-b-4 border-purple-900 pb-2 space-y-1">' + eqLines + '</div>' +
              '<div class="font-display font-bold text-4xl text-fuchsia-700 mt-2">' + (allAdded ? '?' : '…') + '</div>' +
            '</div>' +
          '</div>' +
          '<div id="tc-np"></div>' +
        '</div>';

      container.querySelectorAll(".tc-group").forEach((b) => b.addEventListener("click", () => addGroup(Number(b.dataset.i))));

      W.mountInlineNumPad(container.querySelector("#tc-np"), {
        cta: "Light Tower Floor ✓",
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type the total crystals on the keypad!"),
        onSubmit: (v) => {
          if (Number(v) === ans) {
            api.pass("Floor lit! " + nums.join(" + ") + " = " + ans + "!");
          } else {
            api.softWrong("Tap all chests into the Tower Core and add Hundreds, Tens, and Ones!");
          }
        }
      });

      if (!demoDone) {
        demoDone = true;
        const firstGrp = container.querySelector(".tc-group");
        if (firstGrp) setTimeout(() => api.showHandDemo(firstGrp, firstGrp, { demoKey: "w1_l1_chest" }), 500);
      }
    }
    draw();
  }

  // ---- L2: CLOVER'S ERROR DETECTIVE (Spot wrong column, unpack crystal, fix homework) ----
  function mountCloverDetective(container, q, api) {
    let foundCol = false;
    let unpacked = false;
    let demoDone = false;

    const aH = Math.floor(q.a / 100), aT = Math.floor((q.a % 100) / 10), aU = q.a % 10;
    const bH = Math.floor(q.b / 100), bT = Math.floor((q.b % 100) / 10), bU = q.b % 10;
    const wH = Math.floor(q.wrongAns / 100), wT = Math.floor((q.wrongAns % 100) / 10), wU = q.wrongAns % 10;

    function colCard(key, label, topD, botD, resD) {
      const isBad = foundCol && key === q.badCol;
      return (
        '<button type="button" class="ed-col flex flex-col items-center justify-between p-3 rounded-3xl border-3 min-w-[96px] min-h-[160px] transition-all ' +
          (isBad ? 'bg-rose-100 border-rose-500 ring-4 ring-rose-300' : 'bg-white border-purple-300 hover:border-fuchsia-400 shadow-sm') +
          '" data-col="' + key + '">' +
          '<span class="font-display font-bold text-xl text-purple-700">' + label + '</span>' +
          '<span class="font-display font-bold text-4xl text-purple-950">' + topD + '</span>' +
          '<span class="font-display font-bold text-4xl text-purple-700 border-b-4 border-purple-900 w-full text-center pb-1">− ' + botD + '</span>' +
          '<span class="font-display font-bold text-4xl ' + (isBad ? 'text-rose-600' : 'text-indigo-900') + '">' + resD + '</span>' +
        '</button>'
      );
    }

    function draw() {
      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="flex flex-wrap items-center justify-center gap-4 rounded-3xl bg-amber-50 border-3 border-amber-300 p-4">' +
            Art.icon("bunny", 64) +
            '<div class="font-display font-bold text-2xl text-amber-950">' +
              (!foundCol
                ? "Clover wrote " + q.a + " − " + q.b + " = " + q.wrongAns + ". Tap the WRONG column!"
                : "Aha! Clover messed up the " + q.badColName + " column! Now fix the answer!") +
            '</div>' +
          '</div>' +
          '<div class="flex justify-center gap-3 sm:gap-5">' +
            colCard("H", "Hundreds", aH, bH, wH) +
            colCard("T", "Tens", aT, bT, wT) +
            colCard("O", "Ones", aU, bU, wU) +
          '</div>' +
          (foundCol
            ? '<div class="space-y-4">' +
                '<div class="flex flex-wrap items-center justify-center gap-3">' +
                  '<button type="button" id="ed-unpack" class="min-h-[72px] px-6 rounded-2xl bg-violet-100 border-3 border-violet-400 font-display font-bold text-xl text-violet-950">' +
                    (unpacked ? '✓ Unpacked 10 crystals!' : '✨ Unpack a Chest or Bag to Borrow') +
                  '</button>' +
                '</div>' +
                (unpacked ? Art.renderCPAQuantity({ total: q.a, item: "crystal", title: "Total " + q.a + " (ready to subtract " + q.b + ")", tone: "purple" }) : '') +
                '<div id="ed-np"></div>' +
              '</div>'
            : '') +
        '</div>';

      container.querySelectorAll(".ed-col").forEach((b) => b.addEventListener("click", () => {
        if (foundCol) return;
        if (b.dataset.col === q.badCol) {
          foundCol = true;
          api.playSfx("sparkle");
          api.speak("Good eye! Clover forgot to regroup in the " + q.badColName + " column! Now type the right answer!");
          draw();
        } else {
          api.softWrong("Check the " + q.badColName + " column carefully!");
        }
      }));

      if (foundCol) {
        container.querySelector("#ed-unpack").addEventListener("click", () => {
          unpacked = true;
          api.playSfx("unbundle");
          api.speak("You unpacked a group to borrow!");
          draw();
        });
        W.mountInlineNumPad(container.querySelector("#ed-np"), {
          cta: "Fix Clover's Homework ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type the corrected answer!"),
          onSubmit: (v) => {
            if (Number(v) === q.rightAns) {
              api.pass("Clover is so happy! " + q.a + " − " + q.b + " = " + q.rightAns + "!");
            } else {
              api.softWrong("Remember to regroup! Try subtracting " + q.a + " − " + q.b + " in your Magic Notebook.");
            }
          }
        });
      }
      if (!demoDone && !foundCol) {
        demoDone = true;
        const cols = container.querySelectorAll(".ed-col");
        if (cols.length && api.showHandDemo) setTimeout(() => api.showHandDemo(cols[Math.min(1, cols.length - 1)], cols[Math.min(1, cols.length - 1)], { demoKey: "w1_l2_detective" }), 600);
      }
    }
    draw();
  }

  // ---- L4: STORY BAR BUILDER (HERO LEVEL — 393 Crystals in 3 Chests, 9 Bags, 3 Loose!) ----
  function mountStoryBarCPA(container, q, api) {
    // Phase 1: Move partA items into Blue Box (with live unpacking!), Phase 2: Build Bar Model + Solve!
    let remH = Math.floor(q.whole / 100);
    let remT = Math.floor((q.whole % 100) / 10);
    let remU = q.whole % 10;
    let moved = 0;
    let phase = 1; // 1 = Concrete crystals, 2 = Bar model + NumPad
    let demoDone = false;

    function remTotal() { return remH * 100 + remT * 10 + remU; }

    function moveVal(val) {
      if (moved + val > q.partA) {
        api.softWrong("That would be more than " + q.partA + "! Try unpacking a smaller group.");
        return;
      }
      if (val === 100 && remH > 0) { remH--; moved += 100; api.playSfx("crystal"); }
      else if (val === 10 && remT > 0) { remT--; moved += 10; api.playSfx("sparkle"); }
      else if (val === 1 && remU > 0) { remU--; moved += 1; api.playSfx("pop"); }
      else if (val === 1 && remT > 0) {
        remT--; remU += 9; moved += 1;
        api.playSfx("unbundle");
        api.speak("Unpacked a bag of ten!");
      } else if (val === 10 && remH > 0) {
        remH--; remT += 9; moved += 10;
        api.playSfx("unbundle");
        api.speak("Unpacked a chest of one hundred!");
      } else {
        api.softWrong("Unpack a chest or bag first!");
        return;
      }
      if (moved === q.partA) {
        api.playSfx("bundle");
        api.speak("Awesome! " + q.partA + " are in the Blue Box! Now build the bar model!");
        phase = 2;
      }
      draw();
    }

    function draw() {
      if (phase === 1) {
        const leftToMove = q.partA - moved;
        container.innerHTML =
          '<div class="space-y-4 w1-l4">' +
            // Top Boxes: Blue Box vs Pink Box
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
              '<div class="rounded-3xl bg-sky-50 border-3 border-sky-400 p-4 flex items-center justify-between shadow-sm">' +
                '<div class="flex items-center gap-3">' +
                  Art.icon("box", 52) +
                  '<div><div class="font-display font-bold text-xl text-sky-950">' + H.escapeHtml(q.boxALabel || "Blue Box") + '</div>' +
                  '<div class="font-display font-bold text-lg text-sky-700">Goal: ' + q.partA + '</div></div>' +
                '</div>' +
                '<div class="px-4 py-2 rounded-2xl bg-white border-2 border-sky-400 font-display font-bold text-3xl text-sky-950">' + moved + '</div>' +
              '</div>' +
              '<div class="rounded-3xl bg-pink-50 border-3 border-pink-400 p-4 flex items-center justify-between shadow-sm">' +
                '<div class="flex items-center gap-3">' +
                  Art.icon(q.item, 48) +
                  '<div><div class="font-display font-bold text-xl text-pink-950">' + H.escapeHtml(q.boxBLabel || "Pink Box") + '</div>' +
                  '<div class="font-display font-bold text-lg text-pink-700">Left for Pink</div></div>' +
                '</div>' +
                '<div class="px-4 py-2 rounded-2xl bg-white border-2 border-pink-400 font-display font-bold text-3xl text-pink-950">?</div>' +
              '</div>' +
            '</div>' +

            // Concrete pile of crystals (3 chests, 9 bags, 3 loose!)
            '<div class="rounded-3xl bg-purple-50/90 border-3 border-purple-300 p-4 space-y-3">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<span class="font-display font-bold text-xl text-purple-950">Tap to move ' + leftToMove + ' more into ' + H.escapeHtml(q.boxALabel || "Blue Box") + '</span>' +
                '<span class="font-display font-bold text-2xl text-purple-800">Remaining: ' + remTotal() + '</span>' +
              '</div>' +
              '<div class="flex flex-wrap items-center justify-center gap-2.5">' +
                Array.from({ length: remH }).map(() =>
                  '<button type="button" class="sb-mv min-w-[76px] min-h-[76px] rounded-2xl bg-amber-100 border-3 border-amber-500 flex flex-col items-center justify-center shadow-sm hover:scale-105" data-v="100">' +
                    Art.icon("chest", 46) +
                  '</button>'
                ).join("") +
                Array.from({ length: remT }).map(() =>
                  '<button type="button" class="sb-mv min-w-[72px] min-h-[72px] rounded-2xl bg-violet-100 border-3 border-violet-500 flex flex-col items-center justify-center shadow-sm hover:scale-105" data-v="10">' +
                    Art.icon("bag", 42) +
                  '</button>'
                ).join("") +
                Array.from({ length: remU }).map(() =>
                  '<button type="button" class="sb-mv min-w-[72px] min-h-[72px] rounded-2xl bg-white border-3 border-fuchsia-400 flex items-center justify-center shadow-sm hover:scale-105" data-v="1">' +
                    Art.icon(q.item, 42) +
                  '</button>'
                ).join("") +
              '</div>' +
              '<div class="flex flex-wrap justify-center gap-3 pt-2">' +
                '<button type="button" id="sb-unpack-t" class="min-h-[72px] px-5 rounded-2xl bg-white border-2 border-violet-400 font-display font-bold text-xl text-violet-950">✨ Open 1 Bag (10→1s)</button>' +
                '<button type="button" id="sb-skip-bar" class="min-h-[72px] px-6 rounded-2xl bg-purple-600 text-white font-display font-bold text-xl">Build Bar Model →</button>' +
              '</div>' +
            '</div>' +
          '</div>';

        container.querySelectorAll(".sb-mv").forEach((b) => b.addEventListener("click", () => moveVal(Number(b.dataset.v))));
        container.querySelector("#sb-unpack-t").addEventListener("click", () => {
          if (remT > 0) { remT--; remU += 10; api.playSfx("unbundle"); api.speak("Opened one bag into ten ones!"); draw(); }
          else if (remH > 0) { remH--; remT += 10; api.playSfx("unbundle"); api.speak("Opened one chest into ten bags!"); draw(); }
          else api.softWrong("No bags left to open!");
        });
        container.querySelector("#sb-skip-bar").addEventListener("click", () => {
          phase = 2; api.playSfx("sparkle"); draw();
        });

        if (!demoDone) {
          demoDone = true;
          const firstMv = container.querySelector(".sb-mv");
          if (firstMv) setTimeout(() => api.showHandDemo(firstMv, firstMv, { demoKey: "w1_l4_crystals" }), 500);
        }
        return;
      }

      // Phase 2: Interactive Singapore Bar Model + NumPad!
      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="flex items-center justify-between flex-wrap gap-2">' +
            '<span class="font-display font-bold text-xl text-emerald-800">✓ Step 2: Stretch the Bar Model &amp; Solve!</span>' +
            '<button type="button" id="sb-back-p1" class="min-h-[56px] px-4 rounded-2xl bg-purple-100 border-2 border-purple-300 font-display font-bold text-lg text-purple-900">← See Crystals</button>' +
          '</div>' +
          '<div id="sb-bar-host"></div>' +
        '</div>';

      container.querySelector("#sb-back-p1").addEventListener("click", () => { phase = 1; draw(); });
      W.mountBarModel(container.querySelector("#sb-bar-host"), {
        whole: q.whole,
        partA: q.partA,
        unknown: "partB",
        wholeLabel: "Total " + q.itemName,
        partALabel: q.boxALabel || "Blue Box",
        partBLabel: q.boxBLabel || "Pink Box",
        initialPct: Math.max(20, Math.min(80, Math.round((q.partA / q.whole) * 100))),
        cta: "Check Answer ✓",
        successMsg: "Brilliant Part-Whole Bar! " + q.whole + " − " + q.partA + " = " + (q.whole - q.partA) + "!"
      }, api);
    }
    draw();
  }

  // ---- L5: TWO SMART PATHS (Make a Friendly Hundred on an interactive SVG number line) ----
  function mountSmartPaths(container, q, api) {
    let moved = 0;
    let demoDone = false;
    const need = q.needToRound; // e.g., 2 to turn 498 -> 500
    const hundred = q.a + need;
    const ans = q.a + q.b;
    const maxMoved = Math.min(9, q.b);

    // Number line window: a little before q.a, past the friendly hundred by the leftover of b.
    // Zoom in around the friendly hundred so the small hops are easy to see.
    const lo = q.a - 4;
    const hi = hundred + 6;
    const X0 = 50, X1 = 750;
    const xOf = (v) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);

    function numberLineSvg() {
      const left = q.a + moved;
      const right = q.b - moved;
      const isFriendly = moved === need;
      const y = 118;
      let ticks = "";
      for (let v = lo; v <= hi; v++) {
        const x = xOf(v).toFixed(1);
        const big = v % 5 === 0 || v === q.a || v === hundred;
        ticks += '<line x1="' + x + '" y1="' + (y - (big ? 12 : 7)) + '" x2="' + x + '" y2="' + (y + (big ? 12 : 7)) + '" stroke="#6b21a8" stroke-width="' + (big ? 3 : 1.6) + '"/>';
        if (v === q.a || v === hundred || v % 10 === 0) {
          ticks += '<text x="' + x + '" y="' + (y + 40) + '" text-anchor="middle" font-size="' + (v === hundred ? 28 : 22) + '" font-weight="800" fill="' + (v === hundred ? "#047857" : "#581c87") + '" font-family="Fredoka,sans-serif">' + v + '</text>';
        }
      }
      const hx = xOf(hundred).toFixed(1);
      const ax = xOf(q.a).toFixed(1);
      const mx = xOf(left);
      // small +1 hops already made
      let hops = "";
      for (let k = 0; k < moved; k++) {
        const xa = xOf(q.a + k), xb = xOf(q.a + k + 1);
        const xm = (xa + xb) / 2;
        hops += '<path d="M' + xa.toFixed(1) + ',' + y + ' Q' + xm.toFixed(1) + ',' + (y - 46) + ' ' + xb.toFixed(1) + ',' + y + '" fill="none" stroke="#db2777" stroke-width="4" stroke-linecap="round"/>' +
          '<text x="' + xm.toFixed(1) + '" y="' + (y - 50) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#be185d" font-family="Fredoka,sans-serif">+1</text>';
      }
      // planned big jump of the leftover (shown once the hundred is made)
      let bigJump = "";
      if (isFriendly && right > 0) {
        const ex = X1 - 14;
        bigJump = '<path class="sp-bigjump" d="M' + hx + ',' + y + ' Q' + ((hundred && (xOf(hundred) + ex) / 2).toFixed(1)) + ',' + (y - 92) + ' ' + ex.toFixed(1) + ',' + y + '" fill="none" stroke="#0284c7" stroke-width="5" stroke-dasharray="10 7" stroke-linecap="round"/>' +
          '<text x="' + ((xOf(hundred) + ex) / 2).toFixed(1) + '" y="' + (y - 84) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#0369a1" font-family="Fredoka,sans-serif">+' + right + '</text>';
      }
      return (
        '<svg class="sp-line w-full" viewBox="0 0 800 176" role="img" aria-label="Number line to ' + hundred + '" style="max-height:230px">' +
          '<defs><linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#faf5ff"/><stop offset="100%" stop-color="#f3e8ff"/></linearGradient></defs>' +
          '<rect x="0" y="0" width="800" height="190" rx="24" fill="url(#sp-sky)"/>' +
          // friendly hundred tower marker
          '<rect x="' + (xOf(hundred) - 16).toFixed(1) + '" y="' + (y - 4) + '" width="32" height="4" fill="#10b981" opacity="0"/>' +
          '<g class="' + (isFriendly ? 'sp-goal-lit' : '') + '">' +
            '<line x1="' + hx + '" y1="22" x2="' + hx + '" y2="' + y + '" stroke="#10b981" stroke-width="3" stroke-dasharray="6 5"/>' +
            '<rect x="' + (xOf(hundred) - 44).toFixed(1) + '" y="4" width="88" height="34" rx="12" fill="' + (isFriendly ? "#10b981" : "#d1fae5") + '" stroke="#047857" stroke-width="2.5"/>' +
            '<text x="' + hx + '" y="29" text-anchor="middle" font-size="24" font-weight="800" fill="' + (isFriendly ? "#fff" : "#065f46") + '" font-family="Fredoka,sans-serif">🏰 ' + hundred + '</text>' +
          '</g>' +
          '<line x1="' + X0 + '" y1="' + y + '" x2="' + X1 + '" y2="' + y + '" stroke="#6b21a8" stroke-width="5" stroke-linecap="round"/>' +
          '<polygon points="' + (X1 + 4) + ',' + y + ' ' + (X1 - 10) + ',' + (y - 9) + ' ' + (X1 - 10) + ',' + (y + 9) + '" fill="#6b21a8"/>' +
          ticks + bigJump + hops +
          // start marker
          '<circle cx="' + ax + '" cy="' + y + '" r="7" fill="#c084fc" stroke="#581c87" stroke-width="2"/>' +
          // hopping crystal marker (Pip rides it)
          '<g class="sp-marker" style="transform:translateX(' + mx.toFixed(1) + 'px)">' +
            '<circle cx="0" cy="' + y + '" r="13" fill="#f0abfc" stroke="#a21caf" stroke-width="3"/>' +
            '<use href="#art-crystal" x="-14" y="' + (y - 70) + '" width="28" height="28"/>' +
            '<rect x="-34" y="' + (y - 104) + '" width="68" height="32" rx="12" fill="#7e22ce"/>' +
            '<text x="0" y="' + (y - 81) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" font-family="Fredoka,sans-serif">' + left + '</text>' +
          '</g>' +
        '</svg>'
      );
    }

    function crystalPile(n, cls) {
      // CPA: bags of 10 + loose crystals, so 67 = 6 bags and 7 loose (never a confusing "+57")
      const bags = Math.floor(n / 10), loose = n % 10;
      let s = "";
      for (let i = 0; i < bags; i++) {
        s += '<button type="button" class="sp-crystal sp-bag inline-flex flex-col items-center justify-center rounded-2xl bg-violet-100 border-3 border-violet-400 shadow-sm" style="width:72px;height:72px" aria-label="Bag of 10 crystals">' + Art.icon("bag", 40) + '<span class="font-display font-bold text-base text-violet-900 leading-none">10</span></button>';
      }
      for (let i = 0; i < loose; i++) {
        s += '<button type="button" class="sp-crystal inline-flex items-center justify-center rounded-2xl bg-white border-3 border-sky-300 shadow-sm" style="width:72px;height:72px" aria-label="Crystal">' + Art.icon("crystal-blue", 44) + '</button>';
      }
      return s;
    }

    function draw() {
      const left = q.a + moved;
      const right = q.b - moved;
      const isFriendly = moved === need;

      container.innerHTML =
        '<div class="space-y-4 sp-wrap">' +
          '<div class="rounded-3xl border-3 border-purple-200 overflow-hidden">' + numberLineSvg() + '</div>' +
          '<div class="grid grid-cols-2 gap-3">' +
            '<div class="rounded-3xl p-3 border-3 text-center transition-all ' + (isFriendly ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-200' : 'bg-purple-50 border-purple-300') + '">' +
              '<div class="font-display font-bold text-xl text-purple-800 flex items-center justify-center gap-2">' + Art.icon("crystal", 32) + 'First Pile</div>' +
              '<div class="font-display font-bold text-5xl text-purple-950">' + left + '</div>' +
              (isFriendly ? '<div class="font-display font-bold text-xl text-emerald-700">✨ Friendly Hundred!</div>' : '<div class="font-display font-bold text-xl text-purple-700">Needs ' + (need - moved > 0 ? need - moved : 0) + ' to make ' + hundred + '</div>') +
            '</div>' +
            '<div id="sp-second" class="rounded-3xl p-3 border-3 bg-sky-50 border-sky-300 text-center">' +
              '<div class="font-display font-bold text-xl text-sky-900 flex items-center justify-center gap-2">' + Art.icon("crystal-blue", 32) + 'Second Pile</div>' +
              '<div class="font-display font-bold text-5xl text-sky-950">' + right + '</div>' +
              '<div class="flex flex-wrap justify-center gap-1.5 mt-1">' + crystalPile(right, "") + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center items-center gap-3">' +
            '<button type="button" id="sp-move" class="btn-magic min-h-[72px] px-7 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-2xl">⬅ Move 1 Crystal</button>' +
            '<button type="button" id="sp-undo" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Undo</button>' +
          '</div>' +
          '<div class="text-center font-display font-bold text-3xl text-purple-950 bg-white border-2 border-purple-200 rounded-2xl py-2">' +
            left + ' + ' + right + ' = ?' +
          '</div>' +
          '<div id="sp-np"></div>' +
        '</div>';

      function moveOne() {
        if (moved < maxMoved) {
          moved++;
          api.playSfx(moved === need ? "bundle" : "hop");
          if (moved === need) api.speak("Woohoo! You reached " + hundred + "! Now jump " + (q.b - need) + " more!");
          draw();
        } else {
          api.softWrong("That pile has no more crystals to give!");
        }
      }
      container.querySelector("#sp-move").addEventListener("click", moveOne);
      container.querySelectorAll(".sp-crystal").forEach((c) => c.addEventListener("click", moveOne));
      container.querySelector("#sp-undo").addEventListener("click", () => { if (moved > 0) { moved--; api.playSfx("pop"); draw(); } });

      W.mountInlineNumPad(container.querySelector("#sp-np"), {
        cta: "Check Path ✓",
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type the sum on the keypad!"),
        onSubmit: (v) => {
          if (Number(v) === ans) {
            api.pass("You made a friendly hundred! " + hundred + " + " + (q.b - need) + " = " + ans + "!");
          } else {
            api.softWrong("Move " + need + " crystals to make " + hundred + ", then add " + (q.b - need) + "!");
          }
        }
      });

      if (!demoDone) {
        demoDone = true;
        const c = container.querySelector(".sp-crystal");
        const mk = container.querySelector(".sp-marker");
        if (c && api.showHandDemo) setTimeout(() => api.showHandDemo(c, mk || c, { demoKey: "w1_l5_numberline" }), 600);
      }
    }
    draw();
  }

  // ---- L6: PORTAL CHAIN (Swiss Inverse Function Machines) — crystal chests travel through animated portals ----
  function mountPortalChain(container, q, api) {
    // start -> op1 -> mid -> op2 -> end. Amalia flips op2 first to find mid, then flips op1 to find start!
    let step = 1; // 1 = flip & solve op2 -> mid, 2 = flip & solve op1 -> start
    let flipped2 = false;
    let flipped1 = false;
    let demoDone = false;

    function invOp(op) {
      return (op.sign === "+" ? "− " : "+ ") + op.val;
    }

    // Mini CPA pile: chests of 100, bags of 10, loose crystals (max drawn per kind keeps it compact)
    function pile(n, scale) {
      if (n === null || n === undefined) {
        return '<div class="pc-unknown flex items-center justify-center" style="min-height:64px">' + Art.icon("chest", 44, "opacity-40") + '</div>';
      }
      const h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), u = n % 10;
      const sz = scale || 30;
      let s = '<div class="flex flex-wrap items-end justify-center gap-0.5" style="min-height:64px">';
      for (let i = 0; i < Math.min(h, 6); i++) s += Art.icon("chest", sz + 6);
      for (let i = 0; i < Math.min(t, 9); i++) s += Art.icon("bag", sz);
      for (let i = 0; i < Math.min(u, 9); i++) s += Art.icon("crystal", sz - 6);
      s += '</div>';
      return s;
    }

    function portalSvg(which, flipped, active, op) {
      const label = flipped ? invOp(op) : op.sign + " " + op.val;
      return (
        '<button type="button" id="pc-p' + which + '" class="pc-portal relative flex flex-col items-center justify-center ' + (active && !flipped ? 'pc-active' : '') + '" aria-label="Portal ' + which + '" style="width:124px;min-height:124px;background:transparent;border:0">' +
          '<svg viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">' +
            '<defs><radialGradient id="pc-g' + which + '" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fdf4ff"/><stop offset="45%" stop-color="' + (flipped ? '#f0abfc' : '#c084fc') + '"/><stop offset="100%" stop-color="' + (flipped ? '#be185d' : '#6b21a8') + '"/></radialGradient></defs>' +
            '<circle cx="60" cy="60" r="54" fill="url(#pc-g' + which + ')" stroke="#fde68a" stroke-width="5"/>' +
            '<g class="pc-swirl ' + (flipped ? 'pc-swirl-rev' : '') + '" style="transform-origin:60px 60px">' +
              '<path d="M60,16 A44,44 0 0,1 104,60" fill="none" stroke="#fdf4ff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>' +
              '<path d="M60,104 A44,44 0 0,1 16,60" fill="none" stroke="#fdf4ff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>' +
              '<path d="M60,30 A30,30 0 0,1 90,60" fill="none" stroke="#fbcfe8" stroke-width="4" stroke-linecap="round" opacity="0.8"/>' +
              '<path d="M60,90 A30,30 0 0,1 30,60" fill="none" stroke="#fbcfe8" stroke-width="4" stroke-linecap="round" opacity="0.8"/>' +
            '</g>' +
            '<circle cx="60" cy="60" r="25" fill="#ffffff" opacity="0.92"/>' +
          '</svg>' +
          '<span class="absolute font-display font-bold text-2xl ' + (flipped ? 'text-pink-700' : 'text-purple-950') + '" style="top:50%;left:50%;transform:translate(-50%,-50%)">' + label + '</span>' +
          '<span class="font-display font-bold text-xl text-purple-900 -mt-1">Portal ' + which + (flipped ? ' ↺' : '') + '</span>' +
        '</button>'
      );
    }

    function station(title, value, tone, extraCls) {
      const tones = {
        purple: "bg-purple-50 border-purple-300",
        amber: "bg-amber-50 border-amber-400",
        emerald: "bg-emerald-50 border-emerald-400",
        sky: "bg-sky-50 border-sky-400"
      };
      return (
        '<div class="pc-station flex flex-col items-center rounded-3xl border-3 p-2 ' + tones[tone] + ' ' + (extraCls || '') + '" style="min-width:128px;flex:1 1 128px;max-width:190px">' +
          '<div class="font-display font-bold text-xl text-purple-800">' + title + '</div>' +
          pile(value) +
          '<div class="font-display font-bold text-3xl text-purple-950">' + (value === null ? '?' : value) + '</div>' +
        '</div>'
      );
    }

    function draw() {
      const startKnown = false;
      const midKnown = step === 2;
      // travelling chests: animate out of the portal that was just solved
      const travel = (step === 2 && flipped2) || (step === 2 && flipped1);
      container.innerHTML =
        '<div class="space-y-4 pc-wrap">' +
          '<div class="pc-track flex flex-wrap items-center justify-center gap-2 rounded-3xl p-3 border-3 border-purple-200" style="background:radial-gradient(circle at 50% 40%, #faf5ff 0%, #ede9fe 100%)">' +
            station("Start", null, step === 2 && flipped1 ? "amber" : "purple") +
            portalSvg(1, flipped1, step === 2, q.op1) +
            station("Middle", midKnown ? q.mid : null, midKnown ? "emerald" : "amber", midKnown ? "pc-arrive" : "") +
            portalSvg(2, flipped2, step === 1, q.op2) +
            station("End", q.end, "sky") +
          '</div>' +
          (flipped2 || flipped1
            ? '<div class="pc-emerge flex items-center justify-center gap-3 rounded-2xl bg-fuchsia-50 border-2 border-fuchsia-300 p-2">' +
                '<span class="pc-fly inline-flex">' + Art.icon("chest", 40) + Art.icon("bag", 34) + Art.icon("crystal", 30) + '</span>' +
                '<span class="font-display font-bold text-xl text-fuchsia-900">' +
                  (step === 1 ? 'Crystals come back out of Portal 2!' : (flipped1 ? 'Crystals come back out of Portal 1!' : 'Middle found! Now go back through Portal 1.')) +
                '</span>' +
              '</div>'
            : '') +
          '<div class="text-center font-display font-bold text-2xl text-purple-900">' +
            (step === 1
              ? (!flipped2 ? "Tap Portal 2 to flip its spell backwards!" : "Undo Portal 2: " + q.end + " " + invOp(q.op2) + " = ?")
              : (!flipped1 ? "Now tap Portal 1 to flip its spell backwards!" : "Undo Portal 1: " + q.mid + " " + invOp(q.op1) + " = ?")) +
          '</div>' +
          ((step === 1 && flipped2) || (step === 2 && flipped1) ? '<div id="pc-np"></div>' : '') +
        '</div>';

      container.querySelector("#pc-p2").addEventListener("click", () => {
        if (step === 1 && !flipped2) {
          flipped2 = true;
          api.playSfx("sparkle");
          api.speak("Portal flipped! Now solve " + q.end + " " + invOp(q.op2) + "!");
          draw();
        }
      });
      container.querySelector("#pc-p1").addEventListener("click", () => {
        if (step === 2 && !flipped1) {
          flipped1 = true;
          api.playSfx("sparkle");
          api.speak("Portal flipped! Now solve " + q.mid + " " + invOp(q.op1) + "!");
          draw();
        }
      });

      const npHost = container.querySelector("#pc-np");
      if (npHost) {
        W.mountInlineNumPad(npHost, {
          cta: step === 1 ? "Unlock Middle ✓" : "Unlock Start ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type the number on the keypad!"),
          onSubmit: (v) => {
            if (step === 1) {
              if (Number(v) === q.mid) {
                step = 2;
                api.playSfx("bundle");
                api.speak("Yes! Middle is " + q.mid + "! Now flip Portal 1!");
                draw();
              } else api.softWrong("Compute " + q.end + " " + invOp(q.op2) + "!");
            } else {
              if (Number(v) === q.start) {
                api.pass("Portal solved backwards! You started with " + q.start + " crystals!");
              } else api.softWrong("Compute " + q.mid + " " + invOp(q.op1) + "!");
            }
          }
        });
      }

      if (!demoDone) {
        demoDone = true;
        const p2 = container.querySelector("#pc-p2");
        if (p2 && api.showHandDemo) setTimeout(() => api.showHandDemo(p2, p2, { demoKey: "w1_l6_portal" }), 600);
      }
    }
    draw();
  }

  // ---- L7: TWO-STEP KINGDOM TALE (Royal Library Two-Moment Story) ----
  function mountTwoStepLibrary(container, q, api) {
    let moment = 1; // 1 = delivery arrives (a + b = mid), 2 = fairies borrow (mid - c = ans)
    let crateOpened = false;

    function draw() {
      container.innerHTML =
        '<div class="space-y-4">' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
            Art.renderCPAQuantity({ total: moment === 1 ? q.a : q.mid, item: q.item, title: moment === 1 ? "On Shelf" : "After Delivery", tone: "purple" }) +
            (moment === 1
              ? '<button type="button" id="ts-crate" class="rounded-3xl border-3 p-4 flex flex-col items-center justify-center gap-2 transition-all ' +
                  (crateOpened ? 'bg-emerald-50 border-emerald-400' : 'bg-amber-50 border-amber-400 tap-glow') + '">' +
                  Art.icon("box", 60) +
                  '<div class="font-display font-bold text-2xl text-amber-950">' + (crateOpened ? '✓ +' + q.b + ' Added!' : 'Tap Delivery Crate (+' + q.b + ')') + '</div>' +
                '</button>'
              : Art.renderCPAQuantity({ total: q.c, item: q.item, title: "Fairies Borrow (−" + q.c + ")", tone: "pink" })) +
          '</div>' +
          '<div class="rounded-2xl bg-white border-2 border-purple-200 p-3 text-center font-display font-bold text-3xl text-purple-950">' +
            (moment === 1 ? "Step 1: " + q.a + " + " + q.b + " = ?" : "Step 2: " + q.mid + " − " + q.c + " = ?") +
          '</div>' +
          (moment === 1 && !crateOpened ? '' : '<div id="ts-np"></div>') +
        '</div>';

      const crateBtn = container.querySelector("#ts-crate");
      if (crateBtn && !crateOpened) {
        crateBtn.addEventListener("click", () => {
          crateOpened = true;
          api.playSfx("sparkle");
          api.speak("Delivery opened! First add " + q.a + " plus " + q.b + "!");
          draw();
        });
      }

      const npHost = container.querySelector("#ts-np");
      if (npHost) {
        W.mountInlineNumPad(npHost, {
          cta: moment === 1 ? "Finish Step 1 ✓" : "Finish Step 2 ✓",
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type your answer on the keypad!"),
          onSubmit: (v) => {
            if (moment === 1) {
              if (Number(v) === q.mid) {
                moment = 2;
                api.playSfx("bundle");
                api.speak("Step 1 done! Now subtract " + q.c + "!");
                draw();
              } else api.softWrong("Add " + q.a + " + " + q.b + " first!");
            } else {
              if (Number(v) === q.ans) {
                api.pass("Two-step master! " + q.mid + " − " + q.c + " = " + q.ans + "!");
              } else api.softWrong("Now subtract " + q.c + " from " + q.mid + "!");
            }
          }
        });
      }
    }
    draw();
  }

  // ---- L8 BOSS: CRYSTAL GUARDIAN BRIDGE TO 1,000 ----
  function mountGuardianBridge(container, q, api) {
    const picked = [];
    const target = q.target || 1000;
    const prevCombo = q.forbidCombo || null; // for "find a SECOND way" rounds

    function sum() { return picked.reduce((s, idx) => s + q.stones[idx], 0); }

    function draw() {
      const total = sum();
      const pct = Math.min(100, Math.round((total / target) * 100));
      const over = total > target;

      container.innerHTML =
        '<div class="space-y-4">' +
          // Illustrated Crystal Bridge Meter
          '<div class="rounded-3xl bg-gradient-to-b from-indigo-950 to-purple-900 p-5 text-white shadow-lg space-y-3">' +
            '<div class="flex items-center justify-between flex-wrap gap-2">' +
              '<span class="font-display font-bold text-2xl text-amber-300">🌉 Crystal Bridge</span>' +
              '<span class="font-display font-bold text-3xl ' + (total === target ? 'text-emerald-300' : over ? 'text-rose-300' : 'text-white') + '">' + total + ' / ' + target + '</span>' +
            '</div>' +
            '<div class="h-10 rounded-2xl bg-white/15 border-2 border-white/30 overflow-hidden flex">' +
              picked.map((idx) => {
                const w = Math.min(100, (q.stones[idx] / target) * 100);
                return '<div class="h-full bg-gradient-to-r from-fuchsia-400 to-amber-300 border-r-2 border-purple-950 flex items-center justify-center font-display font-bold text-xl text-purple-950" style="width:' + w + '%">' + q.stones[idx] + '</div>';
              }).join("") +
            '</div>' +
            '<div class="font-display font-bold text-2xl text-center text-purple-100">' +
              (picked.length ? picked.map((idx) => q.stones[idx]).join(" + ") + " = " + total : "Tap crystal stones to build the bridge to " + target + "!") +
            '</div>' +
          '</div>' +
          // Crystal Stones
          '<div class="flex flex-wrap justify-center gap-3">' +
            q.stones.map((val, idx) => {
              const isUsed = picked.includes(idx);
              return (
                '<button type="button" class="gb-stone min-w-[96px] min-h-[76px] px-5 py-3 rounded-2xl border-3 font-display font-bold text-3xl flex items-center gap-2 transition-transform ' +
                  (isUsed ? 'bg-amber-200 border-amber-500 text-amber-950 scale-95 ring-4 ring-amber-300' : 'bg-white border-purple-300 text-purple-950 shadow-sm hover:scale-105') +
                  '" data-idx="' + idx + '">' +
                  Art.icon("crystal", 32) + '<span>' + val + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>' +
          '<div class="flex justify-center gap-3">' +
            '<button type="button" id="gb-clear" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl">↺ Clear Bridge</button>' +
            '<button type="button" id="gb-check" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">Complete Bridge ✓</button>' +
          '</div>' +
        '</div>';

      container.querySelectorAll(".gb-stone").forEach((b) => b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const pos = picked.indexOf(idx);
        if (pos >= 0) picked.splice(pos, 1);
        else picked.push(idx);
        api.playSfx(pos >= 0 ? "pop" : "crystal");
        draw();
      }));

      container.querySelector("#gb-clear").addEventListener("click", () => { picked.length = 0; api.playSfx("pop"); draw(); });
      container.querySelector("#gb-check").addEventListener("click", () => {
        const totalNow = sum();
        if (totalNow === target) {
          const sig = picked.map((i) => q.stones[i]).sort((a, b) => a - b).join("+");
          if (prevCombo && sig === prevCombo) {
            api.softWrong("You already used that combination! Find a DIFFERENT way to make " + target + "!");
          } else {
            api.pass("Bridge complete! " + picked.map((i) => q.stones[i]).join(" + ") + " = " + target + "!");
          }
        } else if (totalNow < target) {
          api.softWrong("Your bridge is " + totalNow + ". You need " + (target - totalNow) + " more to reach " + target + "!");
        } else {
          api.softWrong("Your bridge is " + totalNow + " — that is " + (totalNow - target) + " too much! Tap a stone to remove it.");
        }
      });
    }
    if (!container.dataset.demoDone) {
      container.dataset.demoDone = "1";
      const st = container.querySelector(".gb-stone");
      const bridge = container.querySelector(".h-10");
      if (st && api.showHandDemo) setTimeout(() => api.showHandDemo(st, bridge || st, { demoKey: "w1_l8_bridge" }), 600);
    }
    draw();
  }

  global.AMALIA_WORLD_WIDGETS = global.AMALIA_WORLD_WIDGETS || {};
  global.AMALIA_WORLD_WIDGETS.w1 = {
    mountTowerCombiner,
    mountCloverDetective,
    mountStoryBarCPA,
    mountSmartPaths,
    mountPortalChain,
    mountTwoStepLibrary,
    mountGuardianBridge
  };
})(window);
