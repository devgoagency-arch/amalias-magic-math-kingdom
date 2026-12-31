/* World 1: Crystal Tower (regrouping) — 8 Distinct Levels + Crystal Guardian Boss */
(function (global) {
  "use strict";

  function register() {
    const H = global.AMALIA_HELPERS;
    const W = global.AMALIA_WIDGETS;

    function genLevel(level, adaptive) {
      const stretch = adaptive > 0 ? 1 : 0;
      switch (level) {
        case 1: return genL1MagicBoard(stretch);
        case 2: return genL2ErrorDetective();
        case 3: return genL3PackUnpack();
        case 4: return genL4StoryBars();
        case 5: return genL5TwoPaths();
        case 6: return genL6PortalChain();
        case 7: return genL7TwoStepTale();
        case 8: return genL8CrystalBoss();
        default: return genL1MagicBoard(stretch);
      }
    }

    // L1: Tower Magic Board — 3-digit subtraction with zero-borrow OR 3-number 3-digit addition
    function genL1MagicBoard(stretch) {
      const mode = H.pick(["zero_sub", "sub_borrow", "add_three"]);
      if (mode === "zero_sub") {
        const h1 = H.randInt(5, 9), o1 = H.randInt(1, 5);
        const a = h1 * 100 + o1; // e.g., 803
        const h2 = H.randInt(1, h1 - 2), t2 = H.randInt(1, 8), o2 = H.randInt(o1 + 1, 9);
        const b = h2 * 100 + t2 * 10 + o2;
        const ans = a - b;
        return {
          sig: "w1l1-zs-" + a + "-" + b,
          badge: "Tower Magic Board",
          prompt: "Use your stylus to solve this zero-borrow subtraction!",
          spoken: a + " minus " + b + ". Borrow carefully across the zero!",
          interactionType: "magic_board",
          answer: String(ans),
          choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -1, 1, 90, -90], 10),
          helperBlocksHtml: '<div class="text-xs font-bold text-center text-sky-800 mb-1">' + a + ' blocks:</div>' + H.renderBase10Mini(a),
          visualHtml:
            '<div class="flex justify-center my-2">' +
              '<div class="bg-white rounded-3xl border-3 border-violet-300 px-8 py-4 shadow-sm font-display text-4xl font-bold text-purple-950 text-right leading-tight">' +
                '<div>' + a + '</div>' +
                '<div class="border-b-4 border-purple-700 pb-1">− ' + b + '</div>' +
                '<div class="text-amber-600 pt-1">?</div>' +
              '</div>' +
            '</div>',
          hints: [
            "Look at the ones column first: " + o1 + " is smaller than " + o2 + ", so we need to borrow!",
            "Since tens is 0, borrow 1 hundred: " + h1 + "00 becomes " + (h1 - 1) + " hundreds and 10 tens, then 9 tens and " + (10 + o1) + " ones.",
            "Now subtract each column: " + (10 + o1) + " − " + o2 + " = " + (10 + o1 - o2) + " ones, 9 − " + t2 + " = " + (9 - t2) + " tens, " + (h1 - 1) + " − " + h2 + " = " + (h1 - 1 - h2) + " hundreds!"
          ]
        };
      }
      if (mode === "add_three") {
        const a = H.randInt(112, 345);
        const b = H.randInt(115, 295);
        const c = H.randInt(104, 245 + stretch * 80);
        const ans = a + b + c;
        return {
          sig: "w1l1-a3-" + a + "-" + b + "-" + c,
          badge: "3-Number Tower Sum",
          prompt: "Add all three 3-digit numbers on your Magic Board!",
          spoken: "Add " + a + " plus " + b + " plus " + c + ".",
          interactionType: "magic_board",
          answer: String(ans),
          choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -2, 2, 11, -11], 100),
          visualHtml:
            '<div class="flex justify-center my-2">' +
              '<div class="bg-white rounded-3xl border-3 border-violet-300 px-8 py-3 shadow-sm font-display text-3xl sm:text-4xl font-bold text-purple-950 text-right leading-snug">' +
                '<div>' + a + '</div>' +
                '<div>' + b + '</div>' +
                '<div class="border-b-4 border-purple-700 pb-1">+ ' + c + '</div>' +
                '<div class="text-amber-600 pt-1">?</div>' +
              '</div>' +
            '</div>',
          hints: [
            "Start with the ones column: " + (a % 10) + " + " + (b % 10) + " + " + (c % 10) + ".",
            "Add the first two numbers first: " + a + " + " + b + " = " + (a + b) + ".",
            "Now add " + (a + b) + " + " + c + " = " + ans + "!"
          ]
        };
      }
      // sub_borrow
      const h1 = H.randInt(4, 9), t1 = H.randInt(1, 5), o1 = H.randInt(1, 5);
      const a = h1 * 100 + t1 * 10 + o1;
      const h2 = H.randInt(1, h1 - 1), t2 = H.randInt(t1 + 1, 8), o2 = H.randInt(o1 + 1, 9);
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      return {
        sig: "w1l1-sb-" + a + "-" + b,
        badge: "Double Borrow",
        prompt: "Solve this 3-digit subtraction on your Magic Board!",
        spoken: a + " minus " + b + ". Remember to regroup!",
        interactionType: "magic_board",
        answer: String(ans),
        choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -1, 1, 20, -20], 10),
        visualHtml:
          '<div class="flex justify-center my-2">' +
            '<div class="bg-white rounded-3xl border-3 border-violet-300 px-8 py-4 shadow-sm font-display text-4xl font-bold text-purple-950 text-right leading-tight">' +
              '<div>' + a + '</div>' +
              '<div class="border-b-4 border-purple-700 pb-1">− ' + b + '</div>' +
              '<div class="text-amber-600 pt-1">?</div>' +
            '</div>' +
          '</div>',
        hints: [
          "Check the ones first: " + o1 + " − " + o2 + " needs a borrow from tens.",
          "After borrowing, the tens column also borrows 1 hundred.",
          "Check by adding: " + ans + " + " + b + " = " + a + "!"
        ]
      };
    }

    // L2: Error Detective — Spot a pet's mistake & fix it
    function genL2ErrorDetective() {
      const pet = H.pick([
        { name: "Clover", emoji: "🐰" },
        { name: "Mochi", emoji: "🐱" },
        { name: "Sunny", emoji: "🦊" }
      ]);
      const a = H.randInt(312, 745);
      const b = H.randInt(128, 289);
      const isAdd = Math.random() < 0.5;
      const real = isAdd ? a + b : Math.max(a, b) - Math.min(a, b);
      const top = isAdd ? a : Math.max(a, b);
      const bot = isAdd ? b : Math.min(a, b);
      const wrongDelta = H.pick([10, -10, 100, -100]);
      const wrongAns = real + wrongDelta;
      const sym = isAdd ? "+" : "−";
      const errCol = Math.abs(wrongDelta) === 100 ? "Hundreds" : "Tens";

      return {
        sig: "w1l2-" + top + sym + bot + "-" + wrongDelta,
        badge: "Error Detective 🔍",
        prompt: pet.name + " " + pet.emoji + " solved " + top + " " + sym + " " + bot + " = " + wrongAns + ". What is the TRUE answer?",
        spoken: pet.name + " got " + wrongAns + " for " + top + (isAdd ? " plus " : " minus ") + bot + ". Spot the mistake and pick the true answer!",
        interactionType: "drag",
        answer: String(real),
        choices: H.makeNumericChoices(real, [wrongDelta, -wrongDelta, 1, -1, 20, -20], 10),
        visualHtml:
          '<div class="bg-rose-50 border-2 border-rose-200 rounded-3xl p-4 text-center max-w-md mx-auto">' +
            '<div class="text-3xl mb-1">' + pet.emoji + ' <span class="font-display text-lg text-rose-700">' + pet.name + '&apos;s Notebook</span></div>' +
            '<div class="font-display text-3xl font-bold text-purple-950">' + top + ' ' + sym + ' ' + bot + ' = <span class="line-through text-rose-600">' + wrongAns + '</span></div>' +
            '<div class="text-xs font-bold text-rose-600 mt-1">Oops! Check the ' + errCol + ' column!</div>' +
          '</div>',
        hints: [
          "Look closely at the " + errCol + " column in " + pet.name + "'s work.",
          pet.name + " forgot to " + (isAdd ? "carry" : "borrow") + " in the " + errCol + " place!",
          top + " " + sym + " " + bot + " = " + real + "."
        ]
      };
    }

    // L3: Pack & Unpack Gifts (Interactive Base-10 bundling/regrouping!)
    function genL3PackUnpack() {
      const h = H.randInt(1, 5);
      const t = H.randInt(1, 6);
      const o = H.randInt(3, 8);
      const addO = H.randInt(10 - o + 1, 9); // forces bundling 10 ones -> 1 ten!
      const start = h * 100 + t * 10 + o;
      const target = start + addO;
      return {
        sig: "w1l3-" + start + "+" + addO,
        badge: "Pack & Unpack Gifts 🎁",
        prompt: "You have " + start + " pencils. Add " + addO + " more ones and bundle 10 ones into a Ten!",
        spoken: "Start with " + start + ". Add " + addO + " ones to make " + target + "!",
        interactionType: "custom",
        answer: String(target),
        target: target,
        initial: { 1000: 0, 100: h, 10: t, 1: o },
        goalText: String(target),
        hints: [
          "Tap + on the Ones column " + addO + " times.",
          "When you have 10 or more Ones, tap the golden Bundle button!",
          "Your total should be " + start + " + " + addO + " = " + target + "."
        ],
        mount: function (el, q, api) {
          W.mountBase10Builder(el, q, api);
        }
      };
    }

    // L4: Story Bar Builder (Singapore Bar Model)
    function genL4StoryBars() {
      const partA = H.randInt(125, 380);
      const partB = H.randInt(110, 340);
      const whole = partA + partB;
      const findPart = Math.random() < 0.5;
      const ans = findPart ? partB : whole;
      const item = H.pick(["magic crystals", "star stickers", "rainbow shells", "fairy berries"]);
      const prompt = findPart
        ? "Amalia has " + whole + " " + item + " in total. " + partA + " are in the blue box. How many are in the pink box?"
        : "Amalia found " + partA + " " + item + " in the morning and " + partB + " in the afternoon. How many in total?";
      return {
        sig: "w1l4-" + partA + "-" + partB + "-" + (findPart ? "p" : "w"),
        badge: "Singapore Bar Model 📊",
        prompt: prompt,
        spoken: prompt,
        interactionType: "drag",
        answer: String(ans),
        choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -5, 5, 20, -20], 10),
        visualHtml:
          '<div class="max-w-md mx-auto bg-white rounded-3xl p-4 border-2 border-purple-200 space-y-2">' +
            '<div class="text-center font-display font-bold text-lg text-purple-800">Total: ' + (findPart ? whole : '<span class="px-3 py-0.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-400">?</span>') + '</div>' +
            '<div class="flex rounded-2xl overflow-hidden border-2 border-purple-400 h-14 font-display font-bold text-xl">' +
              '<div class="bg-sky-200 text-sky-950 flex items-center justify-center" style="width:52%">' + partA + '</div>' +
              '<div class="bg-pink-200 text-pink-950 flex items-center justify-center border-l-2 border-purple-400" style="width:48%">' + (findPart ? '?' : partB) + '</div>' +
            '</div>' +
          '</div>',
        hints: [
          findPart ? "We know the whole (" + whole + ") and one part (" + partA + ")." : "We know both parts (" + partA + " and " + partB + ").",
          findPart ? "Subtract the part from the whole: " + whole + " − " + partA + "." : "Add both parts together: " + partA + " + " + partB + ".",
          "The missing bar is " + ans + "!"
        ]
      };
    }

    // L5: Two Smart Paths (Japanese Neriage — Mental Math Strategies)
    function genL5TwoPaths() {
      const base = H.pick([198, 299, 397, 498, 295, 396]);
      const gap = (Math.ceil(base / 100) * 100) - base;
      const round = base + gap;
      const add = H.randInt(24, 78);
      const ans = base + add;
      const smartExpr = round + " + " + (add - gap);
      const distractors = [
        round + " + " + (add + gap),
        (round - 100) + " + " + add,
        round + " − " + (add - gap)
      ];
      return {
        sig: "w1l5-" + base + "+" + add,
        badge: "Two Smart Paths 💡",
        prompt: "Which mental math trick gives the SAME answer as " + base + " + " + add + "?",
        spoken: "Which shortcut equals " + base + " plus " + add + "?",
        interactionType: "bubbles",
        answer: smartExpr,
        choices: H.shuffle([smartExpr].concat(distractors)),
        visualHtml:
          '<div class="bg-violet-50 border-2 border-violet-200 rounded-3xl p-4 text-center max-w-md mx-auto">' +
            '<div class="font-display text-3xl font-bold text-violet-900">' + base + ' + ' + add + ' = ?</div>' +
            '<div class="text-sm font-bold text-violet-600 mt-1">Hint: ' + base + ' is just ' + gap + ' away from ' + round + '!</div>' +
          '</div>',
        hints: [
          "Move " + gap + " from " + add + " over to " + base + " to make a friendly hundred (" + round + ")!",
          "When we take " + gap + " from " + add + ", we have " + (add - gap) + " left.",
          "So " + base + " + " + add + " = " + smartExpr + " = " + ans + "!"
        ]
      };
    }

    // L6: Portal Chain (Forward & Reverse!)
    function genL6PortalChain() {
      const start = H.randInt(120, 460);
      const p1 = H.pick([100, 120, 150, 200]);
      const p2 = H.pick([-25, -30, -40, -50]);
      const end = start + p1 + p2;
      const reverse = Math.random() < 0.45;
      const ans = reverse ? start : end;
      return {
        sig: "w1l6-" + start + "-" + p1 + "-" + p2 + "-" + (reverse ? "r" : "f"),
        badge: reverse ? "Reverse Portal Chain 🌀" : "Magic Portal Chain 🌀",
        prompt: reverse ? "Walk BACKWARD through the portals to find the secret starting number!" : "Follow the fairy through both magic portals!",
        spoken: reverse ? "What number went in if the exit was " + end + "?" : "Start at " + start + ", add " + p1 + ", then subtract " + Math.abs(p2) + ".",
        interactionType: "drag",
        answer: String(ans),
        choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -20, 20, -5, 5], 10),
        visualHtml:
          '<div class="flex flex-wrap items-center justify-center gap-2 my-2 font-display font-bold">' +
            '<div class="px-4 py-3 rounded-2xl border-3 ' + (reverse ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800' : 'bg-white border-violet-300 text-purple-900') + ' text-2xl">' + (reverse ? '?' : start) + '</div>' +
            '<div class="px-3 py-2 rounded-full bg-emerald-500 text-white text-lg">→ +' + p1 + ' →</div>' +
            '<div class="px-3 py-2 rounded-full bg-rose-500 text-white text-lg">→ ' + p2 + ' →</div>' +
            '<div class="px-4 py-3 rounded-2xl border-3 ' + (!reverse ? 'bg-amber-100 border-dashed border-amber-500 text-amber-800' : 'bg-white border-violet-300 text-purple-900') + ' text-2xl">' + (!reverse ? '?' : end) + '</div>' +
          '</div>',
        hints: [
          reverse ? "Going backward flips each portal: " + p2 + " becomes +" + Math.abs(p2) + ", and +" + p1 + " becomes −" + p1 + "." : "First do " + start + " + " + p1 + " = " + (start + p1) + ".",
          reverse ? "First: " + end + " + " + Math.abs(p2) + " = " + (end - p2) + "." : "Next: " + (start + p1) + " − " + Math.abs(p2) + ".",
          "The magic number is " + ans + "!"
        ]
      };
    }

    // L7: Two-Step Kingdom Tale
    function genL7TwoStepTale() {
      const a = H.randInt(140, 320);
      const b = H.randInt(80, 210);
      const c = H.randInt(50, 140);
      const ans = a + b - c;
      const story = "The Crystal Library had " + a + " books. " + b + " new books arrived, and then " + c + " books were lent to fairies. How many books are in the library now?";
      return {
        sig: "w1l7-" + a + "+" + b + "-" + c,
        badge: "Two-Step Kingdom Tale 📖",
        prompt: story,
        spoken: story,
        interactionType: "magic_board",
        answer: String(ans),
        choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -20, 20, 2 * c], 10),
        visualHtml:
          '<div class="flex flex-wrap justify-center gap-2 my-2 font-display text-lg font-bold">' +
            '<span class="px-4 py-2 rounded-2xl bg-sky-100 text-sky-900">Start: ' + a + '</span>' +
            '<span class="px-4 py-2 rounded-2xl bg-emerald-100 text-emerald-900">Arrived: +' + b + '</span>' +
            '<span class="px-4 py-2 rounded-2xl bg-rose-100 text-rose-900">Lent: −' + c + '</span>' +
          '</div>',
        hints: [
          "Break it into 2 steps! Step 1: add the books that arrived (" + a + " + " + b + ").",
          "Step 1 gives " + (a + b) + " books. Now Step 2: subtract the " + c + " lent books.",
          (a + b) + " − " + c + " = " + ans + " books!"
        ]
      };
    }

    // L8: Boss — Crystal Guardian (Open-ended Bridge to 1,000!)
    function genL8CrystalBoss() {
      const goal = H.pick([500, 800, 1000]);
      // Build 5 cards where at least 2 different pairs sum to goal!
      const p1a = H.randInt(150, goal - 250);
      const p1b = goal - p1a;
      let p2a = H.randInt(120, goal - 200);
      if (p2a === p1a || p2a === p1b) p2a += 25;
      const p2b = goal - p2a;
      const extra = H.randInt(110, 490);
      const cards = H.shuffle([p1a, p1b, p2a, p2b, extra]);

      return {
        sig: "w1l8-" + goal + "-" + p1a + "-" + p2a,
        badge: "🛡️ BOSS: Crystal Guardian",
        prompt: "Fix the Crystal Bridge! Tap 2 or 3 stones that add up to EXACTLY " + H.fmtNum(goal) + "!",
        spoken: "Tap crystal stones that add up to exactly " + goal + "!",
        interactionType: "custom",
        answer: String(goal),
        cards: cards,
        goal: goal,
        hints: [
          "Look at the ones digits first: two stones that end in digits summing to 10 make a round ten!",
          "Try starting with " + p1a + ". How much more do you need to reach " + goal + "?",
          p1a + " + " + p1b + " = " + goal + "!"
        ],
        mount: function (el, q, api) {
          const picked = new Set();
          function draw() {
            let sum = 0;
            picked.forEach((idx) => { sum += q.cards[idx]; });
            const stonesHtml = q.cards.map((v, i) =>
              '<button type="button" class="boss-stone btn-magic px-5 py-4 text-2xl ' +
              (picked.has(i) ? 'bg-amber-400 text-amber-950 ring-4 ring-amber-200' : 'bg-white text-purple-900 border-3 border-violet-300') +
              '" data-i="' + i + '">💎 ' + v + '</button>'
            ).join("");
            el.innerHTML =
              '<div class="space-y-4 text-center">' +
                '<div class="bg-violet-50 rounded-3xl p-4 border-2 border-violet-300">' +
                  '<div class="font-display text-xl text-violet-700">Bridge Target: <strong>' + H.fmtNum(q.goal) + '</strong></div>' +
                  '<div class="font-display text-4xl font-bold ' + (sum === q.goal ? 'text-emerald-600' : 'text-fuchsia-600') + ' mt-1">Bridge Power: ' + H.fmtNum(sum) + '</div>' +
                '</div>' +
                '<div class="flex flex-wrap justify-center gap-3">' + stonesHtml + '</div>' +
                '<div class="flex justify-center gap-3">' +
                  '<button type="button" id="b1-clear" class="px-5 py-3 rounded-2xl bg-purple-100 text-purple-800 font-bold">Clear Stones</button>' +
                  '<button type="button" id="b1-check" class="btn-magic px-8 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xl">Power the Bridge! ⚡</button>' +
                '</div>' +
              '</div>';
            el.querySelectorAll(".boss-stone").forEach((b) => b.addEventListener("click", () => {
              const i = Number(b.dataset.i);
              if (picked.has(i)) picked.delete(i); else picked.add(i);
              api.playSfx("pop");
              draw();
            }));
            el.querySelector("#b1-clear").addEventListener("click", () => { picked.clear(); draw(); });
            el.querySelector("#b1-check").addEventListener("click", () => {
              if (sum === q.goal && picked.size >= 2) api.pass("BOOM! The Crystal Bridge glows at " + H.fmtNum(q.goal) + "!");
              else api.softWrong("Your stones make " + H.fmtNum(sum) + ". We need exactly " + H.fmtNum(q.goal) + "!");
            });
          }
          draw();
        }
      };
    }

    global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
    global.AMALIA_WORLDS.regrouping = { genLevel: genLevel, notebook: { 1: "closed", 2: "open", 3: "closed", 4: "open", 5: "open", 6: "open", 7: "open", 8: "open" } };
  }

  register();
})(window);
