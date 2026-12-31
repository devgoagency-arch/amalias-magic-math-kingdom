/* World 7: Rainbow Bakery (bakery) — 20X Redesign (8 Distinct Fraction Levels + Chef Rainbow Boss) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W7 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w7) || {};

  // ---- LEVEL 1: SLICE THE PIZZA ----
  function genL1(diff, idx) {
    const tasks = [
      { num: 1, den: 2, words: "one half (1/2)",      flavor: "Pepperoni Pizza" },
      { num: 1, den: 4, words: "one quarter (1/4)",   flavor: "Cheese & Basil Pizza" },
      { num: 3, den: 4, words: "three quarters (3/4)", flavor: "Rainbow Veggie Pizza" },
      { num: 2, den: 4, words: "two quarters (2/4)",  flavor: "Margherita Pizza" },
      { num: 3, den: 8, words: "three eighths (3/8)", flavor: "Party Mega Pizza" },
      { num: 5, den: 8, words: "five eighths (5/8)",  flavor: "Starlight Pizza" }
    ];
    const t = tasks[(idx || 0) % tasks.length];

    return {
      sig: "w7-l1-" + t.num + "/" + t.den,
      badge: "Slice the Pizza 🍕",
      prompt: "Swipe to slice into " + t.den + " equal parts and serve " + t.words + "!",
      spoken: "Swipe across the pizza to cut " + t.den + " equal slices, then serve " + t.words + ".",
      interactionType: "custom",
      answer: t.num + "/" + t.den,
      targetNum: t.num,
      targetDen: t.den,
      flavor: t.flavor,
      storyOpener: idx === 0 ? {
        artIcon: "cupcake",
        title: "Welcome to Rainbow Bakery!",
        line: "Chef Rainbow's pizzas just came out of the oven! Swipe your finger across the center like a magic knife to cut equal slices!",
        spoken: "Swipe your finger across the pizza like a magic knife to cut equal slices!",
        cta: "Start Slicing! 🍕"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Denominator vs Numerator!",
        text: "The bottom number (" + t.den + ") tells how many EQUAL slices in the whole pizza. The top number (" + t.num + ") tells how many go on the plate!",
        spoken: "The bottom number tells total equal slices, and the top number tells how many you serve!"
      } : null,
      hints: [
        "Swipe straight through the center (or tap Slice Pizza) until you have " + t.den + " slices.",
        "Make sure every slice is the exact same size!",
        "Tap " + t.num + " slice" + (t.num > 1 ? "s" : "") + " to move them to the plate."
      ],
      mount: (stage, q, api) => W7.mountSwipePizza(stage, q, api)
    };
  }

  // ---- LEVEL 2: FAIR PARTS CHECK ----
  function genL2(diff, idx) {
    const configs = [
      { parts: 3, startCuts: [18, 80],      alreadyFair: false },
      { parts: 2, startCuts: [50],          alreadyFair: true },
      { parts: 4, startCuts: [15, 45, 85],  alreadyFair: false },
      { parts: 3, startCuts: [33, 67],      alreadyFair: true },
      { parts: 2, startCuts: [24],          alreadyFair: false },
      { parts: 4, startCuts: [20, 62, 82],  alreadyFair: false }
    ];
    const c = configs[(idx || 0) % configs.length];

    return {
      sig: "w7-l2-" + c.parts + "-" + c.startCuts.join("-"),
      badge: "Fair Parts Check ⚖️",
      prompt: c.alreadyFair
        ? "Overlap the " + c.parts + " cake pieces to check if they are fair!"
        : "This cake is cut unfairly! Slide the knife handles to make " + c.parts + " EQUAL parts!",
      spoken: c.alreadyFair
        ? "Overlap the cake pieces to check if they are fair and equal."
        : "This cut is unfair! Slide the knife to make " + c.parts + " equal parts.",
      interactionType: "custom",
      answer: "fair-" + c.parts,
      parts: c.parts,
      startCuts: c.startCuts,
      alreadyFair: c.alreadyFair,
      storyOpener: idx === 0 ? {
        artIcon: "bunny",
        title: "Clover's Unfair Cake!",
        line: "Clover tried to share a cake with friends, but one slice is HUGE! Check by overlapping pieces, then slide the knife to make it fair!",
        spoken: "Overlap the cake pieces to check if they match, then slide the knife to make them fair!",
        cta: "Fix the Cake! ⚖️"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "The Golden Rule of Fractions!",
        text: "Fractions ONLY work when every single part is the EXACT same size!",
        spoken: "Fractions only work when every single piece is the exact same size!"
      } : null,
      hints: [
        "Tap Overlap Pieces to line up every slice and compare widths!",
        "Drag the red knife handles left or right until all percentages match.",
        "You can also tap Align Equal to snap every piece to the exact same size!"
      ],
      mount: (stage, q, api) => W7.mountFairCutFixer(stage, q, api)
    };
  }

  // ---- LEVEL 3: CHOCOLATE BAR COMPARE ----
  function genL3(diff, idx) {
    const pairs = [
      { a: [1, 2], b: [2, 4] },
      { a: [3, 4], b: [1, 2] },
      { a: [1, 3], b: [1, 4] },
      { a: [2, 3], b: [4, 6] },
      { a: [2, 4], b: [3, 6] },
      { a: [5, 8], b: [1, 2] }
    ];
    const p = pairs[(idx || 0) % pairs.length];

    return {
      sig: "w7-l3-" + p.a.join("/") + "-vs-" + p.b.join("/"),
      badge: "Chocolate Bar Compare 🍫",
      prompt: "Shade " + p.a[0] + "/" + p.a[1] + " and " + p.b[0] + "/" + p.b[1] + ", overlap the bars, and compare!",
      spoken: "Shade both chocolate bars, overlap them, and see which is bigger or equal.",
      interactionType: "custom",
      answer: p.a.join("/") + ":" + p.b.join("/"),
      a: p.a,
      b: p.b,
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "The Chocolate Bar Mystery!",
        line: "Is 1/2 of a chocolate bar bigger than 2/4, or are they the EXACT same amount? Shade both bars and overlap them to discover!",
        spoken: "Shade both chocolate bars and overlap them to see which is bigger or equal!",
        cta: "Compare Bars! 🍫"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Equivalent Fractions!",
        text: "When two different fractions cover the exact same length (like 1/2 = 2/4 = 3/6), they are EQUIVALENT!",
        spoken: "Different fractions that cover the exact same length are called equivalent fractions!"
      } : null,
      hints: [
        "Tap " + p.a[0] + " square(s) on the Top Bar and " + p.b[0] + " square(s) on the Bottom Bar.",
        "Tap Slide & Compare Length to stack the shaded parts right on top of each other!",
        "Look closely: if they end at the same spot, tap = !"
      ],
      mount: (stage, q, api) => W7.mountChocolateCompare(stage, q, api)
    };
  }

  // ---- LEVEL 4: FRACTION OF A TRAY ----
  function genL4(diff, idx) {
    const trays = [
      { total: 12, num: 1, den: 4 },
      { total: 8,  num: 1, den: 2 },
      { total: 12, num: 1, den: 3 },
      { total: 8,  num: 3, den: 4 },
      { total: 9,  num: 2, den: 3 },
      { total: 16, num: 1, den: 4 }
    ];
    const t = trays[(idx || 0) % trays.length];
    const ans = (t.total / t.den) * t.num;

    return {
      sig: "w7-l4-" + t.num + "/" + t.den + "-of-" + t.total,
      badge: "Fraction of a Tray 🍪",
      prompt: "Split the " + t.total + " cookies into " + t.den + " equal groups, then pack " + t.num + "/" + t.den + "!",
      spoken: "Split the " + t.total + " cookies into " + t.den + " equal groups, then pack " + t.num + " of them!",
      interactionType: "custom",
      answer: String(ans),
      total: t.total,
      num: t.num,
      den: t.den,
      storyOpener: idx === 0 ? {
        artIcon: "cookie",
        title: "Share the Cookie Tray!",
        line: "Fractions work on whole trays of cookies too! Split the tray into equal groups, then pack the requested groups into the gift box.",
        spoken: "Split the cookie tray into equal groups, then pack the right number into the box!",
        cta: "Pack Cookies! 🍪"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Singapore Group Trick!",
        text: "To find " + t.num + "/" + t.den + " of " + t.total + ", divide " + t.total + " into " + t.den + " equal groups (" + (t.total / t.den) + " each), then take " + t.num + " group(s) = " + ans + "!",
        spoken: "Divide into equal groups first, then count how many cookies are in the groups you need!"
      } : null,
      hints: [
        "First tap Split into " + t.den + " Equal Groups.",
        "Count how many cookies are inside 1 group (" + (t.total / t.den) + " cookies).",
        "Pack " + t.num + " group(s) = " + ans + " cookies into the Gift Box!"
      ],
      mount: (stage, q, api) => W7.mountCookieTray(stage, q, api)
    };
  }

  // ---- LEVEL 5: FRACTION EQUIVALENCE MEMORY ----
  function genL5(diff, idx) {
    const sets = [
      [
        { id: "half",  labelA: "1/2", numA: 1, denA: 2, kindA: "pie", labelB: "2/4", numB: 2, denB: 4, kindB: "bar", color: "#fb7185" },
        { id: "third", labelA: "1/3", numA: 1, denA: 3, kindA: "pie", labelB: "2/6", numB: 2, denB: 6, kindB: "bar", color: "#a855f7" },
        { id: "whole", labelA: "2/2", numA: 2, denA: 2, kindA: "pie", labelB: "4/4", numB: 4, denB: 4, kindB: "bar", color: "#10b981" }
      ],
      [
        { id: "half2", labelA: "1/2", numA: 1, denA: 2, kindA: "bar", labelB: "3/6", numB: 3, denB: 6, kindB: "pie", color: "#f43f5e" },
        { id: "threeq",labelA: "3/4", numA: 3, denA: 4, kindA: "pie", labelB: "6/8", numB: 6, denB: 8, kindB: "bar", color: "#0ea5e9" },
        { id: "twoth", labelA: "2/3", numA: 2, denA: 3, kindA: "bar", labelB: "4/6", numB: 4, denB: 6, kindB: "pie", color: "#f59e0b" }
      ],
      [
        { id: "qtr",   labelA: "1/4", numA: 1, denA: 4, kindA: "pie", labelB: "2/8", numB: 2, denB: 8, kindB: "bar", color: "#ec4899" },
        { id: "half3", labelA: "2/4", numA: 2, denA: 4, kindA: "pie", labelB: "4/8", numB: 4, denB: 8, kindB: "bar", color: "#8b5cf6" },
        { id: "whole2",labelA: "3/3", numA: 3, denA: 3, kindA: "bar", labelB: "6/6", numB: 6, denB: 6, kindB: "pie", color: "#14b8a6" }
      ]
    ];
    const pairs = sets[(idx || 0) % sets.length];

    return {
      sig: "w7-l5-mem-" + idx,
      badge: "Fraction Memory 🃏",
      prompt: "Flip cards to match EQUIVALENT fractions (same amount, different cuts)!",
      spoken: "Flip two cards to match equivalent fractions that show the exact same amount!",
      interactionType: "custom",
      answer: "matched",
      pairs,
      storyOpener: idx === 0 ? {
        artIcon: "unicorn",
        title: "Twin Fractions Memory!",
        line: "Some fractions look different — like 1/2 and 2/4 — but show the EXACT same amount of cake! Find every matching twin!",
        spoken: "Find every pair of twin fractions that show the exact same amount!",
        cta: "Flip Cards! 🃏"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Double Top & Bottom!",
        text: "When you double BOTH the top and bottom numbers (1/3 → 2/6, 3/4 → 6/8), the amount stays the exact same!",
        spoken: "Doubling both the top and bottom numbers keeps the fraction equal!"
      } : null,
      hints: [
        "Look at the shaded pictures on the cards — do they fill the same amount?",
        "Remember: 1/2 = 2/4 = 3/6 = 4/8!",
        "Also 1/3 = 2/6, 2/3 = 4/6, and 3/4 = 6/8."
      ],
      mount: (stage, q, api) => W7.mountFractionMemory(stage, q, api)
    };
  }

  // ---- LEVEL 6: THIRDS & SIXTHS ----
  function genL6(diff, idx) {
    const tasks = [
      { num: 1, den: 3 },
      { num: 2, den: 6 },
      { num: 2, den: 3 },
      { num: 4, den: 6 },
      { num: 5, den: 6 },
      { num: 3, den: 6 }
    ];
    const t = tasks[(idx || 0) % tasks.length];

    return {
      sig: "w7-l6-" + t.num + "/" + t.den,
      badge: "Thirds & Sixths 🍰",
      prompt: t.den === 3
        ? "Cut the sheet cake into 3 thirds and frost " + t.num + "/3!"
        : "Cut into thirds, then split each third into sixths, and frost " + t.num + "/6!",
      spoken: t.den === 3
        ? "Cut the cake into three equal thirds and frost " + t.num + " of them."
        : "Cut into thirds, split into sixths, and frost " + t.num + " sixths.",
      interactionType: "custom",
      answer: t.num + "/" + t.den,
      targetNum: t.num,
      targetDen: t.den,
      storyOpener: idx === 0 ? {
        artIcon: "strawberry",
        title: "From Thirds to Sixths!",
        line: "Watch magic happen: when you cut a rectangular berry cake into 3 thirds, and then slice every third in half, you get 6 sixths!",
        spoken: "Cut the berry cake into thirds, and slice every third in half to make sixths!",
        cta: "Frost the Cake! 🍰"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Thirds & Sixths Connection!",
        text: "Every 1 third splits into 2 sixths! So 1/3 = 2/6, 2/3 = 4/6, and 3/6 = 1/2!",
        spoken: "Every one third splits into two sixths!"
      } : null,
      hints: [
        "First cut the sheet cake into 3 equal thirds.",
        t.den === 6 ? "Next tap Split Each Third to turn 3 thirds into 6 sixths!" : "Now tap " + t.num + " third(s) to frost them!",
        "Make sure " + t.num + " of the " + t.den + " pieces have strawberries on top!"
      ],
      mount: (stage, q, api) => W7.mountThirdsSixthsCake(stage, q, api)
    };
  }

  // ---- LEVEL 7: MAGIC JUICE PITCHERS ----
  function genL7(diff, idx) {
    const orders = [
      { targetMl: 500,  targetLabel: "1/2 L", flavorName: "Strawberry Punch", liquidGradient: "linear-gradient(to top,#e11d48,#fb7185)" },
      { targetMl: 250,  targetLabel: "1/4 L", flavorName: "Sweet Lulo Juice", liquidGradient: "linear-gradient(to top,#16a34a,#86efac)" },
      { targetMl: 750,  targetLabel: "3/4 L", flavorName: "Mango Smoothie",   liquidGradient: "linear-gradient(to top,#ea580c,#facc15)" },
      { targetMl: 1000, targetLabel: "1 L",   flavorName: "Blueberry Fizz",   liquidGradient: "linear-gradient(to top,#4f46e5,#38bdf8)" },
      { targetMl: 750,  startMl: 250, targetLabel: "3/4 L", flavorName: "Top-Up Berry Jug", liquidGradient: "linear-gradient(to top,#db2777,#f472b6)" },
      { targetMl: 500,  startMl: 250, targetLabel: "1/2 L", flavorName: "Top-Up Lulo Jug",  liquidGradient: "linear-gradient(to top,#059669,#34d399)" }
    ];
    const o = orders[(idx || 0) % orders.length];

    return {
      sig: "w7-l7-" + o.targetMl + "-" + (o.startMl || 0),
      badge: "Magic Juice Pitchers 🫗",
      prompt: o.startMl
        ? "Start at 1/4 L and hold to pour up to " + o.targetLabel + " (" + o.targetMl + " mL)!"
        : "Hold to pour " + o.targetLabel + " (" + o.targetMl + " mL) of " + o.flavorName + "!",
      spoken: "Hold to pour " + o.targetLabel + " of " + o.flavorName + ".",
      interactionType: "custom",
      answer: String(o.targetMl),
      targetMl: o.targetMl,
      startMl: o.startMl || 0,
      targetLabel: o.targetLabel,
      flavorName: o.flavorName,
      liquidGradient: o.liquidGradient,
      storyOpener: idx === 0 ? {
        artIcon: "jar",
        title: "Measure Magical Liters!",
        line: "1 Liter equals 1,000 mL! Hold the pour button (or add 1/4 L cups) and stop right on the fraction line!",
        spoken: "Hold to pour juice and stop right on the fraction line!",
        cta: "Pour Juice! 🫗"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Liter Fractions to Remember!",
        text: "1/4 L = 250 mL · 1/2 L = 500 mL · 3/4 L = 750 mL · 1 Whole L = 1,000 mL!",
        spoken: "One quarter liter is 250 milliliters, and one half liter is 500 milliliters!"
      } : null,
      hints: [
        "Watch the dashed fraction lines on the glass pitcher.",
        "One 1/4 L cup adds 250 mL at a time!",
        "Stop right at " + o.targetLabel + " (" + o.targetMl + " mL) and tap Check."
      ],
      mount: (stage, q, api) => W7.mountSmoothJuicePitcher(stage, q, api)
    };
  }

  // ---- LEVEL 8: BOSS — CHEF RAINBOW'S BIRTHDAY CAKE PARTY ----
  function genL8(diff, idx) {
    const i = (idx || 0) % 6;
    const opener = i === 0 ? {
      artIcon: "cupcake",
      title: "Boss: Chef Rainbow's Birthday Party!",
      line: "All your kingdom friends came for the birthday feast! Slice cakes, fix unfair cuts, share cookies, and pour party punch!",
      spoken: "Help Chef Rainbow serve cakes, cookies, and punch to all the birthday guests!",
      cta: "Start the Party! 🎂"
    } : null;

    const compare = (i === 0 || i === 5) ? {
      artIcon: "owl",
      title: "Master Fraction Baker!",
      text: "You sliced halves, quarters, thirds, sixths, cookie trays, and liters like a true Rainbow Bakery Chef!",
      spoken: "You served the whole birthday party like a master fraction chef!"
    } : null;

    if (i === 0) {
      return {
        sig: "w7-l8-r1-pizza",
        badge: "Boss: Birthday Party 🎂",
        prompt: "Clover & Pip want 2/4 (= 1/2) of the Birthday Pizza!",
        spoken: "Cut the birthday pizza into quarters and serve two quarters!",
        interactionType: "custom",
        answer: "2/4",
        bossMode: "pizza",
        roundNum: 1,
        guestIcon: "bunny",
        partyTag: "Slice & Serve 🍕",
        targetNum: 2,
        targetDen: 4,
        flavor: "Birthday Party Pizza",
        storyOpener: opener,
        strategyCompare: compare,
        hints: ["Slice into 4 equal quarters.", "Serve 2 slices (2/4 = 1/2).", "Tap Serve Plate!"],
        mount: (stage, q, api) => W7.mountBirthdayBoss(stage, q, api)
      };
    }
    if (i === 1) {
      return {
        sig: "w7-l8-r2-thirds",
        badge: "Boss: Birthday Party 🎂",
        prompt: "Starlight wants 2/6 (= 1/3) of the Rainbow Birthday Cake!",
        spoken: "Cut the cake into thirds, split into sixths, and frost two sixths!",
        interactionType: "custom",
        answer: "2/6",
        bossMode: "thirds",
        roundNum: 2,
        guestIcon: "unicorn",
        partyTag: "Thirds → Sixths 🍰",
        targetNum: 2,
        targetDen: 6,
        hints: ["Cut into 3 thirds first.", "Then split each third into 6 sixths.", "Frost 2 of the 6 pieces!"],
        mount: (stage, q, api) => W7.mountBirthdayBoss(stage, q, api)
      };
    }
    if (i === 2) {
      return {
        sig: "w7-l8-r3-fair",
        badge: "Boss: Birthday Party 🎂",
        prompt: "Spark cut the cake unfairly! Slide the knives to make 4 equal parts!",
        spoken: "Fix Spark's unfair cut so all four guests get equal cake!",
        interactionType: "custom",
        answer: "fair-4",
        bossMode: "fair",
        roundNum: 3,
        guestIcon: "dragon",
        partyTag: "Fair Share Rescue ⚖️",
        parts: 4,
        startCuts: [15, 55, 85],
        alreadyFair: false,
        hints: ["Tap Overlap Pieces to see the uneven slices.", "Slide the knives or tap Align Equal.", "Confirm when all 4 are 25%!"],
        mount: (stage, q, api) => W7.mountBirthdayBoss(stage, q, api)
      };
    }
    if (i === 3) {
      return {
        sig: "w7-l8-r4-tray",
        badge: "Boss: Birthday Party 🎂",
        prompt: "Pack 1/4 of the 12 birthday cookies for Sunny's gift bag!",
        spoken: "Split 12 cookies into 4 equal groups and pack one quarter for Sunny!",
        interactionType: "custom",
        answer: "3",
        bossMode: "tray",
        roundNum: 4,
        guestIcon: "fox",
        partyTag: "Cookie Favor Bag 🍪",
        total: 12,
        num: 1,
        den: 4,
        hints: ["Split the 12 cookies into 4 equal groups.", "Each group has 3 cookies.", "Pack 3 cookies into the Gift Box!"],
        mount: (stage, q, api) => W7.mountBirthdayBoss(stage, q, api)
      };
    }
    if (i === 4) {
      return {
        sig: "w7-l8-r5-pour",
        badge: "Boss: Birthday Party 🎂",
        prompt: "Pour 3/4 L (750 mL) of Rainbow Berry Punch for the toast!",
        spoken: "Hold to pour three quarters of a liter of party punch!",
        interactionType: "custom",
        answer: "750",
        bossMode: "pour",
        roundNum: 5,
        guestIcon: "owl",
        partyTag: "Party Punch 🫗",
        targetMl: 750,
        targetLabel: "3/4 L",
        flavorName: "Rainbow Party Punch",
        liquidGradient: "linear-gradient(to top,#ec4899,#a855f7)",
        hints: ["3/4 L is three 1/4 L cups.", "3 × 250 mL = 750 mL.", "Stop at the 3/4 L dashed line!"],
        mount: (stage, q, api) => W7.mountBirthdayBoss(stage, q, api)
      };
    }
    return {
      sig: "w7-l8-r6-choco",
      badge: "Boss: Birthday Party 🎂",
      prompt: "Finale! Prove whether 2/3 and 4/6 of the birthday chocolate bar are equal!",
      spoken: "Final round! Shade two thirds and four sixths, overlap them, and compare!",
      interactionType: "custom",
      answer: "2/3:4/6",
      bossMode: "choco",
      roundNum: 6,
      guestIcon: "unicorn",
      partyTag: "Grand Finale 🏆",
      a: [2, 3],
      b: [4, 6],
      strategyCompare: compare,
      hints: ["Shade 2 of 3 on Top Bar and 4 of 6 on Bottom Bar.", "Tap Slide & Compare Length.", "They are the exact same length (=)!"],
      mount: (stage, q, api) => W7.mountBirthdayBoss(stage, q, api)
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

  // Magic Notebook: closed on direct manipulation levels, open on cookie tray & boss where Amalia may jot groups/mL
  const notebook = {
    1: "closed",
    2: "closed",
    3: "closed",
    4: "open",
    5: "closed",
    6: "closed",
    7: "closed",
    8: "open"
  };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.bakery = { id: "bakery", genLevel, notebook };
})(window);
