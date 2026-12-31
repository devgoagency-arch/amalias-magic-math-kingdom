/* World 7: Rainbow Bakery (bakery) — 8 Distinct Levels + Chef Rainbow Boss */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;

  function genLevel(level) {
    switch (level) {
      case 1: return genL1SlicePizza();
      case 2: return genL2FairParts();
      case 3: return genL3ChocolateCompare();
      case 4: return genL4FractionTray();
      case 5: return genL5FractionMemory();
      case 6: return genL6ThirdsSixths();
      case 7: return genL7JuicePitchers();
      case 8: return genL8BakerBoss();
      default: return genL1SlicePizza();
    }
  }

  function genL1SlicePizza() {
    const task = H.pick([
      { num: 1, den: 2, words: "one half (1/2)" },
      { num: 1, den: 4, words: "one quarter (1/4)" },
      { num: 3, den: 4, words: "three quarters (3/4)" },
      { num: 2, den: 4, words: "two quarters (2/4)" }
    ]);
    return {
      sig: "w7l1-" + task.num + "/" + task.den,
      badge: "Slice the Pizza 🍕",
      prompt: "Cut the pizza into " + task.den + " equal slices and tap " + task.words + " to serve!",
      spoken: "Cut the pizza into " + task.den + " equal parts and select " + task.words + "!",
      interactionType: "custom",
      answer: task.num + "/" + task.den,
      targetNum: task.num,
      targetDen: task.den,
      cutOptions: [2, 4],
      hints: [
        "First tap 'Cut into " + task.den + "'.",
        "Then tap " + task.num + " slice" + (task.num > 1 ? "s" : "") + " to highlight them!"
      ],
      mount: function (el, q, api) { W.mountPizzaCutter(el, q, api); }
    };
  }

  function genL2FairParts() {
    const fair = Math.random() < 0.5;
    const ans = fair ? "Yes — Equal Parts!" : "No — Unfair Parts!";
    const svg = fair
      ? '<svg viewBox="0 0 200 100" width="220" height="110" class="mx-auto"><rect x="10" y="15" width="180" height="70" rx="10" fill="#ffe4e6" stroke="#be123c" stroke-width="3"/><line x1="70" y1="15" x2="70" y2="85" stroke="#be123c" stroke-width="3"/><line x1="130" y1="15" x2="130" y2="85" stroke="#be123c" stroke-width="3"/></svg>'
      : '<svg viewBox="0 0 200 100" width="220" height="110" class="mx-auto"><rect x="10" y="15" width="180" height="70" rx="10" fill="#ffe4e6" stroke="#be123c" stroke-width="3"/><line x1="42" y1="15" x2="42" y2="85" stroke="#be123c" stroke-width="3"/><line x1="155" y1="15" x2="155" y2="85" stroke="#be123c" stroke-width="3"/></svg>';
    return {
      sig: "w7l2-" + (fair ? "fair" : "unfair") + "-" + H.randInt(1, 99),
      badge: "Fair Parts Check ⚖️",
      prompt: "Is this cake cut into FAIR, EQUAL thirds?",
      spoken: "Are all three pieces the exact same size?",
      interactionType: "drag",
      answer: ans,
      choices: ["Yes — Equal Parts!", "No — Unfair Parts!"],
      visualHtml: '<div class="bg-white rounded-3xl p-4 border-2 border-rose-200 max-w-sm mx-auto">' + svg + '</div>',
      hints: [
        "Fractions ONLY work when every piece is the exact same size!",
        fair ? "All three pieces have the same width." : "Look at the middle piece — it is much bigger than the side pieces!"
      ]
    };
  }

  function genL3ChocolateCompare() {
    const pairs = [
      { a: [1, 2], b: [1, 4], ans: "1/2 is bigger" },
      { a: [3, 4], b: [1, 2], ans: "3/4 is bigger" },
      { a: [1, 2], b: [2, 4], ans: "They are EQUAL!" },
      { a: [2, 3], b: [1, 3], ans: "2/3 is bigger" }
    ];
    const p = H.pick(pairs);
    function bar(num, den, color) {
      let cells = "";
      for (let i = 0; i < den; i++) cells += '<div class="h-10 border border-amber-900 ' + (i < num ? color : 'bg-amber-50') + '"></div>';
      return '<div class="flex items-center gap-3"><span class="font-display font-bold w-12 text-right">' + num + '/' + den + '</span><div class="flex-1 grid rounded-lg overflow-hidden border-2 border-amber-900" style="grid-template-columns:repeat(' + den + ',1fr)">' + cells + '</div></div>';
    }
    const choices = [p.a[0] + "/" + p.a[1] + " is bigger", p.b[0] + "/" + p.b[1] + " is bigger", "They are EQUAL!"];
    return {
      sig: "w7l3-" + p.a.join("/") + "-" + p.b.join("/"),
      badge: "Chocolate Bar Compare 🍫",
      prompt: "Compare the two chocolate bars! Which statement is true?",
      spoken: "Compare " + p.a[0] + " over " + p.a[1] + " and " + p.b[0] + " over " + p.b[1] + ".",
      interactionType: "bubbles",
      answer: p.ans,
      choices: H.shuffle(choices),
      visualHtml: '<div class="max-w-md mx-auto bg-white rounded-3xl p-4 border-2 border-amber-300 space-y-3">' + bar(p.a[0], p.a[1], "bg-amber-700") + bar(p.b[0], p.b[1], "bg-rose-500") + '</div>',
      hints: [
        "Compare the shaded length of both chocolate bars!",
        p.ans === "They are EQUAL!" ? "Both bars cover the exact same half of the chocolate!" : "See which shaded bar stretches further to the right."
      ]
    };
  }

  function genL4FractionTray() {
    const den = H.pick([2, 4]);
    const each = H.randInt(2, 5);
    const total = den * each;
    const label = den === 2 ? "1/2 (half)" : "1/4 (one quarter)";
    return {
      sig: "w7l4-" + total + "/" + den,
      badge: "Fraction of a Tray 🍪",
      prompt: "A tray has " + total + " cookies. How many cookies is " + label + " of the tray?",
      spoken: "What is " + (den === 2 ? "half" : "one quarter") + " of " + total + " cookies?",
      interactionType: "drag",
      answer: String(each),
      choices: H.makeNumericChoices(each, [-2, -1, 1, 2, 3, 4], 1),
      visualHtml: '<div class="max-w-sm mx-auto bg-amber-50 rounded-3xl p-4 border-2 border-amber-200 text-center text-3xl flex flex-wrap justify-center gap-1">' + Array(total).fill("🍪").join("") + '</div>',
      hints: [
        "Split the " + total + " cookies into " + den + " equal groups!",
        total + " split into " + den + " equal groups gives " + each + " cookies in each group!"
      ]
    };
  }

  function genL5FractionMemory() {
    const fracs = H.shuffle([[1, 2], [1, 4], [3, 4], [1, 3], [2, 3]]).slice(0, 3);
    const cards = [];
    fracs.forEach((f, i) => {
      cards.push({ pairId: i, faceHtml: H.renderFractionPieSVG(f[0], f[1], 78) });
      cards.push({ pairId: i, faceHtml: '<div class="font-display font-bold text-3xl text-rose-700">' + f[0] + '/' + f[1] + '</div>' });
    });
    return {
      sig: "w7l5-" + fracs.map((f) => f.join("/")).join("-"),
      badge: "Fraction Memory 🃏",
      prompt: "Flip cards to pair each fraction picture with its fraction number!",
      spoken: "Match each pizza picture with its fraction!",
      interactionType: "custom",
      answer: "matched",
      cards: cards,
      hints: [
        "Count shaded slices for the top number, and ALL slices for the bottom number!"
      ],
      mount: function (el, q, api) { W.mountMemoryMatch(el, q, api); }
    };
  }

  function genL6ThirdsSixths() {
    const task = H.pick([
      { num: 1, den: 3, words: "one third (1/3)" },
      { num: 2, den: 3, words: "two thirds (2/3)" },
      { num: 1, den: 6, words: "one sixth (1/6)" },
      { num: 5, den: 6, words: "five sixths (5/6)" }
    ]);
    return {
      sig: "w7l6-" + task.num + "/" + task.den,
      badge: "Thirds & Sixths 🎂",
      prompt: "Cut the rainbow cake into " + task.den + " equal pieces and serve " + task.words + "!",
      spoken: "Cut the cake into " + task.den + " equal pieces and serve " + task.words + "!",
      interactionType: "custom",
      answer: task.num + "/" + task.den,
      targetNum: task.num,
      targetDen: task.den,
      cutOptions: [3, 6],
      hints: [
        "Tap 'Cut into " + task.den + "' first.",
        "Then tap " + task.num + " slice(s)!"
      ],
      mount: function (el, q, api) { W.mountPizzaCutter(el, q, api); }
    };
  }

  function genL7JuicePitchers() {
    const level = H.pick([
      { frac: "1/4 L", pct: 25, ml: "250 mL" },
      { frac: "1/2 L", pct: 50, ml: "500 mL" },
      { frac: "3/4 L", pct: 75, ml: "750 mL" }
    ]);
    return {
      sig: "w7l7-" + level.frac,
      badge: "Magic Juice Pitchers 🧃",
      prompt: "Look at the 1-Liter juice pitcher! How full is it?",
      spoken: "What fraction of a liter is in the pitcher?",
      interactionType: "bubbles",
      answer: level.frac,
      choices: H.shuffle(["1/4 L", "1/2 L", "3/4 L", "1 L"]),
      visualHtml:
        '<div class="flex justify-center my-2">' +
          '<div class="relative w-28 h-40 rounded-b-3xl border-4 border-sky-700 bg-white overflow-hidden">' +
            '<div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-orange-500 to-amber-300" style="height:' + level.pct + '%"></div>' +
            '<div class="absolute inset-0 flex flex-col justify-between py-2 px-1 text-[10px] font-bold text-sky-900"><span>— 1 L</span><span>— 3/4</span><span>— 1/2</span><span>— 1/4</span></div>' +
          '</div>' +
        '</div>',
      hints: [
        "Check which line the orange juice reaches on the pitcher!",
        "The juice is right at the " + level.frac + " mark (" + level.ml + ")!"
      ]
    };
  }

  function genL8BakerBoss() {
    const task = H.pick([
      { num: 1, den: 2, words: "half (1/2 or 2/4 or 3/6)" },
      { num: 2, den: 3, words: "two thirds (2/3 or 4/6)" },
      { num: 3, den: 4, words: "three quarters (3/4)" }
    ]);
    return {
      sig: "w7l8-" + task.num + "/" + task.den,
      badge: "👩‍🍳 BOSS: Chef Rainbow's Birthday Cake",
      prompt: "Serve EXACTLY " + task.words + " of the birthday cake! Equivalent fractions count too!",
      spoken: "Cut and serve " + task.words + " of the birthday cake!",
      interactionType: "custom",
      answer: task.num + "/" + task.den,
      targetNum: task.num,
      targetDen: task.den,
      acceptEquivalent: true,
      cutOptions: [2, 3, 4, 6],
      hints: [
        "Cut the cake into " + task.den + " slices (or an equivalent number like " + (task.den * 2) + ").",
        "Select " + task.num + " out of " + task.den + " slices!"
      ],
      mount: function (el, q, api) { W.mountPizzaCutter(el, q, api); }
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.bakery = { genLevel: genLevel, notebook: { 1: "closed", 2: "closed", 3: "closed", 4: "open", 5: "closed", 6: "closed", 7: "closed", 8: "closed" } };
})(window);
