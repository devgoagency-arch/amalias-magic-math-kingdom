/* World 2: Number Builder (number_builder) — 8 Distinct Levels + Pip the Owl Boss */
(function (global) {
  "use strict";

  function register() {
    const H = global.AMALIA_HELPERS;
    const W = global.AMALIA_WIDGETS;

    function genLevel(level, adaptive) {
      switch (level) {
        case 1: return genL1BlockBank(adaptive);
        case 2: return genL2DigitCards();
        case 3: return genL3SecretOwl();
        case 4: return genL4AnimalTrain();
        case 5: return genL5NumberCreatures();
        case 6: return genL6EvenOddSocks();
        case 7: return genL7FireflyFlash();
        case 8: return genL8PipBoss();
        default: return genL1BlockBank(adaptive);
      }
    }

    // L1: Block Bank (up to 1,000+)
    function genL1BlockBank(adaptive) {
      const target = adaptive > 0 ? H.randInt(1015, 1348) : H.randInt(215, 985);
      return {
        sig: "w2l1-" + target,
        badge: "Block Bank 🧱",
        prompt: "Build the number " + H.fmtNum(target) + " using place-value blocks!",
        spoken: "Build " + target + " with your blocks!",
        interactionType: "custom",
        answer: String(target),
        target: target,
        allow1000: target >= 1000,
        hints: [
          "Break " + target + " into Hundreds, Tens, and Ones.",
          "Hundreds: " + Math.floor((target % 1000) / 100) + ", Tens: " + Math.floor((target % 100) / 10) + ", Ones: " + (target % 10) + ".",
          "Match each column until Your Total says " + H.fmtNum(target) + "!"
        ],
        mount: function (el, q, api) { W.mountBase10Builder(el, q, api); }
      };
    }

    // L2: Digit Card Forge
    function genL2DigitCards() {
      const digits = H.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      const sortedAsc = digits.slice().sort((a, b) => a - b);
      const sortedDesc = digits.slice().sort((a, b) => b - a);
      const makeMax = Math.random() < 0.5;
      const ans = makeMax
        ? sortedDesc[0] * 100 + sortedDesc[1] * 10 + sortedDesc[2]
        : sortedAsc[0] * 100 + sortedAsc[1] * 10 + sortedAsc[2];
      return {
        sig: "w2l2-" + digits.join("") + "-" + (makeMax ? "max" : "min"),
        badge: "Digit Card Forge 🃏",
        prompt: makeMax ? "Place the 3 cards to build the LARGEST possible number!" : "Place the 3 cards to build the SMALLEST possible number!",
        spoken: makeMax ? "Make the largest 3-digit number!" : "Make the smallest 3-digit number!",
        interactionType: "custom",
        answer: String(ans),
        cards: digits,
        hints: [
          "The Hundreds place is worth the most!",
          makeMax ? "Put the biggest card (" + sortedDesc[0] + ") in the Hundreds box." : "Put the smallest card (" + sortedAsc[0] + ") in the Hundreds box.",
          "The exact number is " + ans + "!"
        ],
        mount: function (el, q, api) { W.mountDigitCardForge(el, q, api); }
      };
    }

    // L3: Secret Number Owl (3 Clues)
    function genL3SecretOwl() {
      const h = H.randInt(2, 8);
      const t = H.randInt(1, 8);
      const o = H.randInt(1, 9);
      const ans = h * 100 + t * 10 + o;
      const low = h * 100 + t * 10;
      const high = low + 10;
      const parity = ans % 2 === 0 ? "even" : "odd";
      return {
        sig: "w2l3-" + ans,
        badge: "Secret Number Owl 🦉",
        prompt: "Pip's Mystery: I'm between " + low + " and " + high + ". My ones digit is " + o + ". I am " + parity + "!",
        spoken: "I am between " + low + " and " + high + ". My ones digit is " + o + ". Who am I?",
        interactionType: "drag",
        answer: String(ans),
        choices: H.shuffle([String(ans), String(ans + 10), String(low + ((o + 2) % 9) + 1), String((h + 1) * 100 + t * 10 + o)]),
        visualHtml:
          '<div class="bg-sky-50 border-2 border-sky-300 rounded-3xl p-4 max-w-md mx-auto text-left space-y-1.5">' +
            '<div class="font-display font-bold text-sky-900 text-lg">🦉 Pip&apos;s 3 Clues:</div>' +
            '<div class="text-sm font-bold text-purple-900">1. Between <strong>' + low + '</strong> and <strong>' + high + '</strong></div>' +
            '<div class="text-sm font-bold text-purple-900">2. Ones digit is <strong>' + o + '</strong></div>' +
            '<div class="text-sm font-bold text-purple-900">3. I am an <strong>' + parity + '</strong> number</div>' +
          '</div>',
        hints: [
          "Between " + low + " and " + high + " means it starts with " + h + "" + t + "_.",
          "Put " + o + " in the ones place!",
          "The secret number is " + ans + "!"
        ]
      };
    }

    // L4: Animal Number Train (Order mixed representations)
    function genL4AnimalTrain() {
      const n1 = H.randInt(140, 320);
      const n2 = n1 + H.randInt(60, 180);
      const n3 = n2 + H.randInt(70, 210);
      const asc = Math.random() < 0.5;
      const items = H.shuffle([
        { val: n1, animal: "🐼", label: String(n1) },
        { val: n2, animal: "🦊", label: Math.floor(n2 / 100) + "00 + " + (Math.floor((n2 % 100) / 10) * 10) + " + " + (n2 % 10) },
        { val: n3, animal: "🦁", label: Math.floor(n3 / 100) + " H, " + Math.floor((n3 % 100) / 10) + " T, " + (n3 % 10) + " O" }
      ]);
      const expected = [n1, n2, n3];
      if (!asc) expected.reverse();

      return {
        sig: "w2l4-" + n1 + "-" + n2 + "-" + n3 + "-" + (asc ? "a" : "d"),
        badge: "Animal Number Train 🚂",
        prompt: asc ? "Tap the animals from SMALLEST to LARGEST!" : "Tap the animals from LARGEST to SMALLEST!",
        spoken: asc ? "Tap the animals from smallest to largest!" : "Tap the animals from largest to smallest!",
        interactionType: "custom",
        answer: expected.join(","),
        items: items,
        expected: expected,
        hints: [
          "First convert each animal's card into a regular 3-digit number.",
          "Compare the Hundreds digit first!",
          "Order: " + expected.join(" → ") + "."
        ],
        mount: function (el, q, api) {
          const order = [];
          function draw() {
            const cars = q.items.map((it, idx) => {
              const pos = order.indexOf(idx);
              return '<button type="button" class="trn-car btn-magic p-4 flex flex-col items-center gap-1 min-w-[140px] ' +
                (pos >= 0 ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950' : 'bg-white border-3 border-sky-300 text-purple-900') +
                '" data-i="' + idx + '">' +
                '<span class="text-3xl">' + it.animal + '</span>' +
                '<span class="font-display text-lg font-bold">' + it.label + '</span>' +
                (pos >= 0 ? '<span class="text-xs font-extrabold px-2 py-0.5 rounded-full bg-emerald-500 text-white">Car #' + (pos + 1) + '</span>' : '') +
              '</button>';
            }).join("");
            el.innerHTML =
              '<div class="space-y-4 text-center">' +
                '<div class="flex flex-wrap justify-center gap-3">' + cars + '</div>' +
                '<div class="flex justify-center gap-3">' +
                  '<button type="button" id="trn-reset" class="px-5 py-2 rounded-2xl bg-purple-100 text-purple-800 font-bold">Reset Train</button>' +
                  '<button type="button" id="trn-check" class="btn-magic px-7 py-2 bg-sky-500 text-white text-lg">All Aboard! ✓</button>' +
                '</div>' +
              '</div>';
            el.querySelectorAll(".trn-car").forEach((b) => b.addEventListener("click", () => {
              const i = Number(b.dataset.i);
              const p = order.indexOf(i);
              if (p >= 0) order.splice(p, 1); else order.push(i);
              api.playSfx("hop");
              draw();
            }));
            el.querySelector("#trn-reset").addEventListener("click", () => { order.length = 0; draw(); });
            el.querySelector("#trn-check").addEventListener("click", () => {
              if (order.length !== 3) { api.softWrong("Tap all 3 animal cars in order first!"); return; }
              const vals = order.map((i) => q.items[i].val);
              const ok = vals.every((v, k) => v === q.expected[k]);
              if (ok) api.pass("Choo choo! Perfect number order!");
              else api.softWrong("Check the Hundreds place of each animal and try again!");
            });
          }
          draw();
        }
      };
    }

    // L5: Number Creatures (Split & Merge creatively!)
    function genL5NumberCreatures() {
      const whole = H.pick([240, 350, 420, 560, 640, 750, 820]);
      const p1 = H.pick([100, 120, 150, 200, 250]);
      const p2 = whole - p1;
      return {
        sig: "w2l5-" + whole + "-" + p1,
        badge: "Number Creatures 👾",
        prompt: "Split the " + whole + "-Creature! If one baby creature is " + p1 + ", what is the other?",
        spoken: "Split " + whole + " into " + p1 + " and what?",
        interactionType: "bubbles",
        answer: String(p2),
        choices: H.makeNumericChoices(p2, [-100, 100, -10, 10, -20, 20, -50, 50], 10),
        visualHtml:
          '<div class="flex flex-col items-center gap-2 my-2">' +
            '<div class="px-6 py-3 rounded-3xl bg-gradient-to-r from-sky-400 to-indigo-500 text-white font-display text-3xl font-bold shadow">👾 ' + whole + '</div>' +
            '<div class="text-purple-400 font-bold">↙ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘</div>' +
            '<div class="flex gap-4">' +
              '<div class="px-5 py-3 rounded-2xl bg-emerald-100 border-2 border-emerald-400 font-display text-2xl font-bold text-emerald-900">🟢 ' + p1 + '</div>' +
              '<div class="px-5 py-3 rounded-2xl bg-amber-100 border-2 border-dashed border-amber-500 font-display text-2xl font-bold text-amber-800">❓</div>' +
            '</div>' +
          '</div>',
        hints: [
          "Both baby creatures must add back up to " + whole + ".",
          "Subtract: " + whole + " − " + p1 + ".",
          p1 + " + " + p2 + " = " + whole + "!"
        ]
      };
    }

    // L6: Even & Odd Socks
    function genL6EvenOddSocks() {
      const n = H.randInt(104, 989);
      const isEven = n % 2 === 0;
      const ans = isEven ? "Even (All Paired!)" : "Odd (1 Left Over!)";
      return {
        sig: "w2l6-" + n,
        badge: "Even & Odd Socks 🧦",
        prompt: "Is " + n + " an EVEN or ODD number of magic socks?",
        spoken: "Is " + n + " even or odd?",
        interactionType: "drag",
        answer: ans,
        choices: ["Even (All Paired!)", "Odd (1 Left Over!)"],
        visualHtml:
          '<div class="bg-white rounded-3xl border-2 border-sky-200 p-5 text-center max-w-sm mx-auto">' +
            '<div class="text-4xl mb-2">🧦🧦</div>' +
            '<div class="font-display text-5xl font-bold text-purple-900">' + n + '</div>' +
            '<div class="text-xs font-bold text-sky-600 mt-2">Look at the ONES digit (' + (n % 10) + ')!</div>' +
          '</div>',
        hints: [
          "You only need to check the last digit (the Ones place): " + (n % 10) + ".",
          "Numbers ending in 0, 2, 4, 6, 8 are EVEN. Numbers ending in 1, 3, 5, 7, 9 are ODD.",
          n + " ends in " + (n % 10) + ", so it is " + (isEven ? "EVEN" : "ODD") + "!"
        ]
      };
    }

    // L7: Firefly Flash (Number Talks Subitizing!)
    function genL7FireflyFlash() {
      const g1 = H.randInt(4, 9);
      const g2 = H.randInt(3, 8);
      const total = g1 + g2;
      return {
        sig: "w2l7-" + g1 + "+" + g2,
        badge: "Firefly Flash ✨",
        prompt: "Tap the lantern to flash the fireflies! How many fireflies did you see?",
        spoken: "Flash the lantern and count the fireflies by groups!",
        interactionType: "custom",
        answer: String(total),
        g1: g1, g2: g2, total: total,
        choices: H.makeNumericChoices(total, [-2, -1, 1, 2, 3, -3], 3),
        hints: [
          "Tap 'Flash Again' if you want another peek!",
          "Count the left glowing group (" + g1 + ") and the right group (" + g2 + ").",
          g1 + " + " + g2 + " = " + total + " fireflies!"
        ],
        mount: function (el, q, api) {
          let visible = true;
          let timer = null;
          function makeDots(n, color) {
            let s = "";
            for (let i = 0; i < n; i++) s += '<span class="w-6 h-6 rounded-full inline-block shadow ' + color + '"></span>';
            return '<div class="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-indigo-950/60">' + s + '</div>';
          }
          function draw() {
            const btns = q.choices.map((c) =>
              '<button type="button" class="ff-ans choice-btn-xl bg-white border-3 border-purple-300 text-purple-900 px-6" data-c="' + c + '">' + c + '</button>'
            ).join("");
            el.innerHTML =
              '<div class="space-y-4 text-center">' +
                '<div class="bg-gradient-to-b from-indigo-950 to-purple-950 rounded-3xl p-5 min-h-[140px] flex flex-col items-center justify-center">' +
                  (visible
                    ? '<div class="flex gap-6 items-center justify-center">' + makeDots(q.g1, "bg-yellow-300") + makeDots(q.g2, "bg-amber-300") + '</div>'
                    : '<div class="text-purple-200 font-display text-lg">✨ Fireflies hid in the night! Tap Flash Again or pick your answer!</div>') +
                '</div>' +
                '<button type="button" id="ff-flash" class="btn-magic px-6 py-2 bg-amber-400 text-amber-950 text-base">🔦 Flash Lantern Again</button>' +
                '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' + btns + '</div>' +
              '</div>';
            el.querySelector("#ff-flash").addEventListener("click", () => {
              visible = true; api.playSfx("sparkle"); draw();
              if (timer) clearTimeout(timer);
              timer = setTimeout(() => { visible = false; if (el.querySelector("#ff-flash")) draw(); }, 2200);
            });
            el.querySelectorAll(".ff-ans").forEach((b) => b.addEventListener("click", () => {
              if (b.dataset.c === String(q.total)) api.pass("Sharp eyes! " + q.g1 + " + " + q.g2 + " = " + q.total + " fireflies!");
              else { b.disabled = true; b.classList.add("opacity-40"); api.softWrong("Flash the lantern again and group them: " + q.g1 + " and " + q.g2 + "!"); }
            }));
          }
          draw();
          timer = setTimeout(() => { visible = false; if (el.querySelector("#ff-flash")) draw(); }, 2200);
        }
      };
    }

    // L8: Boss — Pip the Wise Owl (Build a 3-clue number with blocks, multiple answers accepted!)
    function genL8PipBoss() {
      const h = H.randInt(2, 7);
      const t = H.randInt(1, 8);
      const wantEven = Math.random() < 0.5;
      const sampleAns = h * 100 + t * 10 + (wantEven ? 6 : 7);
      return {
        sig: "w2l8-" + h + "-" + t + "-" + (wantEven ? "e" : "o"),
        badge: "🦉 BOSS: Pip the Wise Owl",
        prompt: "Build ANY number with blocks where: Hundreds = " + h + ", Tens = " + t + ", and Ones is " + (wantEven ? "EVEN and > 4" : "ODD and > 4") + "!",
        spoken: "Build a number with " + h + " hundreds, " + t + " tens, and an " + (wantEven ? "even" : "odd") + " ones digit greater than 4!",
        interactionType: "custom",
        answer: String(sampleAns),
        target: sampleAns,
        goalText: "Hundreds=" + h + ", Tens=" + t + ", Ones " + (wantEven ? "6 or 8" : "5, 7, or 9"),
        validate: function (tot) {
          const ch = Math.floor(tot / 100), ct = Math.floor((tot % 100) / 10), co = tot % 10;
          return ch === h && ct === t && co > 4 && (wantEven ? co % 2 === 0 : co % 2 === 1);
        },
        hints: [
          "Put " + h + " blocks in Hundreds and " + t + " blocks in Tens.",
          wantEven ? "Even digits bigger than 4 are 6 and 8." : "Odd digits bigger than 4 are 5, 7, and 9.",
          "For example, " + sampleAns + " solves Pip's riddle!"
        ],
        mount: function (el, q, api) { W.mountBase10Builder(el, q, api); }
      };
    }

    global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
    global.AMALIA_WORLDS.number_builder = { genLevel: genLevel, notebook: { 1: "closed", 2: "closed", 3: "closed", 4: "closed", 5: "open", 6: "closed", 7: "closed", 8: "closed" } };
  }

  register();
})(window);
