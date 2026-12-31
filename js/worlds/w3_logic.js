/* World 3: Fairy Logic Grove (logic) — 8 Distinct Levels + Fairy Queen Boss */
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

  function genL1Balance() {
    const whole = H.pick([300, 400, 500, 600, 750, 800]);
    const left = H.randInt(115, whole - 95);
    const ans = whole - left;
    return {
      sig: "w3l1-" + left + "+" + ans,
      badge: "Fairy Balance Scale ⚖️",
      prompt: "Balance the fairy scale! What weight makes both sides equal?",
      spoken: left + " plus what equals " + whole + "?",
      interactionType: "custom",
      answer: String(ans),
      leftLabel: left + " + ?",
      rightLabel: String(whole),
      choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -5, 5, 20, -20], 10),
      hints: [
        "Both pans of the scale must equal " + whole + ".",
        "Count up from " + left + " to " + whole + ", or subtract " + whole + " − " + left + ".",
        left + " + " + ans + " = " + whole + "!"
      ],
      mount: function (el, q, api) { W.mountBalanceScale(el, q, api); }
    };
  }

  function genL2NumberWall() {
    const botL = H.randInt(25, 140);
    const botM = H.randInt(25, 140);
    const botR = H.randInt(25, 140);
    const midL = botL + botM;
    const midR = botM + botR;
    const top = midL + midR;
    const missing = H.pick(["top", "midL", "midR", "botL", "botR"]);
    const wall = { top, midL, midR, botL, botM, botR, missing };
    const ans = wall[missing];
    return {
      sig: "w3l2-" + botL + "-" + botM + "-" + botR + "-" + missing,
      badge: "Number Brick Wall 🧱",
      prompt: "Each brick is the SUM of the two bricks right below it. Fill the missing brick!",
      spoken: "Each brick equals the two bricks underneath added together. Find the missing brick!",
      interactionType: "custom",
      answer: String(ans),
      wall: wall,
      choices: H.makeNumericChoices(ans, [-20, 20, -10, 10, -5, 5, -1, 1], 5),
      hints: [
        "Remember: Left brick + Right brick = Brick directly above them!",
        missing === "top" ? "Add the two middle bricks: " + midL + " + " + midR + "."
          : missing.startsWith("mid") ? "Add the two bottom bricks directly under the ? brick."
          : "Subtract the known bottom brick from the middle brick above it!",
        "The missing brick is " + ans + "!"
      ],
      mount: function (el, q, api) { W.mountNumberWall(el, q, api); }
    };
  }

  function genL3FrogLine() {
    const forward = Math.random() < 0.6;
    const start = forward ? H.randInt(120, 380) : H.randInt(450, 790);
    const delta = H.randInt(112, 265);
    const target = forward ? start + delta : start - delta;
    return {
      sig: "w3l3-" + start + "-" + target,
      badge: "Jumping Frog Line 🐸",
      prompt: "Hop the frog from " + start + " to " + target + " using +100, +10, and +1 jumps!",
      spoken: "Hop the frog from " + start + " to " + target + "!",
      interactionType: "custom",
      answer: String(target),
      start: start,
      target: target,
      dir: forward ? 1 : -1,
      minLine: Math.min(start, target) - 20,
      maxLine: Math.max(start, target) + 20,
      hints: [
        "Jump by big 100s first to get close to " + target + "!",
        "Then use 10s, and finish with 1s.",
        "Total distance between " + start + " and " + target + " is " + delta + "."
      ],
      mount: function (el, q, api) { W.mountNumberLineFrog(el, q, api); }
    };
  }

  function genL4PartWholeTree() {
    const p1 = H.randInt(85, 320);
    const p2 = H.randInt(75, 290);
    const whole = p1 + p2;
    const missTop = Math.random() < 0.4;
    const ans = missTop ? whole : p2;
    return {
      sig: "w3l4-" + p1 + "-" + p2 + "-" + (missTop ? "t" : "p"),
      badge: "Part-Whole Tree 🌳",
      prompt: "Complete the magic number bond tree!",
      spoken: missTop ? p1 + " and " + p2 + " make what whole?" : "The whole is " + whole + ". One part is " + p1 + ". What is the other part?",
      interactionType: "bubbles",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -2, 2, 20, -20], 10),
      visualHtml:
        '<div class="flex flex-col items-center gap-2 my-2 font-display font-bold">' +
          '<div class="w-24 h-24 rounded-full border-4 flex items-center justify-center text-3xl ' + (missTop ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800' : 'bg-emerald-100 border-emerald-500 text-emerald-950') + '">' + (missTop ? '?' : whole) + '</div>' +
          '<div class="text-emerald-500 text-2xl">↙ &nbsp;&nbsp;&nbsp;&nbsp; ↘</div>' +
          '<div class="flex gap-6">' +
            '<div class="w-20 h-20 rounded-full bg-fuchsia-100 border-3 border-fuchsia-400 flex items-center justify-center text-2xl text-fuchsia-950">' + p1 + '</div>' +
            '<div class="w-20 h-20 rounded-full border-3 flex items-center justify-center text-2xl ' + (!missTop ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800' : 'bg-sky-100 border-sky-400 text-sky-950') + '">' + (!missTop ? '?' : p2) + '</div>' +
          '</div>' +
        '</div>',
      hints: [
        "The top circle is the WHOLE; the two bottom circles are the PARTS.",
        missTop ? "Add both parts: " + p1 + " + " + p2 + "." : "Subtract the part from the whole: " + whole + " − " + p1 + ".",
        "The missing fruit is " + ans + "!"
      ]
    };
  }

  function genL5RuleMachine() {
    const rule = H.pick([15, 25, 30, 50, -15, -20, -30, 7, -7]);
    const in1 = H.randInt(110, 320);
    const in2 = in1 + H.randInt(20, 60);
    const in3 = in2 + H.randInt(20, 60);
    const reverse = Math.random() < 0.4;
    const out3 = in3 + rule;
    const ans = reverse ? in3 : out3;
    return {
      sig: "w3l5-" + rule + "-" + in3 + "-" + (reverse ? "r" : "f"),
      badge: "Magic Rule Machine ⚙️",
      prompt: reverse ? "Discover the machine rule, then run it BACKWARD!" : "Discover the secret rule of the Magic Machine!",
      spoken: "Look at the numbers going in and coming out. Find the missing number!",
      interactionType: "drag",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-10, 10, -rule, rule, -5, 5, -2, 2], 10),
      visualHtml:
        '<div class="max-w-sm mx-auto bg-white rounded-3xl border-2 border-fuchsia-300 overflow-hidden shadow-sm">' +
          '<div class="grid grid-cols-2 bg-fuchsia-600 text-white font-display font-bold py-2 text-center"><span>IN ➡️</span><span>OUT ✨</span></div>' +
          '<div class="grid grid-cols-2 py-2 text-center font-display text-xl font-bold border-b border-fuchsia-100"><span>' + in1 + '</span><span>' + (in1 + rule) + '</span></div>' +
          '<div class="grid grid-cols-2 py-2 text-center font-display text-xl font-bold border-b border-fuchsia-100"><span>' + in2 + '</span><span>' + (in2 + rule) + '</span></div>' +
          '<div class="grid grid-cols-2 py-2 text-center font-display text-xl font-bold bg-amber-50"><span>' + (reverse ? '?' : in3) + '</span><span>' + (reverse ? out3 : '?') + '</span></div>' +
        '</div>',
      hints: [
        "Compare the first row: how did " + in1 + " turn into " + (in1 + rule) + "?",
        "The secret rule is " + (rule > 0 ? "+" + rule : rule) + "!",
        reverse ? "Go backward from " + out3 + " to get " + in3 + "!" : in3 + (rule > 0 ? " + " + rule : " − " + Math.abs(rule)) + " = " + out3 + "!"
      ]
    };
  }

  function genL6SteppingStones() {
    const base = H.pick([199, 299, 399, 499, 599, 699, 799, 899, H.randInt(140, 880)]);
    const mode = H.pick(["before", "after", "between"]);
    const ans = mode === "before" ? base - 1 : mode === "after" ? base + 1 : base;
    const stones = mode === "before"
      ? ["?", String(base), String(base + 1)]
      : mode === "after"
        ? [String(base - 1), String(base), "?"]
        : [String(base - 1), "?", String(base + 1)];
    return {
      sig: "w3l6-" + base + "-" + mode,
      badge: "Stepping Stones 🪨",
      prompt: "Place the exact missing number on the fairy stepping stone!",
      spoken: "Which 3-digit number belongs on the missing stone?",
      interactionType: "bubbles",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-10, 10, -1, 1, -2, 2, 100, -100], 10),
      visualHtml:
        '<div class="flex justify-center items-center gap-3 my-3 font-display font-bold text-2xl">' +
          stones.map((s) => '<div class="w-24 h-20 rounded-full border-3 flex items-center justify-center ' + (s === '?' ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800' : 'bg-white border-fuchsia-300 text-purple-900') + '">' + s + '</div>').join('<span class="text-fuchsia-400">→</span>') +
        '</div>',
      hints: [
        "Count forward or backward by 1 carefully!",
        "Watch out when crossing a hundred (like 699 → 700)!",
        "The missing stone is " + ans + "!"
      ]
    };
  }

  function genL7SpotPattern() {
    const start = H.randInt(115, 425);
    const add = H.pick([11, 12, 15, 19, 21]);
    const step = 10;
    const r1 = start + add;
    const r2 = (start + step) + add;
    const r3 = (start + step * 2) + add;
    const r4 = (start + step * 3) + add;
    return {
      sig: "w3l7-" + start + "-" + add,
      badge: "Spot the Pattern 🔍",
      prompt: "Look at how each line changes — solve the 4th line using the pattern!",
      spoken: "Spot the pattern in the three lines and predict the fourth answer!",
      interactionType: "drag",
      answer: String(r4),
      choices: H.makeNumericChoices(r4, [-10, 10, -1, 1, -20, 20], 10),
      visualHtml:
        '<div class="max-w-xs mx-auto bg-white rounded-3xl border-2 border-fuchsia-200 p-4 font-display text-xl font-bold text-purple-900 space-y-1 text-center">' +
          '<div>' + start + ' + ' + add + ' = <span class="text-emerald-600">' + r1 + '</span></div>' +
          '<div>' + (start + step) + ' + ' + add + ' = <span class="text-emerald-600">' + r2 + '</span></div>' +
          '<div>' + (start + step * 2) + ' + ' + add + ' = <span class="text-emerald-600">' + r3 + '</span></div>' +
          '<div class="text-amber-700 bg-amber-50 rounded-xl py-1">' + (start + step * 3) + ' + ' + add + ' = ?</div>' +
        '</div>',
      hints: [
        "Each time the first number grows by 10, what happens to the answer?",
        "The answer also grows by 10 each row!",
        r3 + " + 10 = " + r4 + "!"
      ]
    };
  }

  function genL8FairyQueenBoss() {
    const low = H.randInt(200, 600);
    const high = low + 100;
    const ans = low + H.randInt(22, 78);
    const d1 = low - H.randInt(10, 50);
    const d2 = high + H.randInt(10, 50);
    const d3 = ans % 2 === 0 ? ans + 1 : ans - 1;
    const parity = ans % 2 === 0 ? "EVEN" : "ODD";
    return {
      sig: "w3l8-" + ans,
      badge: "👑 BOSS: The Fairy Queen",
      prompt: "Unlock the Queen's Maze Gate! Pick the ONLY number that is between " + low + " and " + high + " AND is " + parity + "!",
      spoken: "Pick the number between " + low + " and " + high + " that is " + parity + "!",
      interactionType: "bubbles",
      answer: String(ans),
      choices: H.shuffle([String(ans), String(d1), String(d2), String(d3)]),
      visualHtml:
        '<div class="bg-gradient-to-r from-fuchsia-50 to-purple-50 rounded-3xl p-4 border-2 border-fuchsia-300 text-center max-w-md mx-auto">' +
          '<div class="text-3xl mb-1">🚪👑</div>' +
          '<div class="font-display font-bold text-lg text-purple-900">Gate Lock: <strong>' + low + ' &lt; ? &lt; ' + high + '</strong> AND <strong>' + parity + '</strong></div>' +
        '</div>',
      hints: [
        "First eliminate any number smaller than " + low + " or bigger than " + high + ".",
        "Now check the last digit to see which remaining number is " + parity + ".",
        ans + " opens the Fairy Queen's gate!"
      ]
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.logic = { genLevel: genLevel, notebook: { 1: "open", 2: "open", 3: "open", 4: "open", 5: "open", 6: "closed", 7: "open", 8: "open" } };
})(window);
