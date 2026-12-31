/* World 9: Pattern Train (pattern_train) — 8 Distinct Levels + Captain Choo-Choo Boss */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;

  function genLevel(level) {
    switch (level) {
      case 1: return genL1BeadNecklace();
      case 2: return genL2NumberCars();
      case 3: return genL3SecretDoors();
      case 4: return genL4GrowingStairs();
      case 5: return genL5FixPetPattern();
      case 6: return genL6MissingSign();
      case 7: return genL7PatternTable();
      case 8: return genL8TrainBoss();
      default: return genL1BeadNecklace();
    }
  }

  function genL1BeadNecklace() {
    const pats = [
      { seq: ["🔴", "🔵", "🟡", "🔴", "🔵", "?"], ans: "🟡", opts: ["🔴", "🔵", "🟡", "🟢"], hint: "The pattern repeats Red, Blue, Yellow!" },
      { seq: ["⭐", "⭐", "🌙", "⭐", "⭐", "?"], ans: "🌙", opts: ["⭐", "🌙", "☀️", "🌈"], hint: "Two stars, then one moon!" },
      { seq: ["🌸", "🦋", "🌸", "🦋", "🌸", "?"], ans: "🦋", opts: ["🌸", "🦋", "🍀", "🍓"], hint: "Flower, Butterfly, Flower, Butterfly!" }
    ];
    const p = H.pick(pats);
    return {
      sig: "w9l1-" + p.ans + "-" + p.seq[0],
      badge: "Magic Bead Necklace 📿",
      prompt: "Which bead completes the magic necklace pattern?",
      spoken: "Which bead comes next in the necklace?",
      interactionType: "bubbles",
      answer: p.ans,
      choices: H.shuffle(p.opts),
      visualHtml: '<div class="flex justify-center flex-wrap gap-2 my-3">' + p.seq.map((s) => '<div class="w-14 h-14 rounded-full border-3 flex items-center justify-center text-3xl ' + (s === "?" ? "bg-amber-100 border-dashed border-amber-500 font-display font-bold text-amber-800" : "bg-white border-orange-300 shadow-sm") + '">' + s + '</div>').join("") + '</div>',
      hints: [p.hint, "The missing bead is " + p.ans + "!"]
    };
  }

  function genL2NumberCars() {
    const step = H.pick([7, -6, 15, 25, -8, 12]);
    const start = step > 0 ? H.randInt(14, 65) : H.randInt(95, 160);
    const seq = [0, 1, 2, 3, 4].map((k) => start + k * step);
    const ans = seq[4];
    return {
      sig: "w9l2-" + start + "-" + step,
      badge: "Number Train Cars (" + (step > 0 ? "+" + step : step) + ") 🚂",
      prompt: "Find the rule of the train cars and fill the last car!",
      spoken: seq[0] + ", " + seq[1] + ", " + seq[2] + ", " + seq[3] + ", what comes next?",
      interactionType: "drag",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-step, step, -1, 1, -2, 2, 10, -10], 0),
      visualHtml: '<div class="flex flex-wrap justify-center items-center gap-2 my-3 font-display font-bold text-xl">' + [seq[0], seq[1], seq[2], seq[3], "?"].map((v) => '<div class="px-4 py-3 rounded-2xl border-3 ' + (v === "?" ? "bg-amber-100 border-dashed border-amber-500 text-amber-800" : "bg-orange-50 border-orange-400 text-orange-950") + '">' + v + '</div>').join('<span class="text-orange-400">―</span>') + '</div>',
      hints: [
        "Find the jump from " + seq[0] + " to " + seq[1] + ".",
        "The rule is " + (step > 0 ? "+" + step : "−" + Math.abs(step)) + " every car!",
        seq[3] + (step > 0 ? " + " + step : " − " + Math.abs(step)) + " = " + ans + "!"
      ]
    };
  }

  function genL3SecretDoors() {
    const rules = [
      { yes: [12, 24, 38, 60], no: [15, 27, 41], ans: "Even numbers", opts: ["Even numbers", "Numbers > 50", "Odd numbers", "Numbers ending in 5"] },
      { yes: [15, 25, 40, 65], no: [12, 23, 41], ans: "Multiples of 5 (end in 0 or 5)", opts: ["Multiples of 5 (end in 0 or 5)", "Even numbers", "Numbers < 30", "3-digit numbers"] },
      { yes: [105, 240, 388, 901], no: [45, 89, 12], ans: "3-digit numbers", opts: ["3-digit numbers", "Even numbers", "Multiples of 10", "Numbers < 100"] }
    ];
    const r = H.pick(rules);
    return {
      sig: "w9l3-" + r.ans,
      badge: "Secret Rule Doors 🚪",
      prompt: "Only special numbers can enter the Green Door! What is the SECRET RULE?",
      spoken: "Look at the numbers allowed through the green door. What is the secret rule?",
      interactionType: "choice",
      answer: r.ans,
      choices: H.shuffle(r.opts),
      visualHtml:
        '<div class="grid grid-cols-2 gap-3 max-w-md mx-auto text-center">' +
          '<div class="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-400"><div class="font-display font-bold text-emerald-800">✅ Allowed In</div><div class="font-display text-xl font-bold text-emerald-950 mt-1">' + r.yes.join(", ") + '</div></div>' +
          '<div class="p-3 rounded-2xl bg-rose-50 border-2 border-rose-300"><div class="font-display font-bold text-rose-700">❌ Kept Out</div><div class="font-display text-xl font-bold text-rose-950 mt-1">' + r.no.join(", ") + '</div></div>' +
        '</div>',
      hints: [
        "Ask: what do ALL the green numbers have in common that NONE of the red numbers have?",
        "The secret rule is: " + r.ans + "!"
      ]
    };
  }

  function genL4GrowingStairs() {
    const seqs = [
      { nums: [1, 3, 6, 10], next: 15, hint: "The jumps grow by +1 each time: +2, +3, +4, so next is +5!" },
      { nums: [2, 5, 8, 11], next: 14, hint: "Each staircase adds 3 blocks (+3)!" },
      { nums: [4, 8, 12, 16], next: 20, hint: "Each staircase adds 4 blocks (+4)!" }
    ];
    const s = H.pick(seqs);
    return {
      sig: "w9l4-" + s.nums.join("-"),
      badge: "Growing Staircase 📶",
      prompt: "The magic block staircase grows every step: " + s.nums.join(", ") + "... How many blocks in Step 5?",
      spoken: "The staircase has " + s.nums.join(", ") + " blocks. How many blocks in the next step?",
      interactionType: "bubbles",
      answer: String(s.next),
      choices: H.makeNumericChoices(s.next, [-3, -2, -1, 1, 2, 3, 4], 1),
      visualHtml: '<div class="flex justify-center items-end gap-3 my-3">' + s.nums.map((n, i) => '<div class="flex flex-col items-center"><div class="w-12 rounded-t-xl bg-orange-400 border-2 border-orange-600 text-white font-display font-bold flex items-center justify-center" style="height:' + (24 + n * 5) + 'px">' + n + '</div><span class="text-xs font-bold mt-1">#' + (i + 1) + '</span></div>').join("") + '<div class="flex flex-col items-center"><div class="w-12 h-24 rounded-t-xl bg-amber-100 border-2 border-dashed border-amber-500 text-amber-800 font-display font-bold flex items-center justify-center text-2xl">?</div><span class="text-xs font-bold mt-1">#5</span></div></div>',
      hints: [s.hint, "Step 5 has " + s.next + " blocks!"]
    };
  }

  function genL5FixPetPattern() {
    const seq = ["🌟", "💜", "🌟", "💜", "🌟", "🌟"];
    return {
      sig: "w9l5-" + H.randInt(1, 50),
      badge: "Fix Mochi's Pattern 🐱",
      prompt: "Mochi tried to continue the pattern 🌟 💜 🌟 💜 ... Tap the ONE bead where Mochi made a mistake!",
      spoken: "Tap the bead where Mochi broke the pattern!",
      interactionType: "custom",
      answer: "5",
      seq: seq,
      hints: [
        "Say the pattern out loud: Star, Heart, Star, Heart, Star, ...!",
        "The last bead (#6) should be 💜 instead of 🌟!"
      ],
      mount: function (el, q, api) {
        el.innerHTML =
          '<div class="flex justify-center flex-wrap gap-3 py-4">' +
            q.seq.map((s, i) => '<button type="button" class="fix-b w-16 h-16 rounded-full bg-white border-3 border-orange-300 text-3xl shadow" data-i="' + i + '">' + s + '</button>').join("") +
          '</div>';
        el.querySelectorAll(".fix-b").forEach((b) => b.addEventListener("click", () => {
          if (Number(b.dataset.i) === 5) {
            b.textContent = "💜";
            b.classList.add("bg-emerald-100", "border-emerald-500");
            api.pass("Great catch! You fixed Mochi's necklace!");
          } else {
            api.softWrong("That bead follows the Star-Heart rule! Check the end of the necklace.");
          }
        }));
      }
    };
  }

  function genL6MissingSign() {
    const a = H.randInt(120, 350);
    const b = H.randInt(30, 95);
    const isPlus = Math.random() < 0.5;
    const res = isPlus ? a + b : a - b;
    const ans = isPlus ? "+" : "−";
    return {
      sig: "w9l6-" + a + ans + b,
      badge: "Missing Magic Sign ➕➖",
      prompt: "Which operation sign makes this equation true?",
      spoken: a + " blank " + b + " equals " + res + ". Plus or minus?",
      interactionType: "drag",
      answer: ans,
      choices: ["+", "−"],
      visualHtml: '<div class="text-center font-display text-4xl font-bold text-purple-900 my-3">' + a + ' <span class="px-4 py-1 rounded-xl bg-amber-100 border-2 border-dashed border-amber-500 text-amber-800">?</span> ' + b + ' = ' + res + '</div>',
      hints: [
        res > a ? "The answer (" + res + ") is BIGGER than " + a + "!" : "The answer (" + res + ") is SMALLER than " + a + "!",
        "So the missing sign is " + ans + "!"
      ]
    };
  }

  function genL7PatternTable() {
    const mult = H.pick([3, 4, 5, 7]);
    const ans = 5 * mult;
    return {
      sig: "w9l7-" + mult,
      badge: "Pattern Table 📋",
      prompt: "Each magic flower has " + mult + " petals. Use the table pattern to find the petals on 5 flowers!",
      spoken: "Each flower has " + mult + " petals. How many petals on 5 flowers?",
      interactionType: "drag",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-mult, mult, -2, 2, -5, 5], 5),
      visualHtml:
        '<div class="max-w-xs mx-auto bg-white rounded-2xl border-2 border-orange-300 overflow-hidden font-display font-bold text-center">' +
          '<div class="grid grid-cols-2 bg-orange-500 text-white py-1.5"><span>Flowers 🌸</span><span>Petals ✨</span></div>' +
          '<div class="grid grid-cols-2 py-1 border-b"><span>1</span><span>' + mult + '</span></div>' +
          '<div class="grid grid-cols-2 py-1 border-b"><span>2</span><span>' + (2 * mult) + '</span></div>' +
          '<div class="grid grid-cols-2 py-1 border-b"><span>3</span><span>' + (3 * mult) + '</span></div>' +
          '<div class="grid grid-cols-2 py-1 border-b"><span>4</span><span>' + (4 * mult) + '</span></div>' +
          '<div class="grid grid-cols-2 py-1.5 bg-amber-50 text-amber-800"><span>5</span><span>?</span></div>' +
        '</div>',
      hints: [
        "Each row adds +" + mult + " petals!",
        (4 * mult) + " + " + mult + " = " + ans + "!"
      ]
    };
  }

  function genL8TrainBoss() {
    const step = H.pick([7, 9, 11, -7]);
    const start = step > 0 ? H.randInt(100, 240) : H.randInt(250, 400);
    const seq = [0, 1, 2, 3].map((k) => start + k * step);
    const ans = seq[3];
    return {
      sig: "w9l8-" + start + "-" + step,
      badge: "🚂 BOSS: Captain Choo-Choo's Express",
      prompt: "Power the Express Engine! Find the missing 3-digit train car: " + seq[0] + ", " + seq[1] + ", " + seq[2] + ", ?",
      spoken: seq[0] + ", " + seq[1] + ", " + seq[2] + ", what is the next train car?",
      interactionType: "bubbles",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-step, step, -1, 1, -10, 10], 10),
      visualHtml: '<div class="flex flex-wrap justify-center gap-2 my-3 font-display text-2xl font-bold">' + [seq[0], seq[1], seq[2], "?"].map((v) => '<div class="px-4 py-3 rounded-2xl border-3 ' + (v === "?" ? "bg-amber-100 border-dashed border-amber-500 text-amber-800" : "bg-red-50 border-red-400 text-red-950") + '">' + v + '</div>').join("") + '</div>',
      hints: [
        "Every car changes by " + (step > 0 ? "+" + step : step) + "!",
        seq[2] + (step > 0 ? " + " + step : " − " + Math.abs(step)) + " = " + ans + "!"
      ]
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.pattern_train = { genLevel: genLevel, notebook: { 1: "closed", 2: "open", 3: "closed", 4: "open", 5: "closed", 6: "open", 7: "open", 8: "open" } };
})(window);
