/* World 10: Measure & Graph (measure_graph) — 8 Distinct Levels + Kingdom Fair Boss */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;

  function genLevel(level) {
    switch (level) {
      case 1: return genL1RibbonCompare();
      case 2: return genL2GuessMeasure();
      case 3: return genL3CmRuler();
      case 4: return genL4TileGarden();
      case 5: return genL5WeightScale();
      case 6: return genL6PourJuice();
      case 7: return genL7MysteryPictogram();
      case 8: return genL8KingdomFairBoss();
      default: return genL1RibbonCompare();
    }
  }

  function genL1RibbonCompare() {
    const a = H.randInt(14, 24);
    const b = a - H.randInt(3, 8);
    const diff = a - b;
    return {
      sig: "w10l1-" + a + "-" + b,
      badge: "Ribbon Compare 🎀",
      prompt: "The Pink Ribbon is " + a + " cm and the Blue Ribbon is " + b + " cm. How much LONGER is the Pink Ribbon?",
      spoken: "The pink ribbon is " + a + " centimeters and the blue ribbon is " + b + ". How much longer is the pink one?",
      interactionType: "drag",
      answer: diff + " cm",
      choices: H.makeNumericChoices(diff, [-2, -1, 1, 2, 3, a + b - diff], 1).map((x) => x + " cm"),
      visualHtml:
        '<div class="max-w-md mx-auto bg-white rounded-3xl p-4 border-2 border-lime-300 space-y-3">' +
          '<div class="flex items-center gap-2"><span class="w-16 text-xs font-bold">Pink</span><div class="h-7 rounded-r-xl bg-pink-500 text-white font-display font-bold text-sm flex items-center justify-end pr-2" style="width:' + (a * 10) + 'px">' + a + ' cm</div></div>' +
          '<div class="flex items-center gap-2"><span class="w-16 text-xs font-bold">Blue</span><div class="h-7 rounded-r-xl bg-sky-500 text-white font-display font-bold text-sm flex items-center justify-end pr-2" style="width:' + (b * 10) + 'px">' + b + ' cm</div></div>' +
        '</div>',
      hints: [
        "Align both ribbons at 0 and compare the extra piece!",
        a + " − " + b + " = " + diff + " cm!"
      ]
    };
  }

  function genL2GuessMeasure() {
    const clips = H.randInt(5, 11);
    return {
      sig: "w10l2-" + clips,
      badge: "Guess Then Measure 📎",
      prompt: "Count the paperclips lined up end-to-end! How many paperclips long is the magic wand?",
      spoken: "How many paperclips long is the magic wand?",
      interactionType: "bubbles",
      answer: String(clips),
      choices: H.makeNumericChoices(clips, [-2, -1, 1, 2, 3], 2),
      visualHtml:
        '<div class="max-w-md mx-auto bg-white rounded-3xl p-4 border-2 border-lime-300 text-center space-y-2">' +
          '<div class="h-5 rounded-full bg-gradient-to-r from-violet-500 to-amber-400 mx-auto" style="width:' + (clips * 26) + 'px"></div>' +
          '<div class="flex justify-center gap-0.5 text-xl">' + Array(clips).fill("📎").join("") + '</div>' +
        '</div>',
      hints: [
        "Count each paperclip carefully with no gaps!",
        "The wand is " + clips + " paperclips long!"
      ]
    };
  }

  function genL3CmRuler() {
    const mode = Math.random() < 0.5 ? "cut" : "read";
    const ansCm = H.randInt(5, 14);
    return {
      sig: "w10l3-" + mode + "-" + ansCm,
      badge: "Centimeter Ruler 📏",
      prompt: mode === "cut" ? "Use + and − to cut a magic ribbon that is EXACTLY " + ansCm + " cm long!" : "Read the centimeter ruler! How long is the pink ribbon?",
      spoken: mode === "cut" ? "Cut a ribbon that is exactly " + ansCm + " centimeters long!" : "How many centimeters long is the ribbon on the ruler?",
      interactionType: "custom",
      answer: String(ansCm),
      mode: mode,
      objectCm: ansCm,
      answerCm: ansCm,
      maxCm: 16,
      objectLabel: "Magic Ribbon",
      hints: [
        "The ribbon starts right at 0 cm.",
        "Look at the number directly under the right end of the ribbon: " + ansCm + " cm!"
      ],
      mount: function (el, q, api) { W.mountRulerMeasure(el, q, api); }
    };
  }

  function genL4TileGarden() {
    const target = H.pick([6, 8, 9, 10, 12]);
    return {
      sig: "w10l4-" + target,
      badge: "Tile the Garden 🟩",
      prompt: "Tap tiles to cover a garden area of EXACTLY " + target + " square units!",
      spoken: "Tap tiles to cover an area of " + target + " square units!",
      interactionType: "custom",
      answer: String(target),
      target: target,
      hints: [
        "Each green square you tap adds 1 square unit of area.",
        "Keep tapping until the Area counter says " + target + "!"
      ],
      mount: function (el, q, api) {
        const on = new Set();
        function draw() {
          let cells = "";
          for (let i = 0; i < 16; i++) {
            cells += '<button type="button" class="tl-c w-14 h-14 rounded-xl border-2 text-xl ' + (on.has(i) ? 'bg-lime-400 border-lime-700' : 'bg-white border-lime-200') + '" data-i="' + i + '">' + (on.has(i) ? '🌿' : '') + '</button>';
          }
          el.innerHTML =
            '<div class="space-y-3 text-center">' +
              '<div class="font-display text-2xl font-bold text-lime-900">Area Covered: <span class="text-fuchsia-600">' + on.size + '</span> / ' + q.target + ' sq units</div>' +
              '<div class="inline-grid grid-cols-4 gap-2 p-3 bg-lime-50 rounded-3xl border-2 border-lime-300">' + cells + '</div>' +
              '<div><button type="button" id="tl-chk" class="btn-magic px-8 py-3 bg-emerald-500 text-white text-xl">Check Garden Area ✓</button></div>' +
            '</div>';
          el.querySelectorAll(".tl-c").forEach((b) => b.addEventListener("click", () => {
            const i = Number(b.dataset.i);
            if (on.has(i)) on.delete(i); else on.add(i);
            api.playSfx("pop"); draw();
          }));
          el.querySelector("#tl-chk").addEventListener("click", () => {
            if (on.size === q.target) api.pass("Beautiful! Your garden covers " + q.target + " square units!");
            else api.softWrong("You covered " + on.size + " square units. We need " + q.target + "!");
          });
        }
        draw();
      }
    };
  }

  function genL5WeightScale() {
    const left = H.pick([500, 750, 1000, 1200]);
    const w1 = H.pick([200, 250, 300, 500]);
    const ans = left - w1;
    return {
      sig: "w10l5-" + left + "-" + w1,
      badge: "Market Weight Scale ⚖️",
      prompt: "A watermelon weighs " + left + " g. The other pan has " + w1 + " g. How many grams balance the scale?",
      spoken: "The watermelon weighs " + left + " grams. Add how many grams to " + w1 + " to balance it?",
      interactionType: "drag",
      answer: ans + " g",
      choices: H.makeNumericChoices(ans, [-100, 100, -50, 50, -200, 200], 50).map((x) => x + " g"),
      visualHtml: '<div class="text-center font-display text-2xl font-bold text-emerald-900 bg-emerald-50 rounded-3xl p-4 border-2 border-emerald-300">🍉 ' + left + ' g &nbsp; ⚖️ = &nbsp; 🏋️ ' + w1 + ' g + ?</div>',
      hints: [
        "Both pans must weigh " + left + " g.",
        left + " − " + w1 + " = " + ans + " g!"
      ]
    };
  }

  function genL6PourJuice() {
    const a = H.pick([250, 350, 400, 500]);
    const b = H.pick([150, 200, 300]);
    const tot = a + b;
    return {
      sig: "w10l6-" + a + "+" + b,
      badge: "Pour the Magic Juice 🫗",
      prompt: "You pour " + a + " mL of mango juice and " + b + " mL of berry juice into a pitcher. How many mL in total?",
      spoken: "Pour " + a + " milliliters and " + b + " milliliters together. How much juice in total?",
      interactionType: "bubbles",
      answer: tot + " mL",
      choices: H.makeNumericChoices(tot, [-100, 100, -50, 50, -150, 150], 100).map((x) => x + " mL"),
      visualHtml: '<div class="text-center font-display text-2xl font-bold text-sky-900 my-2">🥭 ' + a + ' mL + 🍓 ' + b + ' mL = ?</div>',
      hints: [
        "Add both liquid amounts together: " + a + " + " + b + ".",
        "Total juice = " + tot + " mL!"
      ]
    };
  }

  function genL7MysteryPictogram() {
    const scale = H.pick([5, 10]);
    const r1 = H.randInt(2, 5) * scale;
    const r2 = H.randInt(2, 6) * scale;
    const r3 = H.randInt(1, 4) * scale;
    return {
      sig: "w10l7-" + scale + "-" + r1 + "-" + r2 + "-" + r3,
      badge: "Mystery Pictogram (1:" + scale + ") 📊",
      prompt: "Build the scaled pictogram! Remember: EACH icon stands for " + scale + " votes!",
      spoken: "Build the pictogram where each icon equals " + scale + "!",
      interactionType: "custom",
      answer: r1 + "," + r2 + "," + r3,
      scale: scale,
      rows: [
        { label: "Unicorns", emoji: "🦄", target: r1 },
        { label: "Dragons", emoji: "🐉", target: r2 },
        { label: "Owls", emoji: "🦉", target: r3 }
      ],
      hints: [
        "Skip-count by " + scale + "s as you tap + on each row!",
        "Unicorns needs " + (r1 / scale) + " icons, Dragons needs " + (r2 / scale) + ", Owls needs " + (r3 / scale) + "."
      ],
      mount: function (el, q, api) { W.mountPictogramBuilder(el, q, api); }
    };
  }

  function genL8KingdomFairBoss() {
    const bags = [
      { desc: "A bag with ONLY 10 gold marbles 🟡🟡🟡", q: "How likely is it to pull a GOLD marble?", ans: "Certain (100% sure!)" },
      { desc: "A bag with 5 red 🔴 and 5 blue 🔵 marbles", q: "How likely is it to pull a GREEN marble?", ans: "Impossible (0% chance!)" },
      { desc: "A bag with 6 purple 🟣 and 4 pink 🩷 marbles", q: "How likely is it to pull a PINK marble?", ans: "Possible (Could happen!)" }
    ];
    const b = H.pick(bags);
    return {
      sig: "w10l8-" + b.ans,
      badge: "🎪 BOSS: Kingdom Fair Luck",
      prompt: b.desc + ". " + b.q,
      spoken: b.desc.replace(/[^a-zA-Z0-9 ]/g, "") + ". " + b.q,
      interactionType: "bubbles",
      answer: b.ans,
      choices: H.shuffle(["Certain (100% sure!)", "Possible (Could happen!)", "Impossible (0% chance!)"]),
      visualHtml: '<div class="max-w-md mx-auto bg-lime-50 rounded-3xl p-4 border-2 border-lime-400 text-center font-display text-xl font-bold text-lime-950">🎒 ' + b.desc + '</div>',
      hints: [
        "Certain = EVERY marble is that color. Impossible = ZERO marbles are that color. Possible = SOME are that color!",
        "The answer is: " + b.ans
      ]
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.measure_graph = { genLevel: genLevel, notebook: { 1: "open", 2: "closed", 3: "closed", 4: "closed", 5: "open", 6: "open", 7: "closed", 8: "closed" } };
})(window);
