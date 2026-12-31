/* World 6: Colombian Market (gem_shop) — 8 Distinct Levels + Sunny Fox Boss */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;

  function genLevel(level) {
    switch (level) {
      case 1: return genL1PayPlaza();
      case 2: return genL2PayTwoWays();
      case 3: return genL3ShopkeeperChange();
      case 4: return genL4EnoughMoney();
      case 5: return genL5EstimateCheck();
      case 6: return genL6TwoStepShop();
      case 7: return genL7InventStory();
      case 8: return genL8SunnyBoss();
      default: return genL1PayPlaza();
    }
  }

  function genL1PayPlaza() {
    const item = H.pick([
      { name: "Fresh Mango 🥭", price: 2500 },
      { name: "Arepa con Queso 🫓", price: 3500 },
      { name: "Sweet Lulo Juice 🥤", price: 4200 },
      { name: "Box of Strawberries 🍓", price: 6500 },
      { name: "Pan de Bono 🥐", price: 1800 }
    ]);
    return {
      sig: "w6l1-" + item.price,
      badge: "Pay at the Plaza 🪙",
      prompt: "Buy the " + item.name + " for " + H.fmtCOP(item.price) + " using Colombian coins and bills!",
      spoken: "Pay " + item.price + " pesos for the " + item.name.replace(/[^a-zA-Z ]/g, "") + "!",
      interactionType: "custom",
      answer: String(item.price),
      target: item.price,
      denoms: [100, 200, 500, 1000, 2000, 5000],
      visualHtml: '<div class="text-center font-display text-2xl font-bold text-amber-900 bg-amber-50 rounded-2xl py-2 border border-amber-200">' + item.name + ' — <strong>' + H.fmtCOP(item.price) + '</strong></div>',
      hints: [
        "Start with the biggest bills ($2,000 or $5,000) without going over " + H.fmtCOP(item.price) + ".",
        "Then add $1,000, $500, $200, or $100 coins to reach the exact total!"
      ],
      mount: function (el, q, api) { W.mountColombianMoney(el, q, api); }
    };
  }

  function genL2PayTwoWays() {
    const price = H.pick([1500, 2000, 2500, 3000, 4000]);
    return {
      sig: "w6l2-" + price,
      badge: "Pay Another Way 💡",
      prompt: "Pay " + H.fmtCOP(price) + " in TWO different combinations of Colombian coins and bills!",
      spoken: "Make " + price + " pesos in two different ways!",
      interactionType: "custom",
      answer: String(price),
      target: price,
      twoWays: true,
      denoms: [200, 500, 1000, 2000, 5000],
      ctaLabel: "Submit Way ✓",
      hints: [
        "Way 1 can use big bills or $1,000 coins.",
        "Way 2 can trade one $1,000 coin for two $500 coins!"
      ],
      mount: function (el, q, api) { W.mountColombianMoney(el, q, api); }
    };
  }

  function genL3ShopkeeperChange() {
    const paid = H.pick([5000, 10000]);
    const price = paid === 5000 ? H.pick([3500, 3800, 4200, 2500]) : H.pick([6500, 7500, 8200, 6000]);
    const change = paid - price;
    return {
      sig: "w6l3-" + paid + "-" + price,
      badge: "Be the Shopkeeper 🏪",
      prompt: "A customer buys fruit for " + H.fmtCOP(price) + " and hands you " + H.fmtCOP(paid) + ". Put the EXACT change on the tray!",
      spoken: "The price is " + price + " pesos and they paid " + paid + ". Give the exact change!",
      interactionType: "custom",
      answer: String(change),
      target: change,
      denoms: [100, 200, 500, 1000, 2000, 5000],
      ctaLabel: "Give Change ✓",
      visualHtml: '<div class="text-center font-display text-lg font-bold text-emerald-900 bg-emerald-50 rounded-2xl py-2 border border-emerald-200">Price: ' + H.fmtCOP(price) + ' • Paid: ' + H.fmtCOP(paid) + ' • Change: ?</div>',
      hints: [
        "Count UP from " + H.fmtCOP(price) + " until you reach " + H.fmtCOP(paid) + "!",
        paid + " − " + price + " = " + change + " pesos."
      ],
      mount: function (el, q, api) { W.mountColombianMoney(el, q, api); }
    };
  }

  function genL4EnoughMoney() {
    const budget = 10000;
    const catalog = [
      { name: "🥭 Mango", price: 3500 },
      { name: "🍫 Chocolate", price: 4000 },
      { name: "🧀 Cheese", price: 5500 },
      { name: "🍓 Berries", price: 4500 },
      { name: "🍌 Bananas", price: 2000 }
    ];
    return {
      sig: "w6l4-" + budget,
      badge: "Enough Money? 🧺",
      prompt: "Fill your basket with EXACTLY 2 items that cost NO MORE than $10,000 (and at least $6,000)!",
      spoken: "Pick two market items that stay inside your 10,000 peso budget!",
      interactionType: "custom",
      answer: "budget_ok",
      budget: budget,
      catalog: catalog,
      hints: [
        "Add the two prices together and check that the total is <= $10,000.",
        "For example: Mango ($3,500) + Chocolate ($4,000) = $7,500!"
      ],
      mount: function (el, q, api) {
        const sel = new Set();
        function draw() {
          let tot = 0;
          sel.forEach((i) => { tot += q.catalog[i].price; });
          el.innerHTML =
            '<div class="space-y-4 text-center">' +
              '<div class="font-display text-2xl font-bold ' + (tot > q.budget ? 'text-rose-600' : 'text-emerald-700') + '">Basket: ' + H.fmtCOP(tot) + ' / Budget: ' + H.fmtCOP(q.budget) + '</div>' +
              '<div class="flex flex-wrap justify-center gap-3">' +
                q.catalog.map((it, i) =>
                  '<button type="button" class="mkt-it btn-magic px-4 py-3 text-base ' + (sel.has(i) ? 'bg-amber-300 text-amber-950 ring-4 ring-amber-200' : 'bg-white border-2 border-amber-300 text-purple-900') + '" data-i="' + i + '">' + it.name + '<br><strong>' + H.fmtCOP(it.price) + '</strong></button>'
                ).join("") +
              '</div>' +
              '<button type="button" id="mkt-chk" class="btn-magic px-8 py-3 bg-emerald-500 text-white text-xl">Checkout Basket ✓</button>' +
            '</div>';
          el.querySelectorAll(".mkt-it").forEach((b) => b.addEventListener("click", () => {
            const i = Number(b.dataset.i);
            if (sel.has(i)) sel.delete(i); else sel.add(i);
            api.playSfx("coin"); draw();
          }));
          el.querySelector("#mkt-chk").addEventListener("click", () => {
            if (sel.size !== 2) { api.softWrong("Pick exactly 2 items for your basket!"); return; }
            if (tot > q.budget) { api.softWrong("Oops, " + H.fmtCOP(tot) + " is over your $10,000 budget! Swap an item."); return; }
            if (tot < 6000) { api.softWrong("You have lots of budget left! Pick items totaling at least $6,000."); return; }
            api.pass("Smart shopper! Total " + H.fmtCOP(tot) + " fits your budget!");
          });
        }
        draw();
      }
    };
  }

  function genL5EstimateCheck() {
    const a = H.pick([1900, 2900, 3100, 3900, 4100]);
    const b = H.pick([1900, 2100, 2900, 3100]);
    const est = Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000;
    return {
      sig: "w6l5-" + a + "+" + b,
      badge: "Estimate & Check 🎯",
      prompt: "About how much do " + H.fmtCOP(a) + " and " + H.fmtCOP(b) + " cost together (to the nearest $1,000)?",
      spoken: "Estimate " + a + " plus " + b + " to the nearest thousand!",
      interactionType: "bubbles",
      answer: H.fmtCOP(est),
      choices: H.shuffle([H.fmtCOP(est), H.fmtCOP(est + 1000), H.fmtCOP(est - 1000), H.fmtCOP(est + 2000)]),
      visualHtml: '<div class="text-center font-display text-3xl font-bold text-amber-900 my-2">' + H.fmtCOP(a) + ' + ' + H.fmtCOP(b) + ' ≈ ?</div>',
      hints: [
        H.fmtCOP(a) + " is very close to " + H.fmtCOP(Math.round(a / 1000) * 1000) + ".",
        H.fmtCOP(b) + " is very close to " + H.fmtCOP(Math.round(b / 1000) * 1000) + ".",
        "Together they are about " + H.fmtCOP(est) + "!"
      ]
    };
  }

  function genL6TwoStepShop() {
    const p1 = H.pick([2500, 3000, 3500]);
    const p2 = H.pick([1500, 2000, 2500]);
    const paid = 10000;
    const change = paid - (p1 + p2);
    return {
      sig: "w6l6-" + p1 + "+" + p2,
      badge: "Two-Step Shopping 🛍️",
      prompt: "You buy juice (" + H.fmtCOP(p1) + ") and an arepa (" + H.fmtCOP(p2) + "), and pay with $10,000. How much change do you get?",
      spoken: "You spend " + p1 + " and " + p2 + " pesos and pay with 10,000. What is your change?",
      interactionType: "magic_board",
      answer: H.fmtCOP(change),
      choices: H.shuffle([H.fmtCOP(change), H.fmtCOP(change + 1000), H.fmtCOP(change - 500), H.fmtCOP(p1 + p2)]),
      visualHtml: '<div class="text-center font-display text-xl font-bold text-purple-900 my-2">🥤 ' + H.fmtCOP(p1) + ' + 🫓 ' + H.fmtCOP(p2) + ' → Pay $10,000</div>',
      hints: [
        "Step 1: Add both items (" + p1 + " + " + p2 + " = " + (p1 + p2) + ").",
        "Step 2: Subtract from $10,000.",
        "Your change is " + H.fmtCOP(change) + "!"
      ]
    };
  }

  function genL7InventStory() {
    const a = H.pick([2400, 3200, 4500]);
    const b = H.pick([1000, 1500, 2000]);
    const good = "Amalia buys a mango for " + H.fmtCOP(a) + " and berries for " + H.fmtCOP(b) + ". How much in total?";
    const d1 = "Amalia has " + H.fmtCOP(a) + " and spends " + H.fmtCOP(b) + ". How much is left?";
    const d2 = "Amalia shares " + H.fmtCOP(a) + " equally among 4 friends.";
    const d3 = "Amalia buys " + b + " mangoes at $1 each.";
    return {
      sig: "w6l7-" + a + "+" + b,
      badge: "Invent the Story ✍️",
      prompt: "Which market story matches the equation " + H.fmtCOP(a) + " + " + H.fmtCOP(b) + "?",
      spoken: "Pick the story that matches " + a + " plus " + b + "!",
      interactionType: "choice",
      answer: good,
      choices: H.shuffle([good, d1, d2, d3]),
      visualHtml: '<div class="text-center font-display text-3xl font-bold text-amber-800 bg-amber-50 rounded-2xl py-3 border-2 border-amber-300">' + H.fmtCOP(a) + ' + ' + H.fmtCOP(b) + '</div>',
      hints: [
        "The + sign means combining TWO amounts to find a total!",
        "Look for the story that buys two items and asks 'How much in total?'"
      ]
    };
  }

  function genL8SunnyBoss() {
    const paid = 20000;
    const price = H.pick([12500, 13000, 14500, 15500, 16000]);
    const change = paid - price;
    return {
      sig: "w6l8-" + price,
      badge: "🦊 BOSS: Sunny's Market Rush",
      prompt: "Sunny's VIP customer bought a fruit basket for " + H.fmtCOP(price) + " and paid with $20,000! Hand back the exact change!",
      spoken: "The basket costs " + price + " pesos and they paid 20,000. Give exact change!",
      interactionType: "custom",
      answer: String(change),
      target: change,
      denoms: [500, 1000, 2000, 5000],
      ctaLabel: "Hand Change to Customer ✓",
      hints: [
        "Count up from " + H.fmtCOP(price) + " to $20,000!",
        "$20,000 − " + H.fmtCOP(price) + " = " + H.fmtCOP(change) + "."
      ],
      mount: function (el, q, api) { W.mountColombianMoney(el, q, api); }
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.gem_shop = { genLevel: genLevel, notebook: { 1: "closed", 2: "closed", 3: "open", 4: "open", 5: "open", 6: "open", 7: "closed", 8: "open" } };
})(window);
