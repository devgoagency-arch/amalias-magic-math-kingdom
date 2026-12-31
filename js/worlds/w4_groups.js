/* World 4: Unicorn Meadow (groups) — 8 Distinct Levels + Starlight Boss */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;

  function genLevel(level) {
    switch (level) {
      case 1: return genL1RiverSkip();
      case 2: return genL2EqualPicnic();
      case 3: return genL3FlowerArray();
      case 4: return genL4FairShare();
      case 5: return genL5DominoChain();
      case 6: return genL6GroupBars();
      case 7: return genL7CloseTo100();
      case 8: return genL8StarlightBoss();
      default: return genL1RiverSkip();
    }
  }

  function genL1RiverSkip() {
    const step = H.pick([2, 5, 7, 10]);
    const forward = Math.random() < 0.7;
    const start = forward ? H.randInt(1, 5) * step : H.randInt(6, 11) * step;
    const seq = [0, 1, 2, 3].map((k) => start + (forward ? k * step : -k * step));
    const ans = seq[3];
    return {
      sig: "w4l1-" + step + "-" + start + "-" + (forward ? "f" : "b"),
      badge: "River Skip Stones (" + (forward ? "+" : "−") + step + ") 🪨",
      prompt: "Hop across the river counting by " + step + "s! Which stone comes next?",
      spoken: seq[0] + ", " + seq[1] + ", " + seq[2] + ", what comes next?",
      interactionType: "bubbles",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-step, step, -1, 1, -2, 2, 5, -5], 0),
      visualHtml:
        '<div class="flex flex-wrap justify-center items-center gap-2 my-3 font-display font-bold text-2xl">' +
          [seq[0], seq[1], seq[2], "?"].map((v) => '<div class="w-18 px-4 h-16 rounded-full border-3 flex items-center justify-center ' + (v === "?" ? "bg-amber-100 border-dashed border-amber-500 text-amber-800" : "bg-emerald-50 border-emerald-400 text-emerald-950") + '">' + v + '</div>').join('<span class="text-emerald-500">→</span>') +
        '</div>',
      hints: [
        "Each hop changes by " + (forward ? "+" + step : "−" + step) + ".",
        "Start at " + seq[2] + " and " + (forward ? "add " : "subtract ") + step + ".",
        "The next stone is " + ans + "!"
      ]
    };
  }

  function genL2EqualPicnic() {
    const plates = H.randInt(3, 5);
    const each = H.randInt(3, 6);
    const total = plates * each;
    return {
      sig: "w4l2-" + plates + "x" + each,
      badge: "Equal Groups Picnic 🍓",
      prompt: "Put " + each + " strawberries on EACH of the " + plates + " plates (" + total + " in total)!",
      spoken: "Share " + total + " strawberries equally onto " + plates + " plates!",
      interactionType: "custom",
      answer: String(each),
      groups: plates,
      total: total,
      itemEmoji: "🍓",
      hints: [
        "Tap 'Deal 1 to Each' to give every plate one strawberry at a time!",
        "Keep dealing until 0 strawberries are left.",
        "Each plate gets " + each + " strawberries (" + plates + " × " + each + " = " + total + ")!"
      ],
      mount: function (el, q, api) { W.mountEqualShare(el, q, api); }
    };
  }

  function genL3FlowerArray() {
    const r = H.randInt(2, 5);
    const c = H.randInt(3, 6);
    return {
      sig: "w4l3-" + r + "x" + c,
      badge: "Flower Array Garden 🌸",
      prompt: "Plant a flower garden with " + r + " rows and " + c + " columns (try Rotate 90° too)!",
      spoken: "Build a garden with " + r + " rows and " + c + " columns!",
      interactionType: "custom",
      answer: String(r * c),
      targetRows: r,
      targetCols: c,
      anyOrientation: true,
      hints: [
        "Use + Row and + Col buttons to grow your flower plot.",
        "You can rotate 90° and see that " + r + " × " + c + " and " + c + " × " + r + " both equal " + (r * c) + "!",
        "Make " + r + " rows and " + c + " columns for " + (r * c) + " flowers."
      ],
      mount: function (el, q, api) { W.mountArrayGarden(el, q, api); }
    };
  }

  function genL4FairShare() {
    const pets = H.randInt(3, 5);
    const each = H.randInt(2, 5);
    const total = pets * each;
    return {
      sig: "w4l4-" + pets + "-" + each,
      badge: "Party Fair Share 🧁",
      prompt: "Share " + total + " cupcakes equally among " + pets + " hungry pets!",
      spoken: "Share " + total + " cupcakes fairly among " + pets + " pets!",
      interactionType: "custom",
      answer: String(each),
      groups: pets,
      total: total,
      itemEmoji: "🧁",
      groupEmojis: ["🦄", "🐰", "🐱", "🦉", "🦊"],
      hints: [
        "Every pet must end up with the EXACT same number of cupcakes.",
        "Tap 'Deal 1 to Each' to share round by round!",
        "Each pet gets " + each + " cupcakes!"
      ],
      mount: function (el, q, api) { W.mountEqualShare(el, q, api); }
    };
  }

  function genL5DominoChain() {
    const g = H.randInt(3, 7);
    const sz = H.pick([2, 3, 4, 5, 10]);
    const total = g * sz;
    const repeated = Array(g).fill(sz).join(" + ");
    return {
      sig: "w4l5-" + g + "x" + sz,
      badge: "Domino Chain 🁣",
      prompt: "Match the domino! Which total equals " + g + " groups of " + sz + "?",
      spoken: "What equals " + g + " groups of " + sz + "?",
      interactionType: "drag",
      answer: String(total),
      choices: H.makeNumericChoices(total, [-sz, sz, -2, 2, g + sz - total, 10, -10], 2),
      visualHtml:
        '<div class="max-w-md mx-auto bg-white rounded-3xl border-3 border-emerald-400 p-4 text-center shadow-sm">' +
          '<div class="font-display text-2xl font-bold text-emerald-900">' + g + ' groups of ' + sz + '</div>' +
          '<div class="text-sm font-bold text-purple-600 mt-1">= ' + repeated + '</div>' +
        '</div>',
      hints: [
        "Count by " + sz + "s, " + g + " times!",
        "Repeated addition: " + repeated + ".",
        g + " groups of " + sz + " = " + total + "!"
      ]
    };
  }

  function genL6GroupBars() {
    const g = H.randInt(3, 6);
    const each = H.pick([4, 5, 6, 7, 8, 10]);
    const total = g * each;
    const findEach = Math.random() < 0.45;
    const ans = findEach ? each : total;
    return {
      sig: "w4l6-" + g + "x" + each + "-" + (findEach ? "e" : "t"),
      badge: "Group Bar Models 📊",
      prompt: findEach
        ? "All " + g + " equal boxes add up to " + total + ". How many are in ONE box?"
        : "There are " + g + " equal boxes with " + each + " stars in each. How many stars in total?",
      spoken: findEach ? g + " equal boxes make " + total + ". How many in one box?" : g + " boxes of " + each + " stars. How many in total?",
      interactionType: "drag",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-each, each, -2, 2, -1, 1, 5, -5], 1),
      visualHtml:
        '<div class="max-w-md mx-auto bg-white rounded-3xl p-4 border-2 border-emerald-300 space-y-2">' +
          '<div class="text-center font-display font-bold text-lg text-emerald-900">Total: ' + (findEach ? total : '?') + '</div>' +
          '<div class="grid gap-1" style="grid-template-columns: repeat(' + g + ', 1fr)">' +
            Array(g).fill('<div class="h-12 rounded-xl bg-emerald-200 border-2 border-emerald-500 flex items-center justify-center font-display font-bold text-emerald-950">' + (findEach ? '?' : each) + '</div>').join("") +
          '</div>' +
        '</div>',
      hints: [
        "Every box has the exact same number!",
        findEach ? "Think: what number added " + g + " times makes " + total + "?" : "Skip-count by " + each + ", " + g + " times!",
        "The answer is " + ans + "!"
      ]
    };
  }

  function genL7CloseTo100() {
    const target = H.pick([12, 16, 18, 20, 24, 25, 30]);
    return {
      sig: "w4l7-" + target,
      badge: "How Close to 100 🟦",
      prompt: "Build ANY rectangle flower array that covers EXACTLY " + target + " squares!",
      spoken: "Build any rectangle array with exactly " + target + " flowers!",
      interactionType: "custom",
      answer: String(target),
      targetTotal: target,
      hints: [
        "Rows × Columns must equal " + target + "!",
        "Many rectangles work (for example, 4 × 6 = 24 or 3 × 8 = 24)!",
        "Watch the flower counter until it says " + target + "!"
      ],
      mount: function (el, q, api) { W.mountArrayGarden(el, q, api); }
    };
  }

  function genL8StarlightBoss() {
    const plates = H.pick([4, 5, 6]);
    const each = H.randInt(3, 5);
    const total = plates * each;
    return {
      sig: "w4l8-" + plates + "x" + each,
      badge: "🦄 BOSS: Starlight's Grand Picnic",
      prompt: "Help Starlight serve " + total + " magic apples equally to " + plates + " unicorn friends with ZERO leftovers!",
      spoken: "Serve " + total + " apples equally to " + plates + " friends!",
      interactionType: "custom",
      answer: String(each),
      groups: plates,
      total: total,
      itemEmoji: "🍎",
      groupEmojis: ["🦄", "🌟", "🦋", "🐰", "🐱", "🦉"],
      hints: [
        "Use 'Deal 1 to Each' so every friend gets the exact same share.",
        "Keep dealing until 0 apples remain.",
        "Each unicorn gets " + each + " magic apples!"
      ],
      mount: function (el, q, api) { W.mountEqualShare(el, q, api); }
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.groups = { genLevel: genLevel, notebook: { 1: "open", 2: "closed", 3: "closed", 4: "closed", 5: "open", 6: "open", 7: "closed", 8: "closed" } };
})(window);
