/* World 3: Fairy Logic Grove (logic) — 8 Real Interactive CPA Mechanics (v16) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;

  function genLevel(level) {
    switch (level) {
      case 1: return genL1Balance();
      case 2: return genL2NumberWall();
      case 3: return genL3FrogLine();
      case 4: return genL4PartWholeTree();
      case 5: return genL5RuleMachine();
      case 6: return genL6SteppingStones();
      case 7: return genL7SpotPattern();
      case 8: return genL8FairyQueenBoss();
      default: return genL1Balance();
    }
  }

  // L1: Real Tilting Balance Scale with Weights!
  function genL1Balance() {
    const leftTotal = H.pick([300, 400, 500, 600, 750]);
    const rightBase = H.pick([150, 200, 250, 350]).valueOf();
    const base = rightBase < leftTotal ? rightBase : 100;
    const ans = leftTotal - base;
    return {
      sig: "w3l1-" + leftTotal + "-" + base,
      badge: "Fairy Balance Scale ⚖️",
      prompt: "Add weights until the scale is level!",
      spoken: "Add weights to " + base + " until it balances " + leftTotal + "!",
      interactionType: "custom",
      answer: String(ans),
      leftTotal: leftTotal,
      rightBase: base,
      weights: [200, 100, 50, 10],
      unit: "",
      hints: [
        "Both pans must equal " + leftTotal + ".",
        leftTotal + " − " + base + " = " + ans + "!"
      ],
      mount: function (el, q, api) { W.mountWeightScale(el, q, api); }
    };
  }

  // L2: Swiss Number Brick Wall + Big NumPad!
  function genL2NumberWall() {
    const botL = H.randInt(25, 130), botM = H.randInt(25, 130), botR = H.randInt(25, 130);
    const midL = botL + botM, midR = botM + botR, top = midL + midR;
    const missing = H.pick(["top", "midL", "midR", "botL", "botR"]);
    const wall = { top, midL, midR, botL, botM, botR, missing };
    const ans = wall[missing];
    function brick(k, v) {
      const m = k === missing;
      return '<div class="w-24 sm:w-28 h-14 rounded-xl border-3 flex items-center justify-center font-display text-3xl font-bold ' + (m ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800 tap-glow' : 'bg-white border-fuchsia-300 text-purple-950 shadow-sm') + '">' + (m ? '?' : v) + '</div>';
    }
    return {
      sig: "w3l2-" + botL + "-" + botM + "-" + botR + "-" + missing,
      badge: "Number Brick Wall 🧱",
      prompt: "Each brick = sum of the two below! Type ?",
      spoken: "Each brick equals the two bricks below added together. Type the missing brick!",
      interactionType: "custom",
      answer: String(ans),
      visualHtml:
        '<div class="flex flex-col items-center gap-1.5 my-2">' +
          '<div class="flex gap-1.5">' + brick("top", top) + '</div>' +
          '<div class="flex gap-1.5">' + brick("midL", midL) + brick("midR", midR) + '</div>' +
          '<div class="flex gap-1.5">' + brick("botL", botL) + brick("botM", botM) + brick("botR", botR) + '</div>' +
        '</div>',
      hints: [
        "Left brick + Right brick = Brick directly above!",
        "The missing brick is " + ans + "!"
      ],
      mount: function (el, q, api) { W.mountNumPad(el, q, api); }
    };
  }

  function genL3FrogLine() {
    const forward = Math.random() < 0.6;
    const start = forward ? H.randInt(120, 380) : H.randInt(450, 790);
    const delta = H.randInt(112, 265);
    const target = forward ? start + delta : start - delta;
    return {
      sig: "w3l3-" + start + "-" + target,
      badge: "Jumping Frog 🐸",
      prompt: "Hop the frog from " + start + " to " + target + "!",
      spoken: "Hop the frog from " + start + " to " + target + "!",
      interactionType: "custom",
      answer: String(target),
      start: start, target: target, dir: forward ? 1 : -1,
      minLine: Math.min(start, target) - 20, maxLine: Math.max(start, target) + 20,
      hints: ["Use 100-jumps first, then 10s, then 1s!", "Distance = " + delta + "."],
      mount: function (el, q, api) { W.mountNumberLineFrog(el, q, api); }
    };
  }

  // L4: Part-Whole Tree + Big NumPad!
  function genL4PartWholeTree() {
    const p1 = H.randInt(85, 320), p2 = H.randInt(75, 290), whole = p1 + p2;
    const missTop = Math.random() < 0.4;
    const ans = missTop ? whole : p2;
    return {
      sig: "w3l4-" + p1 + "-" + p2 + "-" + (missTop ? "t" : "p"),
      badge: "Part-Whole Tree 🌳",
      prompt: "Type the missing number in the tree!",
      spoken: missTop ? p1 + " and " + p2 + " make what whole?" : "Whole is " + whole + ", one part is " + p1 + ". Type the other part!",
      interactionType: "custom",
      answer: String(ans),
      visualHtml:
        '<div class="flex flex-col items-center gap-2 my-2 font-display font-bold">' +
          '<div class="w-24 h-24 rounded-full border-4 flex items-center justify-center text-3xl ' + (missTop ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800 tap-glow' : 'bg-emerald-100 border-emerald-500 text-emerald-950') + '">' + (missTop ? '?' : whole) + '</div>' +
          '<div class="text-emerald-500 text-2xl">↙ &nbsp;&nbsp;&nbsp;&nbsp; ↘</div>' +
          '<div class="flex gap-6">' +
            '<div class="w-20 h-20 rounded-full bg-fuchsia-100 border-3 border-fuchsia-400 flex items-center justify-center text-3xl text-fuchsia-950">' + p1 + '</div>' +
            '<div class="w-20 h-20 rounded-full border-3 flex items-center justify-center text-3xl ' + (!missTop ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800 tap-glow' : 'bg-sky-100 border-sky-400 text-sky-950') + '">' + (!missTop ? '?' : p2) + '</div>' +
          '</div>' +
        '</div>',
      hints: [
        missTop ? "Add both parts: " + p1 + " + " + p2 + "." : "Subtract: " + whole + " − " + p1 + ".",
        "Answer = " + ans + "!"
      ],
      mount: function (el, q, api) { W.mountNumPad(el, q, api); }
    };
  }

  // L5: Magic Rule Machine + Big NumPad!
  function genL5RuleMachine() {
    const rule = H.pick([15, 25, 30, 50, -15, -20, -30, 7, -7]);
    const in1 = H.randInt(110, 320), in2 = in1 + H.randInt(20, 60), in3 = in2 + H.randInt(20, 60);
    const reverse = Math.random() < 0.4;
    const out3 = in3 + rule;
    const ans = reverse ? in3 : out3;
    return {
      sig: "w3l5-" + rule + "-" + in3 + "-" + (reverse ? "r" : "f"),
      badge: "Magic Rule Machine ⚙️",
      prompt: reverse ? "Run the machine BACKWARD and type ?" : "Find the rule and type the OUT number!",
      spoken: "Discover the machine rule and type the missing number!",
      interactionType: "custom",
      answer: String(ans),
      visualHtml:
        '<div class="max-w-sm mx-auto bg-white rounded-3xl border-2 border-fuchsia-300 overflow-hidden shadow-sm">' +
          '<div class="grid grid-cols-2 bg-fuchsia-600 text-white font-display font-bold py-2 text-center text-xl"><span>IN ➡️</span><span>OUT ✨</span></div>' +
          '<div class="grid grid-cols-2 py-2 text-center font-display text-2xl font-bold border-b border-fuchsia-100"><span>' + in1 + '</span><span>' + (in1 + rule) + '</span></div>' +
          '<div class="grid grid-cols-2 py-2 text-center font-display text-2xl font-bold border-b border-fuchsia-100"><span>' + in2 + '</span><span>' + (in2 + rule) + '</span></div>' +
          '<div class="grid grid-cols-2 py-2 text-center font-display text-2xl font-bold bg-amber-50"><span>' + (reverse ? '?' : in3) + '</span><span>' + (reverse ? out3 : '?') + '</span></div>' +
        '</div>',
      hints: [
        "The secret rule is " + (rule > 0 ? "+" + rule : rule) + "!",
        "The missing number is " + ans + "!"
      ],
      mount: function (el, q, api) { W.mountNumPad(el, q, api); }
    };
  }

  // L6: Stepping Stones + Big NumPad!
  function genL6SteppingStones() {
    const base = H.pick([199, 299, 399, 499, 599, 699, 799, 899, H.randInt(140, 880)]);
    const mode = H.pick(["before", "after", "between"]);
    const ans = mode === "before" ? base - 1 : mode === "after" ? base + 1 : base;
    const stones = mode === "before" ? ["?", String(base), String(base + 1)] : mode === "after" ? [String(base - 1), String(base), "?"] : [String(base - 1), "?", String(base + 1)];
    return {
      sig: "w3l6-" + base + "-" + mode,
      badge: "Stepping Stones 🪨",
      prompt: "Type the missing stone number!",
      spoken: "Type the 3-digit number that belongs on the missing stone!",
      interactionType: "custom",
      answer: String(ans),
      visualHtml:
        '<div class="flex justify-center items-center gap-3 my-3 font-display font-bold text-3xl">' +
          stones.map((s) => '<div class="w-24 h-20 rounded-full border-3 flex items-center justify-center ' + (s === '?' ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800 tap-glow' : 'bg-white border-fuchsia-300 text-purple-950') + '">' + s + '</div>').join('<span class="text-fuchsia-400">→</span>') +
        '</div>',
      hints: ["Count forward or backward by 1!", "The missing stone is " + ans + "!"],
      mount: function (el, q, api) { W.mountNumPad(el, q, api); }
    };
  }

  // L7: Spot the Pattern + Big NumPad!
  function genL7SpotPattern() {
    const start = H.randInt(115, 425), add = H.pick([11, 12, 15, 19, 21]);
    const r1 = start + add, r2 = start + 10 + add, r3 = start + 20 + add, r4 = start + 30 + add;
    return {
      sig: "w3l7-" + start + "-" + add,
      badge: "Spot the Pattern 🔍",
      prompt: "Use the pattern to type the 4th answer!",
      spoken: "Look at how each row grows by 10, then type the fourth answer!",
      interactionType: "custom",
      answer: String(r4),
      visualHtml:
        '<div class="max-w-xs mx-auto bg-white rounded-3xl border-2 border-fuchsia-200 p-4 font-display text-2xl font-bold text-purple-950 space-y-1 text-center">' +
          '<div>' + start + ' + ' + add + ' = <span class="text-emerald-600">' + r1 + '</span></div>' +
          '<div>' + (start + 10) + ' + ' + add + ' = <span class="text-emerald-600">' + r2 + '</span></div>' +
          '<div>' + (start + 20) + ' + ' + add + ' = <span class="text-emerald-600">' + r3 + '</span></div>' +
          '<div class="text-amber-700 bg-amber-50 rounded-xl py-1">' + (start + 30) + ' + ' + add + ' = ?</div>' +
        '</div>',
      hints: ["Each answer grows by +10!", r3 + " + 10 = " + r4 + "!"],
      mount: function (el, q, api) { W.mountNumPad(el, q, api); }
    };
  }

  // L8: Boss — Fairy Queen (Produce ANY valid number between low & high that is EVEN/ODD!)
  function genL8FairyQueenBoss() {
    const low = H.randInt(200, 600), high = low + 40;
    const wantEven = Math.random() < 0.5;
    const sample = low + (wantEven ? (low % 2 === 0 ? 12 : 11) : (low % 2 === 0 ? 11 : 12));
    return {
      sig: "w3l8-" + low + "-" + (wantEven ? "e" : "o"),
      badge: "👑 BOSS: Fairy Queen",
      prompt: "Type ANY " + (wantEven ? "EVEN" : "ODD") + " number between " + low + " and " + high + "!",
      spoken: "Unlock the Queen's gate! Type any " + (wantEven ? "even" : "odd") + " number between " + low + " and " + high + "!",
      interactionType: "custom",
      answer: String(sample),
      validate: function (v) {
        const n = Number(v);
        return n > low && n < high && (wantEven ? n % 2 === 0 : n % 2 === 1);
      },
      visualHtml:
        '<div class="bg-gradient-to-r from-fuchsia-50 to-purple-50 rounded-3xl p-4 border-2 border-fuchsia-300 text-center max-w-md mx-auto">' +
          '<div class="text-4xl mb-1">🚪👑</div>' +
          '<div class="font-display font-bold text-2xl text-purple-950">' + low + ' &lt; ? &lt; ' + high + ' &nbsp;•&nbsp; ' + (wantEven ? 'EVEN' : 'ODD') + '</div>' +
        '</div>',
      hints: [
        "Pick any number bigger than " + low + " and smaller than " + high + ".",
        "Make sure its last digit is " + (wantEven ? "0, 2, 4, 6, or 8" : "1, 3, 5, 7, or 9") + " (like " + sample + ")!"
      ],
      mount: function (el, q, api) { W.mountNumPad(el, q, api); }
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.logic = { genLevel: genLevel, notebook: { 1: "open", 2: "open", 3: "open", 4: "open", 5: "open", 6: "closed", 7: "open", 8: "open" } };
})(window);
