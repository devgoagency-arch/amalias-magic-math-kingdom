/* World 6: Colombian Market (gem_shop) — 20X Redesign (8 Distinct Levels + Sunny's Rush Hour Boss) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W6 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w6) || {};

  const MARKET_ITEMS = [
    { foodKey: "lulo",         name: "Lulo Juice" },
    { foodKey: "arepa",        name: "Arepa con Queso" },
    { foodKey: "pandebono",    name: "Pan de Bono" },
    { foodKey: "bunuelo",      name: "Golden Buñuelo" },
    { foodKey: "mango",        name: "Fresh Mango" },
    { foodKey: "strawberries", name: "Strawberries" },
    { foodKey: "empanada",     name: "Crispy Empanada" },
    { foodKey: "avocado",      name: "Fresh Avocado" },
    { foodKey: "aguapanela",   name: "Aguapanela" },
    { foodKey: "bananas",      name: "Sweet Bananas" }
  ];

  function pickFood(idx) {
    return MARKET_ITEMS[(idx + H.randInt(0, MARKET_ITEMS.length - 1)) % MARKET_ITEMS.length];
  }

  // ---- LEVEL 1: PAY AT THE PLAZA ----
  function genL1(diff, idx) {
    const item = MARKET_ITEMS[(idx || 0) % MARKET_ITEMS.length];
    const isFewest = idx === 2 || idx === 5;
    const isFixClover = idx === 4;
    const thousands = H.randInt(1, 8) * 1000;
    const hundreds = H.pick([200, 300, 400, 500, 600, 700, 800, 900]);
    const extra50 = (idx === 3) ? 50 : 0;
    const price = isFewest ? H.pick([3500, 4500, 6500, 7200, 8500]) : (thousands + hundreds + extra50);
    const maxPieces = isFewest ? (price === 3500 ? 3 : price === 4500 ? 4 : price === 6500 ? 3 : price === 7200 ? 3 : 4) : null;
    const startTray = isFixClover ? [Math.floor(price / 1000) * 1000 + 1000] : [];

    return {
      sig: "w6-l1-" + item.foodKey + "-" + price + "-" + (isFewest ? "few" : isFixClover ? "fix" : "std"),
      badge: "Pay at the Plaza 🪙",
      prompt: isFewest
        ? "Pay " + H.fmtCOP(price) + " for " + item.name + " using at most " + maxPieces + " pieces!"
        : isFixClover
          ? "Clover put too much! Fix the hand to pay " + H.fmtCOP(price) + "!"
          : "Drag Colombian pesos to pay " + H.fmtCOP(price) + " for " + item.name + "!",
      spoken: isFewest
        ? "Pay " + price + " pesos using the fewest coins and bills."
        : isFixClover
          ? "Clover put too much! Fix it to " + price + " pesos."
          : "Pay " + price + " pesos for " + item.name + ".",
      interactionType: "custom",
      answer: String(price),
      target: price,
      foodKey: item.foodKey,
      itemName: item.name,
      maxPieces,
      startTray,
      denoms: [10000, 5000, 2000, 1000, 500, 200, 100, 50],
      storyOpener: idx === 0 ? {
        artIcon: "fox",
        title: "Welcome to the Colombian Plaza!",
        line: "Sunny opened the fruit and snack stall! Drag real Colombian coins and bills into the vendor's hand.",
        spoken: "Sunny opened the market stall! Drag Colombian coins and bills into the vendor's hand.",
        cta: "Let's Shop! 🪙"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Big-Bill Trick!",
        text: "Start with the biggest bill that fits inside " + H.fmtCOP(price) + ", then finish with $1,000, $500, and $100 coins!",
        spoken: "Start with the biggest bill that fits, then finish with coins!"
      } : null,
      hints: [
        "Start with the biggest bill that does not go past " + H.fmtCOP(price) + ".",
        "Watch the live equation under the Vendor's Hand as each coin lands!",
        "Tap any coin in the hand to take it back if you went over " + H.fmtCOP(price) + "."
      ],
      onHintStep: (stepIdx, stage) => {
        if (stage && typeof stage.__w6Hint === "function") stage.__w6Hint();
      },
      mount: (stage, q, api) => W6.mountPlazaPay(stage, q, api)
    };
  }

  // ---- LEVEL 2: PAY ANOTHER WAY ----
  function genL2(diff, idx) {
    const prices = [2000, 2500, 3000, 4000, 5000, 6500];
    const price = prices[(idx || 0) % prices.length];
    const forbidInWay2 = (idx === 3 || idx === 5) ? 2000 : null;

    return {
      sig: "w6-l2-" + price + "-" + (forbidInWay2 || 0),
      badge: "Pay Another Way 💡",
      prompt: forbidInWay2
        ? "Pay " + H.fmtCOP(price) + " two ways — no $2,000 bill in Way 2!"
        : "Pay " + H.fmtCOP(price) + " in TWO different combinations!",
      spoken: forbidInWay2
        ? "Make " + price + " pesos two ways, without a two thousand bill in way two."
        : "Make " + price + " pesos in two different ways.",
      interactionType: "custom",
      answer: String(price),
      target: price,
      forbidInWay2,
      denoms: [5000, 2000, 1000, 500, 200, 100],
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "Same Price, Different Pesos!",
        line: "Two shoppers paid the exact same price using totally different coins and bills. Can you find two ways?",
        spoken: "Two shoppers paid the same price with different coins. Can you find two ways?",
        cta: "Find Two Ways! 💡"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Trading Coins Trick!",
        text: "Trade one $2,000 bill for two $1,000 coins, or trade one $1,000 coin for two $500 coins!",
        spoken: "You can always trade one thousand pesos for two five hundred peso coins!"
      } : null,
      hints: [
        "Build Way 1 first using big bills or $1,000 coins.",
        "For Way 2, trade one big bill or coin for smaller coins that equal the same amount.",
        "Remember: $1,000 = $500 + $500, and $2,000 = $1,000 + $1,000."
      ],
      mount: (stage, q, api) => W6.mountPayTwoWays(stage, q, api)
    };
  }

  // ---- LEVEL 3: BE THE SHOPKEEPER (COUNT-UP CHANGE) ----
  function genL3(diff, idx) {
    const configs = [
      { paid: 5000,  price: 3500, foodKey: "arepa",      itemName: "Arepa con Queso", customerIcon: "bunny",   customerName: "Clover" },
      { paid: 5000,  price: 3800, foodKey: "lulo",       itemName: "Lulo Juice",      customerIcon: "owl",     customerName: "Pip" },
      { paid: 10000, price: 6400, foodKey: "strawberries", itemName: "Strawberries",  customerIcon: "unicorn", customerName: "Starlight" },
      { paid: 10000, price: 7300, foodKey: "mango",      itemName: "Fresh Mango",     customerIcon: "bunny",   customerName: "Clover" },
      { paid: 20000, price: 14500, foodKey: "empanada",  itemName: "Empanada Pack",   customerIcon: "dragon",  customerName: "Spark" },
      { paid: 10000, price: 4750, foodKey: "pandebono",  itemName: "Pan de Bono Bag", customerIcon: "unicorn", customerName: "Starlight" }
    ];
    const c = configs[(idx || 0) % configs.length];
    const change = c.paid - c.price;
    const isFix = idx === 2 || idx === 5;
    const startTray = isFix ? [1000, 1000] : [];

    return {
      sig: "w6-l3-" + c.paid + "-" + c.price,
      badge: "Be the Shopkeeper 🏪",
      prompt: isFix
        ? "Fix the counter! Count up from " + H.fmtCOP(c.price) + " to " + H.fmtCOP(c.paid) + "!"
        : "Give " + c.customerName + " exact change from " + H.fmtCOP(c.paid) + "!",
      spoken: "The price is " + c.price + " and they paid " + c.paid + ". Count up to give change.",
      interactionType: "custom",
      answer: String(change),
      price: c.price,
      paid: c.paid,
      foodKey: c.foodKey,
      itemName: c.itemName,
      customerIcon: c.customerIcon,
      customerName: c.customerName,
      startTray,
      denoms: [10000, 5000, 2000, 1000, 500, 200, 100, 50],
      storyOpener: idx === 0 ? {
        artIcon: "bunny",
        title: "You Run the Stall Today!",
        line: "Step behind the counter! When a friend pays with a big bill, count UP from the price to give exact change.",
        spoken: "Step behind the counter! Count up from the price to give exact change.",
        cta: "Open Stall! 🏪"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Shopkeeper's Count-Up Trick!",
        text: "First jump to the next $1,000, then jump by $1,000s or $5,000s until you reach " + H.fmtCOP(c.paid) + "!",
        spoken: "First jump to the next thousand, then add thousands until you reach the bill!"
      } : null,
      hints: [
        "Start at " + H.fmtCOP(c.price) + " and add small coins to reach the next $1,000.",
        "Then add $1,000 or $5,000 bills until the bar reaches " + H.fmtCOP(c.paid) + ".",
        "The exact change is " + H.fmtCOP(change) + "."
      ],
      mount: (stage, q, api) => W6.mountShopkeeperChange(stage, q, api)
    };
  }

  // ---- LEVEL 4: ENOUGH MONEY? (MARKET BASKET BUDGET) ----
  function genL4(diff, idx) {
    const rounds = [
      {
        budget: 10000, mode: "min", minItems: 3, keepLeftover: 0,
        items: [
          { foodKey: "arepa", name: "Arepa", price: 3000 },
          { foodKey: "lulo", name: "Lulo Juice", price: 2500 },
          { foodKey: "bunuelo", name: "Buñuelo", price: 2000 },
          { foodKey: "mango", name: "Mango", price: 3500 },
          { foodKey: "strawberries", name: "Fresas", price: 5500 }
        ]
      },
      {
        budget: 10000, mode: "exact", minItems: 2, keepLeftover: 0,
        items: [
          { foodKey: "empanada", name: "Empanada", price: 2500 },
          { foodKey: "lulo", name: "Lulo Juice", price: 3500 },
          { foodKey: "pandebono", name: "Pan de Bono", price: 4000 },
          { foodKey: "avocado", name: "Avocado", price: 4500 },
          { foodKey: "bananas", name: "Bananas", price: 1500 }
        ]
      },
      {
        budget: 10000, mode: "leftover", minItems: 3, keepLeftover: 1500,
        items: [
          { foodKey: "bunuelo", name: "Buñuelo", price: 1800 },
          { foodKey: "arepa", name: "Arepa", price: 3200 },
          { foodKey: "aguapanela", name: "Aguapanela", price: 2500 },
          { foodKey: "mango", name: "Mango", price: 3000 },
          { foodKey: "strawberries", name: "Fresas", price: 6000 }
        ]
      },
      {
        budget: 20000, mode: "exact", minItems: 3, keepLeftover: 0,
        items: [
          { foodKey: "strawberries", name: "Fresas Box", price: 7500 },
          { foodKey: "avocado", name: "Avocados", price: 6500 },
          { foodKey: "arepa", name: "Arepas", price: 6000 },
          { foodKey: "lulo", name: "Lulo Jug", price: 8000 },
          { foodKey: "pandebono", name: "Pan de Bono", price: 4500 }
        ]
      },
      {
        budget: 10000, mode: "min", minItems: 3, keepLeftover: 0,
        items: [
          { foodKey: "bananas", name: "Bananas", price: 2200 },
          { foodKey: "empanada", name: "Empanada", price: 2800 },
          { foodKey: "aguapanela", name: "Aguapanela", price: 3100 },
          { foodKey: "mango", name: "Mango", price: 3900 },
          { foodKey: "avocado", name: "Avocado", price: 4800 }
        ]
      },
      {
        budget: 20000, mode: "leftover", minItems: 3, keepLeftover: 3000,
        items: [
          { foodKey: "strawberries", name: "Fresas Box", price: 6500 },
          { foodKey: "lulo", name: "Lulo Jug", price: 5000 },
          { foodKey: "arepa", name: "Arepas", price: 4500 },
          { foodKey: "empanada", name: "Empanadas", price: 5500 },
          { foodKey: "pandebono", name: "Pan de Bono", price: 3500 }
        ]
      }
    ];
    const r = rounds[(idx || 0) % rounds.length];

    return {
      sig: "w6-l4-" + idx + "-" + r.budget + "-" + r.mode,
      badge: "Market Basket Budget 🧺",
      prompt: r.mode === "exact"
        ? "Fill your basket to spend EXACTLY " + H.fmtCOP(r.budget) + "!"
        : r.mode === "leftover"
          ? "Pack " + r.minItems + "+ foods and save at least " + H.fmtCOP(r.keepLeftover) + "!"
          : "Pack " + r.minItems + "+ foods without going over " + H.fmtCOP(r.budget) + "!",
      spoken: r.mode === "exact"
        ? "Fill your basket to spend exactly " + r.budget + " pesos."
        : "Pack at least " + r.minItems + " foods inside your " + r.budget + " peso budget.",
      interactionType: "custom",
      answer: String(r.budget),
      budget: r.budget,
      items: r.items,
      mode: r.mode,
      minItems: r.minItems,
      keepLeftover: r.keepLeftover,
      storyOpener: idx === 0 ? {
        artIcon: "basket",
        title: "Smart Market Shopper!",
        line: "You have a real Colombian bill in your pocket! Drag foods into your basket and watch the budget bar.",
        spoken: "Drag foods into your basket and watch the budget bar fill up.",
        cta: "Pack Basket! 🧺"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Budget Check!",
        text: "Look for pairs that make friendly thousands — like $3,500 + $2,500 = $6,000!",
        spoken: "Look for friendly pairs that add up to a round thousand!"
      } : null,
      hints: [
        "Drag or tap foods into the basket and watch the budget bar.",
        "Tap any food inside the basket to put it back on the shelf.",
        r.mode === "exact" ? "Try adding friendly pairs that equal " + H.fmtCOP(r.budget) + "!" : "Pick the smaller prices first so you fit " + r.minItems + " items!"
      ],
      mount: (stage, q, api) => W6.mountBudgetBasket(stage, q, api)
    };
  }

  // ---- LEVEL 5: ESTIMATE & CHECK ----
  function genL5(diff, idx) {
    const pairs = [
      { a: { foodKey: "arepa", name: "Arepa", price: 3850 },      b: { foodKey: "lulo", name: "Lulo Juice", price: 2150 }, maxLine: 10000 },
      { a: { foodKey: "strawberries", name: "Fresas", price: 5900 }, b: { foodKey: "pandebono", name: "Pan de Bono", price: 2200 }, maxLine: 12000 },
      { a: { foodKey: "mango", name: "Mangoes", price: 4100 },    b: { foodKey: "empanada", name: "Empanadas", price: 3850 }, maxLine: 12000 },
      { a: { foodKey: "avocado", name: "Avocados", price: 6800 }, b: { foodKey: "aguapanela", name: "Aguapanela", price: 3150 }, maxLine: 14000 },
      { a: { foodKey: "bunuelo", name: "Buñuelos", price: 4950 }, b: { foodKey: "bananas", name: "Bananas", price: 3250 }, maxLine: 12000 },
      { a: { foodKey: "strawberries", name: "Fresas", price: 7200 }, b: { foodKey: "arepa", name: "Arepas", price: 4900 }, maxLine: 16000 }
    ];
    const p = pairs[(idx || 0) % pairs.length];
    const exact = p.a.price + p.b.price;

    return {
      sig: "w6-l5-" + p.a.price + "+" + p.b.price,
      badge: "Estimate & Check 🎯",
      prompt: "Slide the arrow to estimate, then find the exact total!",
      spoken: "First estimate on the number line, then find the exact total.",
      interactionType: "custom",
      answer: String(exact),
      itemA: p.a,
      itemB: p.b,
      maxLine: p.maxLine,
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "Estimate Before You Pay!",
        line: "Smart shoppers estimate first! Round each price to the nearest thousand, slide the arrow, then check exact.",
        spoken: "Round each price to the nearest thousand, slide the arrow, then check exact.",
        cta: "Let's Estimate! 🎯"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Rounding Superpower!",
        text: H.fmtCOP(p.a.price) + " is close to " + H.fmtCOP(Math.round(p.a.price / 1000) * 1000) + ", and " + H.fmtCOP(p.b.price) + " is close to " + H.fmtCOP(Math.round(p.b.price / 1000) * 1000) + "!",
        spoken: "Rounding to the nearest thousand tells you if your exact answer makes sense!"
      } : null,
      hints: [
        "Round " + H.fmtCOP(p.a.price) + " to the nearest $1,000, and round " + H.fmtCOP(p.b.price) + " too.",
        "Add the two rounded thousands and move the purple arrow there!",
        "Use the Magic Notebook to add " + p.a.price + " + " + p.b.price + " = " + exact + "."
      ],
      mount: (stage, q, api) => W6.mountEstimateCheck(stage, q, api)
    };
  }

  // ---- LEVEL 6: TWO-STEP SHOPPING ----
  function genL6(diff, idx) {
    const scenarios = [
      { itemA: { foodKey: "arepa", name: "Arepa", price: 3500 },       itemB: { foodKey: "lulo", name: "Lulo Juice", price: 2800 },     paid: 10000 },
      { itemA: { foodKey: "pandebono", name: "Pan de Bono", price: 2400 }, itemB: { foodKey: "aguapanela", name: "Aguapanela", price: 3100 }, paid: 10000 },
      { itemA: { foodKey: "strawberries", name: "Fresas", price: 6500 }, itemB: { foodKey: "mango", name: "Mango", price: 4200 },        paid: 20000 },
      { itemA: { foodKey: "empanada", name: "Empanadas", price: 3800 }, itemB: { foodKey: "bunuelo", name: "Buñuelos", price: 2700 },    paid: 10000 },
      { itemA: { foodKey: "avocado", name: "Avocados", price: 5600 },  itemB: { foodKey: "bananas", name: "Bananas", price: 2900 },      paid: 10000 },
      { itemA: { foodKey: "strawberries", name: "Fresas", price: 7800 }, itemB: { foodKey: "arepa", name: "Arepas", price: 5400 },       paid: 20000 }
    ];
    const s = scenarios[(idx || 0) % scenarios.length];
    const sub = s.itemA.price + s.itemB.price;
    const change = s.paid - sub;

    return {
      sig: "w6-l6-" + s.itemA.price + "+" + s.itemB.price + "-" + s.paid,
      badge: "Two-Step Shopping 🛒",
      prompt: "Build the bar for both foods, then find change from " + H.fmtCOP(s.paid) + "!",
      spoken: "First add both foods on the bar, then find your change from " + s.paid + " pesos.",
      interactionType: "custom",
      answer: String(change),
      itemA: s.itemA,
      itemB: s.itemB,
      paid: s.paid,
      storyOpener: idx === 0 ? {
        artIcon: "fox",
        title: "Two-Step Market Bar!",
        line: "When you buy TWO treats and pay with a big bill, solve it in two clean steps using a bar model!",
        spoken: "When you buy two treats, first add them together, then subtract from your bill.",
        cta: "Build the Bar! 🛒"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Two Ways to Check!",
        text: "Step 1: " + H.fmtCOP(s.itemA.price) + " + " + H.fmtCOP(s.itemB.price) + " = " + H.fmtCOP(sub) + ". Step 2: " + H.fmtCOP(s.paid) + " − " + H.fmtCOP(sub) + " = " + H.fmtCOP(change) + "!",
        spoken: "Add both prices first, then subtract from the bill you paid!"
      } : null,
      hints: [
        "Step 1: Tap both food cards onto the purple bar and add their prices.",
        "Step 2: Stretch the change bar to see " + H.fmtCOP(s.paid) + " − " + H.fmtCOP(sub) + ".",
        "The subtotal is " + H.fmtCOP(sub) + " and the change is " + H.fmtCOP(change) + "."
      ],
      mount: (stage, q, api) => W6.mountTwoStepShop(stage, q, api)
    };
  }

  // ---- LEVEL 7: INVENT THE STORY ----
  function genL7(diff, idx) {
    const bank = [
      { op: "+", numA: 3500, numB: 2500, foods: [
        { foodKey: "arepa", name: "Arepa", price: 3500 },
        { foodKey: "lulo", name: "Lulo Juice", price: 2500 },
        { foodKey: "mango", name: "Mango", price: 4000 },
        { foodKey: "bunuelo", name: "Buñuelo", price: 1500 }
      ]},
      { op: "-", numA: 10000, numB: 6500, foods: [
        { foodKey: "strawberries", name: "Strawberries", price: 6500 },
        { foodKey: "pandebono", name: "Pan de Bono", price: 2500 },
        { foodKey: "avocado", name: "Avocado", price: 4500 }
      ]},
      { op: "+", numA: 4200, numB: 3800, foods: [
        { foodKey: "empanada", name: "Empanadas", price: 4200 },
        { foodKey: "aguapanela", name: "Aguapanela", price: 3800 },
        { foodKey: "bananas", name: "Bananas", price: 2200 },
        { foodKey: "arepa", name: "Arepa", price: 5000 }
      ]},
      { op: "-", numA: 5000, numB: 3200, foods: [
        { foodKey: "lulo", name: "Lulo Juice", price: 3200 },
        { foodKey: "bunuelo", name: "Buñuelo", price: 1800 },
        { foodKey: "mango", name: "Mango", price: 4200 }
      ]},
      { op: "+", numA: 5400, numB: 2600, foods: [
        { foodKey: "avocado", name: "Avocados", price: 5400 },
        { foodKey: "pandebono", name: "Pan de Bono", price: 2600 },
        { foodKey: "empanada", name: "Empanada", price: 3400 },
        { foodKey: "lulo", name: "Lulo Juice", price: 4000 }
      ]},
      { op: "-", numA: 20000, numB: 13500, foods: [
        { foodKey: "strawberries", name: "Berry Box", price: 13500 },
        { foodKey: "arepa", name: "Arepa Pack", price: 8500 },
        { foodKey: "mango", name: "Mango Bag", price: 6500 }
      ]}
    ];
    const b = bank[(idx || 0) % bank.length];
    const ans = b.op === "+" ? b.numA + b.numB : b.numA - b.numB;

    return {
      sig: "w6-l7-" + b.op + "-" + b.numA + "-" + b.numB,
      badge: "Invent the Story 📖",
      prompt: "Build a market story for " + H.fmtCOP(b.numA) + " " + (b.op === "+" ? "+" : "−") + " " + H.fmtCOP(b.numB) + ", then solve it!",
      spoken: "Pick a friend and matching foods to invent your own market story, then solve it!",
      interactionType: "custom",
      answer: String(ans),
      op: b.op,
      numA: b.numA,
      numB: b.numB,
      ans,
      foodOptions: b.foods,
      storyOpener: idx === 0 ? {
        artIcon: "unicorn",
        title: "You Are the Story Author!",
        line: "Every math equation tells a real story! Pick a friend and foods that match the equation, hear your story, and solve it!",
        spoken: "Pick a friend and matching foods to write your own market story!",
        cta: "Write a Story! 📖"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Why Stories Help!",
        text: b.op === "+"
          ? "Plus (+) means combining two items into a total cost!"
          : "Minus (−) means starting with a bill and finding the change left over!",
        spoken: b.op === "+" ? "Plus means putting two prices together!" : "Minus means finding change left over!"
      } : null,
      hints: [
        "First tap any friend (Clover, Pip, Starlight, or Sunny).",
        b.op === "+" ? "Then pick the 2 foods that cost " + H.fmtCOP(b.numA) + " and " + H.fmtCOP(b.numB) + "." : "Then pick the food that costs " + H.fmtCOP(b.numB) + ".",
        "Tap Hear My Story, then type " + ans + " on the keypad!"
      ],
      mount: (stage, q, api) => W6.mountStoryInventor(stage, q, api)
    };
  }

  // ---- LEVEL 8: BOSS — SUNNY'S RUSH HOUR MARKET ----
  function genL8(diff, idx) {
    const i = (idx || 0) % 6;
    const baseOpener = i === 0 ? {
      artIcon: "fox",
      title: "Boss: Sunny's Rush Hour!",
      line: "Six hungry customers are in line! Pay exact, give change, pack budgets, and solve two-step orders to win the Golden Market Crown!",
      spoken: "Six customers are in line! Help Sunny serve every single one!",
      cta: "Start Rush Hour! 🦊"
    } : null;

    const baseCompare = (i === 0 || i === 5) ? {
      artIcon: "fox",
      title: "Sunny's Market Champion!",
      text: "You used exact pesos, count-up change, budgets, and bar models like a true Colombian shopkeeper!",
      spoken: "You handled every customer like a true Colombian shopkeeper!"
    } : null;

    if (i === 0) {
      // Customer 1: Exact Pay
      return {
        sig: "w6-l8-c1-pay",
        badge: "Boss: Sunny's Market 🦊",
        prompt: "Customer 1 wants Lulo Juice for $4,300 — drag exact pesos!",
        spoken: "Customer one wants Lulo Juice for 4,300 pesos!",
        interactionType: "custom",
        answer: "4300",
        bossMode: "pay",
        customerNum: 1,
        roleTag: "Exact Pay 🪙",
        target: 4300,
        foodKey: "lulo",
        itemName: "Lulo Juice",
        denoms: [5000, 2000, 1000, 500, 200, 100],
        storyOpener: baseOpener,
        strategyCompare: baseCompare,
        hints: ["Use two $2,000 bills to make $4,000.", "Add $200 + $100 coins for $300.", "Total is $4,300."],
        mount: (stage, q, api) => W6.mountSunnyBoss(stage, q, api)
      };
    }
    if (i === 1) {
      // Customer 2: Give Change
      return {
        sig: "w6-l8-c2-change",
        badge: "Boss: Sunny's Market 🦊",
        prompt: "Clover buys Arepa ($3,600) with $5,000 — give exact change!",
        spoken: "Clover pays 5,000 pesos for a 3,600 peso arepa. Give exact change!",
        interactionType: "custom",
        answer: "1400",
        bossMode: "change",
        customerNum: 2,
        roleTag: "Give Change 🏪",
        price: 3600,
        paid: 5000,
        foodKey: "arepa",
        itemName: "Arepa con Queso",
        customerIcon: "bunny",
        customerName: "Clover",
        denoms: [2000, 1000, 500, 200, 100],
        hints: ["Count up from $3,600 to $4,000 (+$400).", "Then add $1,000 to reach $5,000.", "Exact change is $1,400."],
        mount: (stage, q, api) => W6.mountSunnyBoss(stage, q, api)
      };
    }
    if (i === 2) {
      // Customer 3: Exact Budget Basket
      return {
        sig: "w6-l8-c3-budget",
        badge: "Boss: Sunny's Market 🦊",
        prompt: "Pip has $10,000 — pack snacks that total EXACTLY $10,000!",
        spoken: "Pack Pip's basket to spend exactly ten thousand pesos!",
        interactionType: "custom",
        answer: "10000",
        bossMode: "budget",
        customerNum: 3,
        roleTag: "Exact Budget 🧺",
        budget: 10000,
        mode: "exact",
        minItems: 2,
        items: [
          { foodKey: "strawberries", name: "Fresas", price: 5500 },
          { foodKey: "pandebono", name: "Pan de Bono", price: 2500 },
          { foodKey: "bunuelo", name: "Buñuelo", price: 2000 },
          { foodKey: "mango", name: "Mango", price: 3500 },
          { foodKey: "empanada", name: "Empanada", price: 3000 }
        ],
        hints: ["Look for snacks whose prices add up to $10,000.", "Try $5,500 + $2,500 = $8,000, then add $2,000!", "Fresas + Pan de Bono + Buñuelo = $10,000."],
        mount: (stage, q, api) => W6.mountSunnyBoss(stage, q, api)
      };
    }
    if (i === 3) {
      // Customer 4: Fix Sunny's Mistake on Change
      return {
        sig: "w6-l8-c4-fix",
        badge: "Boss: Sunny's Market 🦊",
        prompt: "Sunny put wrong change for $6,800 out of $10,000 — fix it!",
        spoken: "Sunny made a mistake on change! Fix it from 6,800 to 10,000.",
        interactionType: "custom",
        answer: "3200",
        bossMode: "change",
        customerNum: 4,
        roleTag: "Fix Mistake 🔍",
        price: 6800,
        paid: 10000,
        foodKey: "strawberries",
        itemName: "Strawberries",
        customerIcon: "unicorn",
        customerName: "Starlight",
        startTray: [2000, 2000],
        denoms: [5000, 2000, 1000, 500, 200, 100],
        hints: ["Sunny put $4,000, which goes past $10,000! Tap a bill to remove it.", "From $6,800, add $200 to reach $7,000, then $3,000.", "Exact change is $3,200."],
        mount: (stage, q, api) => W6.mountSunnyBoss(stage, q, api)
      };
    }
    if (i === 4) {
      // Customer 5: Pay 2 Ways
      return {
        sig: "w6-l8-c5-twoways",
        badge: "Boss: Sunny's Market 🦊",
        prompt: "Spark wants to see TWO ways to make $3,500!",
        spoken: "Show Spark two different ways to make 3,500 pesos!",
        interactionType: "custom",
        answer: "3500",
        bossMode: "twoways",
        customerNum: 5,
        roleTag: "Two Ways 💡",
        target: 3500,
        denoms: [2000, 1000, 500, 200, 100],
        hints: ["Way 1: $2,000 + $1,000 + $500.", "Way 2: trade $2,000 for two $1,000 coins!", "Both trays must equal $3,500 with different coins."],
        mount: (stage, q, api) => W6.mountSunnyBoss(stage, q, api)
      };
    }
    // Customer 6: Two-Step Finale
    return {
      sig: "w6-l8-c6-twostep",
      badge: "Boss: Sunny's Market 🦊",
      prompt: "Final order! Empanadas ($4,500) + Mango ($3,200), paid $10,000!",
      spoken: "Final customer! Add both prices, then find change from ten thousand pesos!",
      interactionType: "custom",
      answer: "2300",
      bossMode: "twostep",
      customerNum: 6,
      roleTag: "Final Order 🏆",
      itemA: { foodKey: "empanada", name: "Empanadas", price: 4500 },
      itemB: { foodKey: "mango", name: "Mango", price: 3200 },
      paid: 10000,
      strategyCompare: baseCompare,
      hints: ["Step 1: $4,500 + $3,200 = $7,700.", "Step 2: $10,000 − $7,700 = ?", "The exact change is $2,300!"],
      mount: (stage, q, api) => W6.mountSunnyBoss(stage, q, api)
    };
  }

  function genLevel(level, diff, idx) {
    switch (level) {
      case 1: return genL1(diff, idx);
      case 2: return genL2(diff, idx);
      case 3: return genL3(diff, idx);
      case 4: return genL4(diff, idx);
      case 5: return genL5(diff, idx);
      case 6: return genL6(diff, idx);
      case 7: return genL7(diff, idx);
      case 8: return genL8(diff, idx);
      default: return genL1(diff, idx);
    }
  }

  // Magic Notebook: open where Amalia calculates, closed where she manipulates money/items directly
  const notebook = {
    1: "closed",
    2: "closed",
    3: "open",
    4: "open",
    5: "open",
    6: "open",
    7: "open",
    8: "open"
  };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.gem_shop = { id: "gem_shop", genLevel, notebook };
})(window);
