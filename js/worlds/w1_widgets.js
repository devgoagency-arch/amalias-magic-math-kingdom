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
          '<div class="space-y-4">' +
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

  // ---- L5: TWO SMART PATHS (Make a Friendly Hundred + Neriage Strategy Compare) ----
  function mountSmartPaths(container, q, api) {
    let moved = 0;
    const need = q.needToRound; // e.g., 2 to turn 498 -> 500

    function draw() {
      const left = q.a + moved;
      const right = q.b - moved;
      const isFriendly = moved === need;

      container.innerHTML =
        '<div class="space-y-5">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
            '<div class="rounded-3xl p-4 border-3 text-center transition-all ' + (isFriendly ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-200' : 'bg-purple-50 border-purple-300') + '">' +
              '<div class="font-display font-bold text-xl text-purple-800 flex items-center justify-center gap-2">' + Art.icon("chest", 34) + 'First Pile</div>' +
              '<div class="font-display font-bold text-5xl text-purple-950 my-2">' + left + '</div>' +
              (isFriendly ? '<div class="font-display font-bold text-xl text-emerald-700">✨ Friendly Hundred!</div>' : '<div class="font-display font-bold text-lg text-purple-600">Almost ' + (q.a + need) + '!</div>') +
            '</div>' +
            '<div class="rounded-3xl p-4 border-3 bg-sky-50 border-sky-300 text-center">' +
              '<div class="font-display font-bold text-xl text-sky-900 flex items-center justify-center gap-2">' + Art.icon("crystal-blue", 34) + 'Second Pile</div>' +
              '<div class="font-display font-bold text-5xl text-sky-950 my-2">' + right + '</div>' +
              '<div class="font-display font-bold text-lg text-sky-700">Gave ' + moved + ' crystal' + (moved === 1 ? '' : 's') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap justify-center gap-3">' +
            '<button type="button" id="sp-move" class="btn-magic min-h-[72px] px-7 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-2xl">⬅ Move 1 Crystal</button>' +
            '<button type="button" id="sp-undo" class="min-h-[72px] px-6 rounded-2xl bg-slate-100 border-2 border-slate-300 font-display font-bold text-xl text-slate-800">↺ Undo</button>' +
          '</div>' +
          '<div class="text-center font-display font-bold text-3xl text-purple-950 bg-white border-2 border-purple-200 rounded-2xl py-3">' +
            left + ' + ' + right + ' = ?' +
          '</div>' +
          '<div id="sp-np"></div>' +
        '</div>';

      container.querySelector("#sp-move").addEventListener("click", () => {
        if (moved < Math.min(9, q.b)) {
          moved++;
          api.playSfx(moved === need ? "bundle" : "crystal");
          if (moved === need) api.speak("Woohoo! You made " + (q.a + need) + "! Now adding is super easy!");
          draw();
        }
      });
      container.querySelector("#sp-undo").addEventListener("click", () => { if (moved > 0) { moved--; api.playSfx("pop"); draw(); } });

      W.mountInlineNumPad(container.querySelector("#sp-np"), {
        cta: "Check Path ✓",
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type the sum on the keypad!"),
        onSubmit: (v) => {
          if (Number(v) === q.a + q.b) {
            api.pass("You made a friendly hundred! " + (q.a + need) + " + " + (q.b - need) + " = " + (q.a + q.b) + "!");
          } else {
            api.softWrong("Move " + need + " crystals to make " + (q.a + need) + ", then add " + (q.b - need) + "!");
          }
        }
      });
    }
    draw();
  }

  // ---- L6: PORTAL CHAIN (Swiss Inverse Function Machines) ----
  function mountPortalChain(container, q, api) {
    // start -> op1 -> mid -> op2 -> end. Amalia flips op2 first to find mid, then flips op1 to find start!
    let step = 1; // 1 = flip & solve op2 -> mid, 2 = flip & solve op1 -> start
    let flipped2 = false;
    let flipped1 = false;

    function invOp(op) {
      return (op.sign === "+" ? "− " : "+ ") + op.val;
    }

    function draw() {
      container.innerHTML =
        '<div class="space-y-5">' +
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<div class="min-w-[96px] min-h-[84px] px-4 rounded-3xl border-3 flex flex-col items-center justify-center ' + (step === 2 ? 'bg-amber-100 border-amber-500 tap-glow' : 'bg-purple-50 border-purple-300') + '">' +
              '<span class="text-base font-extrabold text-purple-700 flex items-center gap-1">' + Art.icon("crystal-pink", 24) + 'Start</span>' +
              '<span class="font-display font-bold text-3xl text-purple-950">?</span>' +
            '</div>' +
            '<button type="button" id="pc-p1" class="min-w-[116px] min-h-[84px] px-4 rounded-3xl border-3 font-display font-bold text-2xl transition-all ' +
              (flipped1 ? 'bg-fuchsia-600 text-white border-fuchsia-800' : step === 2 ? 'bg-violet-100 border-violet-500 text-violet-950 tap-glow' : 'bg-slate-100 border-slate-300 text-slate-600') + '">' +
              (flipped1 ? '🌀 ' + invOp(q.op1) : '🌀 ' + q.op1.sign + ' ' + q.op1.val) +
            '</button>' +
            '<div class="min-w-[96px] min-h-[84px] px-4 rounded-3xl border-3 flex flex-col items-center justify-center ' + (step === 1 ? 'bg-amber-100 border-amber-500' : 'bg-emerald-50 border-emerald-500') + '">' +
              '<span class="text-base font-extrabold text-purple-700">Middle</span>' +
              '<span class="font-display font-bold text-3xl text-purple-950">' + (step === 1 ? '?' : q.mid) + '</span>' +
            '</div>' +
            '<button type="button" id="pc-p2" class="min-w-[116px] min-h-[84px] px-4 rounded-3xl border-3 font-display font-bold text-2xl transition-all ' +
              (flipped2 ? 'bg-fuchsia-600 text-white border-fuchsia-800' : step === 1 ? 'bg-violet-100 border-violet-500 text-violet-950 tap-glow' : 'bg-emerald-100 border-emerald-400 text-emerald-900') + '">' +
              (flipped2 ? '🌀 ' + invOp(q.op2) : '🌀 ' + q.op2.sign + ' ' + q.op2.val) +
            '</button>' +
            '<div class="min-w-[96px] min-h-[84px] px-4 rounded-3xl border-3 bg-sky-50 border-sky-400 flex flex-col items-center justify-center">' +
              '<span class="text-base font-extrabold text-sky-700 flex items-center gap-1">' + Art.icon("crystal", 24) + 'End</span>' +
              '<span class="font-display font-bold text-3xl text-sky-950">' + q.end + '</span>' +
            '</div>' +
          '</div>' +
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
