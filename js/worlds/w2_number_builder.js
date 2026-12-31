/* World 2: Number Builder (number_builder) — 8 Real Interactive CPA Mechanics (v16) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const Art = global.AMALIA_ART;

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

  function genL1BlockBank(adaptive) {
    const target = adaptive > 0 ? H.randInt(1015, 1348) : H.randInt(215, 985);
    return {
      sig: "w2l1-" + target,
      badge: "Block Bank 🧱",
      prompt: "Build " + H.fmtNum(target) + " with blocks!",
      spoken: "Build " + target + " with your blocks!",
      interactionType: "custom",
      answer: String(target),
      target: target,
      allow1000: target >= 1000,
      hints: [
        "Hundreds: " + Math.floor((target % 1000) / 100) + ", Tens: " + Math.floor((target % 100) / 10) + ", Ones: " + (target % 10) + ".",
        "Match each column until Total = " + H.fmtNum(target) + "!"
      ],
      mount: function (el, q, api) { W.mountBase10Builder(el, q, api); }
    };
  }

  function genL2DigitCards() {
    const digits = H.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
    const asc = digits.slice().sort((a, b) => a - b);
    const desc = digits.slice().sort((a, b) => b - a);
    const makeMax = Math.random() < 0.5;
    const ans = makeMax ? desc[0] * 100 + desc[1] * 10 + desc[2] : asc[0] * 100 + asc[1] * 10 + asc[2];
    return {
      sig: "w2l2-" + digits.join("") + "-" + (makeMax ? "max" : "min"),
      badge: "Digit Card Forge 🃏",
      prompt: makeMax ? "Build the LARGEST number!" : "Build the SMALLEST number!",
      spoken: makeMax ? "Place the cards to make the largest number!" : "Place the cards to make the smallest number!",
      interactionType: "custom",
      answer: String(ans),
      cards: digits,
      hints: [
        "The Hundreds box is worth the most!",
        "The exact number is " + ans + "!"
      ],
      mount: function (el, q, api) { W.mountDigitCardForge(el, q, api); }
    };
  }

  // L3: Secret Number Owl — Interactive Number Chart Eliminator!
  function genL3SecretOwl() {
    const h = H.randInt(2, 8), t = H.randInt(1, 8), o = H.randInt(1, 9);
    const ans = h * 100 + t * 10 + o;
    const low = h * 100 + t * 10;
    const high = low + 11;
    const parity = ans % 2 === 0 ? "EVEN" : "ODD";
    return {
      sig: "w2l3-" + ans,
      badge: "Secret Number Owl 🦉",
      prompt: "Use Pip's 3 clues to find the secret number!",
      spoken: "I am between " + low + " and " + high + ". My ones digit is " + o + ". Tap my number!",
      interactionType: "custom",
      answer: String(ans),
      low: low, high: high, ones: o, parity: parity, target: ans,
      hints: [
        "Find the number whose last digit is " + o + ".",
        "The secret number is " + ans + "!"
      ],
      mount: function (el, q, api) { W.mountSecretGrid(el, q, api); }
    };
  }

  function genL4AnimalTrain() {
    const n1 = H.randInt(140, 320), n2 = n1 + H.randInt(60, 180), n3 = n2 + H.randInt(70, 210);
    const asc = Math.random() < 0.5;
    const items = H.shuffle([
      { val: n1, icon: "bunny", label: String(n1) },
      { val: n2, icon: "fox", label: Math.floor(n2 / 100) + "00 + " + (Math.floor((n2 % 100) / 10) * 10) + " + " + (n2 % 10) },
      { val: n3, icon: "dragon", label: Math.floor(n3 / 100) + "H " + Math.floor((n3 % 100) / 10) + "T " + (n3 % 10) + "O" }
    ]);
    const expected = asc ? [n1, n2, n3] : [n3, n2, n1];
    return {
      sig: "w2l4-" + n1 + "-" + n2 + "-" + n3 + "-" + (asc ? "a" : "d"),
      badge: "Animal Train 🚂",
      prompt: asc ? "Tap animals: SMALLEST to LARGEST!" : "Tap animals: LARGEST to SMALLEST!",
      spoken: asc ? "Order the animals from smallest to largest!" : "Order the animals from largest to smallest!",
      interactionType: "custom",
      answer: expected.join(","),
      items: items, expected: expected,
      hints: ["Compare the Hundreds digit first!", "Order: " + expected.join(" → ") + "."],
      mount: function (el, q, api) {
        const order = [];
        function draw() {
          el.innerHTML =
            '<div class="space-y-4 text-center">' +
              '<div class="flex flex-wrap justify-center gap-3">' +
                q.items.map((it, idx) => {
                  const pos = order.indexOf(idx);
                  return '<button type="button" class="trn-car btn-magic p-4 flex flex-col items-center gap-1 min-w-[155px] ' +
                    (pos >= 0 ? 'bg-emerald-100 border-3 border-emerald-500 text-emerald-950' : 'bg-white border-3 border-sky-300 text-purple-900') +
                    '" data-i="' + idx + '">' + (Art ? Art.icon(it.icon, 44) : "🐾") + '<span class="font-display text-2xl font-bold">' + it.label + '</span>' +
                    (pos >= 0 ? '<span class="text-sm font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500 text-white">#' + (pos + 1) + '</span>' : '') + '</button>';
                }).join("") +
              '</div>' +
              '<div class="flex justify-center gap-3">' +
                '<button type="button" id="trn-reset" class="px-5 py-3 rounded-2xl bg-purple-100 text-purple-800 font-bold text-lg">Reset</button>' +
                '<button type="button" id="trn-check" class="btn-magic px-8 py-3 bg-sky-500 text-white text-2xl">Check ✓</button>' +
              '</div>' +
            '</div>';
          el.querySelectorAll(".trn-car").forEach((b) => b.addEventListener("click", () => {
            const i = Number(b.dataset.i);
            const p = order.indexOf(i);
            if (p >= 0) order.splice(p, 1); else order.push(i);
            api.playSfx("hop"); draw();
          }));
          el.querySelector("#trn-reset").addEventListener("click", () => { order.length = 0; draw(); });
          el.querySelector("#trn-check").addEventListener("click", () => {
            if (order.length !== 3) { api.softWrong("Tap all 3 animals in order!"); return; }
            const ok = order.map((i) => q.items[i].val).every((v, k) => v === q.expected[k]);
            if (ok) api.pass("Choo choo! Perfect order!");
            else api.softWrong("Compare the Hundreds place of each animal!");
          });
        }
        draw();
      }
    };
  }

  // L5: Number Creatures — Build the missing baby creature with Base-10 blocks!
  function genL5NumberCreatures() {
    const whole = H.pick([240, 350, 420, 560, 640, 750]);
    const p1 = H.pick([100, 120, 150, 200]);
    const p2 = whole - p1;
    return {
      sig: "w2l5-" + whole + "-" + p1,
      badge: "Number Creatures 👾",
      prompt: "Split " + whole + "! One baby is " + p1 + " — build the other!",
      spoken: "Split " + whole + " into " + p1 + " and what? Build the missing creature with blocks!",
      interactionType: "custom",
      answer: String(p2),
      target: p2,
      visualHtml:
        '<div class="flex justify-center items-center gap-4 font-display text-2xl font-bold mb-2">' +
          '<span class="px-4 py-2 rounded-2xl bg-indigo-500 text-white">👾 ' + whole + '</span>' +
          '<span>=</span>' +
          '<span class="px-4 py-2 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950">' + p1 + '</span>' +
          '<span>+</span>' +
          '<span class="px-4 py-2 rounded-2xl bg-amber-100 border-2 border-dashed border-amber-500 text-amber-800">?</span>' +
        '</div>',
      hints: [
        "Subtract: " + whole + " − " + p1 + ".",
        "Build " + p2 + " with the blocks!"
      ],
      mount: function (el, q, api) { W.mountBase10Builder(el, q, api); }
    };
  }

  // L6: Even & Odd Socks — Interactive Sock Pairer!
  function genL6EvenOddSocks() {
    const n = H.randInt(104, 989);
    return {
      sig: "w2l6-" + n,
      badge: "Even & Odd Socks 🧦",
      prompt: "Pair the socks! Is " + n + " EVEN or ODD?",
      spoken: "Pair the socks for " + n + ". Is it even or odd?",
      interactionType: "custom",
      answer: n % 2 === 0 ? "even" : "odd",
      num: n,
      hints: [
        "Look at the ones digit (" + (n % 10) + ") and pair the socks!",
        n % 2 === 0 ? "0 socks left over = EVEN!" : "1 sock left over = ODD!"
      ],
      mount: function (el, q, api) { W.mountSockPairer(el, q, api); }
    };
  }

  // L7: Firefly Flash — Flash lantern & type how many on the NumPad!
  function genL7FireflyFlash() {
    const g1 = H.randInt(4, 9), g2 = H.randInt(3, 8);
    const total = g1 + g2;
    return {
      sig: "w2l7-" + g1 + "+" + g2,
      badge: "Firefly Flash ✨",
      prompt: "Flash the fireflies and type how many!",
      spoken: "Flash the lantern and type how many fireflies you saw!",
      interactionType: "custom",
      answer: String(total),
      g1: g1, g2: g2, total: total,
      hints: [
        "Tap Flash Again to peek!",
        "Left group (" + g1 + ") + Right group (" + g2 + ") = " + total + "!"
      ],
      mount: function (el, q, api) {
        let visible = true;
        let timer = null;
        function makeDots(n, color) {
          let s = "";
          for (let i = 0; i < n; i++) s += '<span class="w-7 h-7 rounded-full inline-block shadow ' + color + '"></span>';
          return '<div class="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-indigo-950/60">' + s + '</div>';
        }
        el.innerHTML =
          '<div class="space-y-4 text-center">' +
            '<div id="ff-box" class="bg-gradient-to-b from-indigo-950 to-purple-950 rounded-3xl p-5 min-h-[140px] flex items-center justify-center"></div>' +
            '<button type="button" id="ff-flash" class="btn-magic px-6 py-3 bg-amber-400 text-amber-950 text-xl">🔦 Flash Lantern Again</button>' +
            '<div id="ff-np"></div>' +
          '</div>';
        const box = el.querySelector("#ff-box");
        function drawBox() {
          box.innerHTML = visible
            ? '<div class="flex gap-6 items-center justify-center">' + makeDots(q.g1, "bg-yellow-300") + makeDots(q.g2, "bg-amber-300") + '</div>'
            : '<div class="text-purple-200 font-display text-xl">✨ Tap Flash Again or type your count!</div>';
        }
        drawBox();
        timer = setTimeout(() => { visible = false; if (box.isConnected) drawBox(); }, 2200);
        el.querySelector("#ff-flash").addEventListener("click", () => {
          visible = true; api.playSfx("sparkle"); drawBox();
          if (timer) clearTimeout(timer);
          timer = setTimeout(() => { visible = false; if (box.isConnected) drawBox(); }, 2200);
        });
        W.mountInlineNumPad(el.querySelector("#ff-np"), {
          onPlaySfx: (s) => api.playSfx(s),
          onEmpty: () => api.softWrong("Type how many fireflies!"),
          onSubmit: (v) => {
            if (Number(v) === q.total) api.pass("Sharp eyes! " + q.g1 + " + " + q.g2 + " = " + q.total + "!");
            else api.softWrong("Flash again and group " + q.g1 + " and " + q.g2 + "!");
          }
        });
      }
    };
  }

  function genL8PipBoss() {
    const h = H.randInt(2, 7), t = H.randInt(1, 8), wantEven = Math.random() < 0.5;
    const sampleAns = h * 100 + t * 10 + (wantEven ? 6 : 7);
    return {
      sig: "w2l8-" + h + "-" + t + "-" + (wantEven ? "e" : "o"),
      badge: "🦉 BOSS: Pip the Owl",
      prompt: "Build: " + h + "H, " + t + "T, Ones " + (wantEven ? "EVEN > 4" : "ODD > 4") + "!",
      spoken: "Build a number with " + h + " hundreds, " + t + " tens, and an " + (wantEven ? "even" : "odd") + " ones digit bigger than 4!",
      interactionType: "custom",
      answer: String(sampleAns),
      target: sampleAns,
      goalText: h + "H " + t + "T, Ones " + (wantEven ? "6 or 8" : "5, 7, or 9"),
      validate: function (tot) {
        const ch = Math.floor(tot / 100), ct = Math.floor((tot % 100) / 10), co = tot % 10;
        return ch === h && ct === t && co > 4 && (wantEven ? co % 2 === 0 : co % 2 === 1);
      },
      hints: [
        "Put " + h + " in Hundreds and " + t + " in Tens.",
        "For example, " + sampleAns + " works!"
      ],
      mount: function (el, q, api) { W.mountBase10Builder(el, q, api); }
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.number_builder = { genLevel: genLevel, notebook: { 1: "closed", 2: "closed", 3: "closed", 4: "closed", 5: "open", 6: "closed", 7: "closed", 8: "closed" } };
})(window);
