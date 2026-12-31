/* World 10: Measure & Graph — 20X Redesign (8 Distinct Interactive Levels + Boss, Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W10 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w10) || {};

  // ---- LEVEL 1: RIBBON COMPARE ----
  function genL1(diff, idx) {
    const names = [
      ["Pink Ribbon", "Blue Ribbon"],
      ["Fairy Silk", "Sky Ribbon"],
      ["Rose Sash", "Starlight Tape"],
      ["Petal Ribbon", "Ocean Ribbon"]
    ];
    const pair = names[idx % names.length];
    const shorter = H.randInt(5, 9);
    const d = H.randInt(3, 7);
    const swap = idx % 2 === 1;
    const lenA = swap ? shorter : shorter + d;
    const lenB = swap ? shorter + d : shorter;

    return {
      sig: "w10-l1-" + lenA + "-" + lenB + "-" + idx,
      badge: "Ribbon Compare 🎀",
      prompt: "Align both ribbons and find how much longer the big one is!",
      spoken: "Align both ribbons on the start line, then measure the golden difference!",
      interactionType: "custom",
      nameA: pair[0],
      nameB: pair[1],
      lenA,
      lenB,
      diff: d,
      initOffsetPx: H.randInt(64, 130),
      answer: String(d),
      storyOpener: idx === 0 ? {
        artIcon: "star",
        title: "Align the Magic Ribbons!",
        line: "You can't compare ribbons if they don't start at the same line! Slide them together and measure the golden overhang.",
        spoken: "Slide the ribbons to the same start line, then measure how much longer the big ribbon is!",
        cta: "Compare Ribbons! 🎀"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Japanese Measurement Rule!",
        text: "Always line up the left edges at 0 first — then the extra piece shows the exact difference!",
        spoken: "Always line up the left edges first, then measure the extra piece!"
      } : null,
      hints: [
        "Slide the blue ribbon left or tap Align Left Edges.",
        "Look at the golden difference strip at the right end!",
        Math.max(lenA, lenB) + " − " + Math.min(lenA, lenB) + " = " + d + " cm!"
      ],
      mount: (stage, q, api) => W10.mountRibbonCompare(stage, q, api)
    };
  }

  // ---- LEVEL 2: GUESS THEN MEASURE (Paperclips) ----
  function genL2(diff, idx) {
    const items = [
      { label: "Fairy Wand", icon: "star" },
      { label: "Magic Pencil", icon: "pencil" },
      { label: "Rainbow Brush", icon: "flower" },
      { label: "Crystal Flute", icon: "crystal" }
    ];
    const it = items[idx % items.length];
    const targetClips = H.randInt(4, 9);

    return {
      sig: "w10-l2-" + it.label + "-" + targetClips + "-" + idx,
      badge: "Guess Then Measure 📎",
      prompt: "First estimate, then lay paperclips end-to-end!",
      spoken: "First guess how many paperclips long, then lay clips end to end!",
      interactionType: "custom",
      objectLabel: it.label,
      iconName: it.icon,
      targetClips,
      answer: String(targetClips),
      storyOpener: idx === 0 ? {
        artIcon: "pencil",
        title: "Guess First, Measure Second!",
        line: "Real scientists always estimate before they measure! Lock in your guess, then lay paperclips with zero gaps.",
        spoken: "Scientists always estimate first! Lock your guess, then lay paperclips end to end!",
        cta: "Start Measuring! 📎"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's No-Gap Rule!",
        text: "When measuring with clips, every clip must touch the next one with no gaps and no overlaps!",
        spoken: "Every paperclip touches the next one with no gaps and no overlaps!"
      } : null,
      hints: [
        "Lock your guess first with + or −.",
        "Tap +1 Clip until the clips reach the very tip of the " + it.label.toLowerCase() + ".",
        "Count your clips — it takes " + targetClips + " clips!"
      ],
      mount: (stage, q, api) => W10.mountGuessAndClipMeasure(stage, q, api)
    };
  }

  // ---- LEVEL 3: CENTIMETER RULER (Draggable Ruler + Cut Ribbon!) ----
  function genL3(diff, idx) {
    const isCut = idx === 2 || idx === 5;
    const targetCm = H.randInt(4, 12);
    const items = [
      { label: "Magic Ribbon", icon: "star" },
      { label: "Crystal Pencil", icon: "pencil" },
      { label: "Golden Bookmark", icon: "book" },
      { label: "Fairy Feather", icon: "butterfly" }
    ];
    const it = items[idx % items.length];

    return {
      sig: "w10-l3-" + (isCut ? "cut-" : "meas-") + targetCm + "-" + idx,
      badge: "Centimeter Ruler 📏",
      prompt: isCut ? "Align 0 on the ruler and cut a " + targetCm + " cm ribbon!" : "Slide the ruler to 0 and measure in cm!",
      spoken: isCut ? "Align zero on the ruler and cut a " + targetCm + " centimeter ribbon!" : "Drag the ruler so zero lines up with the left edge, then type the length!",
      interactionType: "custom",
      mode: isCut ? "cut" : "measure",
      targetCm,
      objectLabel: it.label,
      iconName: it.icon,
      objOffsetPx: H.randInt(64, 118),
      answer: String(targetCm),
      storyOpener: idx === 0 ? {
        artIcon: "pencil",
        title: "Start at Zero!",
        line: "Watch out — the ribbon doesn't start at the edge! Drag the wooden ruler so 0 lines up with the left end.",
        spoken: "Drag the wooden ruler so zero lines up with the left end of the ribbon!",
        cta: "Grab the Ruler! 📏"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Broken-Ruler Trick!",
        text: "If you ever start at 2 instead of 0, you can still measure by subtracting: end − start = length!",
        spoken: "If you start at two instead of zero, subtract the start from the end!"
      } : null,
      hints: [
        "Move the ruler left or right until 0 touches the left edge.",
        "Follow the right edge straight down to the number on the ruler!",
        "The exact length is " + targetCm + " cm."
      ],
      mount: (stage, q, api) => W10.mountRulerAndCut(stage, q, api)
    };
  }

  // ---- LEVEL 4: TILE THE GARDEN (Area with >=72px tiles!) ----
  function genL4(diff, idx) {
    const areas = [8, 10, 12, 9, 14, 15];
    const targetArea = areas[idx % areas.length];
    const icons = ["flower", "strawberry", "star", "crystal", "butterfly", "flower"];
    const extraChallenge = (idx === 2 || idx === 5)
      ? "Make a creative shape (not just one straight line) with area " + targetArea + "!"
      : null;

    return {
      sig: "w10-l4-area-" + targetArea + "-" + idx,
      badge: "Tile the Garden 🌺",
      prompt: "Plant exactly " + targetArea + " square tiles in the garden!",
      spoken: "Tap garden squares to cover an area of exactly " + targetArea + " square tiles!",
      interactionType: "custom",
      cols: 6,
      rows: 4,
      targetArea,
      tileIcon: icons[idx % icons.length],
      extraChallenge,
      answer: String(targetArea),
      storyOpener: idx === 0 ? {
        artIcon: "flower",
        title: "Design the Royal Flowerbed!",
        line: "Different shapes can have the exact same area! Tap squares to plant a flowerbed of the exact target area.",
        spoken: "Different shapes can have the exact same area! Plant the exact number of square tiles!",
        cta: "Plant Flowers! 🌺"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Rectangle Shortcut!",
        text: "A 3-by-4 rectangle and a 2-by-6 rectangle look totally different, but BOTH have an area of 12 tiles!",
        spoken: "A three by four rectangle and a two by six rectangle both have an area of twelve!"
      } : null,
      hints: [
        "Each garden square counts as 1 square tile.",
        "Watch the counter at the top right as you tap!",
        "You need exactly " + targetArea + " tiles planted."
      ],
      mount: (stage, q, api) => W10.mountGardenArea20X(stage, q, api)
    };
  }

  // ---- LEVEL 5: MARKET WEIGHT SCALE (100, 200, 500 g weights) ----
  function genL5(diff, idx) {
    const bank = [
      { leftVal: 700, items: [{ icon: "apple", label: "Apples (700 g)" }] },
      { leftVal: 850, items: [{ icon: "strawberry", label: "Berries (850 g)" }] },
      { leftVal: 900, items: [{ icon: "apple", label: "Apples (500 g)" }, { icon: "pandebono", label: "Pandebono (400 g)" }] },
      { leftVal: 600, items: [{ icon: "cookie", label: "Cookie Jar (600 g)" }] },
      { leftVal: 1150, items: [{ icon: "basket", label: "Fruit Basket (1,150 g)" }] },
      { leftVal: 950, items: [{ icon: "strawberry", label: "Berries (600 g)" }, { icon: "cupcake", label: "Cake (350 g)" }] }
    ];
    const item = bank[idx % bank.length];

    return {
      sig: "w10-l5-" + item.leftVal + "-" + idx,
      badge: "Market Weight Scale ⚖️",
      prompt: "Add 500, 200, 100, or 50 g weights to balance the scale!",
      spoken: "Add gram weights to the right pan until the market scale is perfectly balanced!",
      interactionType: "custom",
      leftVal: item.leftVal,
      items: item.items,
      answer: String(item.leftVal),
      storyOpener: idx === 0 ? {
        artIcon: "apple",
        title: "Weigh at the Kingdom Market!",
        line: "The market scale tilts toward the heavier side! Put 500 g, 200 g, and 100 g weights on the pan until it sits flat.",
        spoken: "Put gram weights on the scale until both pans balance flat!",
        cta: "Weigh Produce! ⚖️"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Big-Weight-First Trick!",
        text: "Start with the biggest weight (500 g) that fits without tipping too far, then add 200 g and 100 g!",
        spoken: "Start with the biggest weight that fits, then add smaller weights to balance!"
      } : null,
      hints: [
        "Start by adding 500 g weights first!",
        "Watch the scale needle — when both numbers match, it sits flat.",
        "Total target weight is " + item.leftVal + " g."
      ],
      mount: (stage, q, api) => W10.mountMarketScale20X(stage, q, api)
    };
  }

  // ---- LEVEL 6: POUR THE MAGIC JUICE (Press-and-hold mL pitcher!) ----
  function genL6(diff, idx) {
    const recipes = [
      { targetMl: 500, recipeLabel: "Berry Potion: 500 mL", icon: "strawberry", grad: "linear-gradient(to top, #db2777, #f472b6)" },
      { targetMl: 350, recipeLabel: "Sunshine Juice: 350 mL", icon: "star", grad: "linear-gradient(to top, #ea580c, #fbbf24)" },
      { targetMl: 650, recipeLabel: "Mix 500 mL + 150 mL = ? mL", icon: "flower", grad: "linear-gradient(to top, #9333ea, #e879f9)" },
      { targetMl: 750, recipeLabel: "Sky Nectar: 750 mL", icon: "crystal-blue", grad: "linear-gradient(to top, #0284c7, #38bdf8)" },
      { targetMl: 450, recipeLabel: "Apple Cider: 450 mL", icon: "apple", grad: "linear-gradient(to top, #16a34a, #4ade80)" },
      { targetMl: 850, recipeLabel: "Mix 600 mL + 250 mL = ? mL", icon: "crystal-gold", grad: "linear-gradient(to top, #d97706, #fde047)" }
    ];
    const r = recipes[idx % recipes.length];

    return {
      sig: "w10-l6-" + r.targetMl + "-" + idx,
      badge: "Pour the Magic Juice 🫗",
      prompt: "Hold to pour exactly " + (r.recipeLabel.includes("+") ? "the combined recipe!" : r.targetMl + " mL!"),
      spoken: "Hold the pour button until the magic juice reaches the exact milliliter mark!",
      interactionType: "custom",
      maxMl: 1000,
      targetMl: r.targetMl,
      stepMl: 50,
      recipeLabel: r.recipeLabel,
      iconName: r.icon,
      liquidGrad: r.grad,
      answer: String(r.targetMl),
      storyOpener: idx === 0 ? {
        artIcon: "strawberry",
        title: "Mix the Magic Juice!",
        line: "Hold the pour button to fill the graduated pitcher! Watch the mL lines closely so you don't overflow.",
        spoken: "Hold the pour button to fill the pitcher to the exact milliliter mark!",
        cta: "Pour Juice! 🫗"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Half-Liter Landmark!",
        text: "1,000 mL is 1 full Liter, and 500 mL is halfway up the pitcher!",
        spoken: "One thousand milliliters is one full liter, and five hundred is halfway!"
      } : null,
      hints: [
        "Hold the blue button to pour fast, or tap +50 mL to fine-tune!",
        "Look at the dashed 200, 400, 600, 800 mL lines on the glass.",
        "Stop right at " + r.targetMl + " mL!"
      ],
      mount: (stage, q, api) => W10.mountMagicJuicePour(stage, q, api)
    };
  }

  // ---- LEVEL 7: MYSTERY PICTOGRAM (Scale 1:5 & 1:10) ----
  function genL7(diff, idx) {
    const scale = idx % 2 === 0 ? 5 : 10;
    const surveys = [
      [
        { name: "Berries", icon: "strawberry", mult: 5 },
        { name: "Apples", icon: "apple", mult: 3 },
        { name: "Cookies", icon: "cookie", mult: 4 }
      ],
      [
        { name: "Flowers", icon: "flower", mult: 4 },
        { name: "Stars", icon: "star", mult: 6 },
        { name: "Butterflies", icon: "butterfly", mult: 2 }
      ],
      [
        { name: "Cupcakes", icon: "cupcake", mult: 5 },
        { name: "Pandebono", icon: "pandebono", mult: 2 },
        { name: "Cookies", icon: "cookie", mult: 3 }
      ]
    ];
    const base = surveys[idx % surveys.length];
    const categories = base.map((c) => ({ name: c.name, icon: c.icon, count: c.mult * scale }));
    const askFollowUp = idx === 2 || idx === 5;
    const maxCat = categories.reduce((a, b) => a.count > b.count ? a : b);
    const minCat = categories.reduce((a, b) => a.count < b.count ? a : b);

    return {
      sig: "w10-l7-s" + scale + "-" + categories.map((c) => c.count).join("-") + "-" + idx,
      badge: "Mystery Pictogram 📊",
      prompt: "Build the pictogram! Each icon = " + scale + ".",
      spoken: "Build the pictogram from the survey! Remember, each icon stands for " + scale + "!",
      interactionType: "custom",
      scale,
      categories,
      followUpPrompt: askFollowUp ? "How many MORE votes did " + maxCat.name + " get than " + minCat.name + "?" : null,
      followUpAnswer: askFollowUp ? (maxCat.count - minCat.count) : null,
      answer: categories.map((c) => c.count / scale).join(","),
      storyOpener: idx === 0 ? {
        artIcon: "star",
        title: "Build the Scaled Pictogram!",
        line: "Too many votes to draw one by one! Use the Scale Key so every single icon stands for " + scale + " votes.",
        spoken: "Use the scale key so every icon stands for " + scale + " votes!",
        cta: "Build the Graph! 📊"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Skip-Count Check!",
        text: "Skip-count by " + scale + "s as you tap each icon (" + scale + ", " + (scale * 2) + ", " + (scale * 3) + "...) to check every row!",
        spoken: "Skip count by " + scale + "s as you add each icon to check every row!"
      } : null,
      hints: [
        "Each icon equals " + scale + ", NOT 1!",
        "For " + categories[0].name + " (" + categories[0].count + "), skip-count by " + scale + "s: you need " + (categories[0].count / scale) + " icons.",
        "Check every row matches its survey number!"
      ],
      mount: (stage, q, api) => W10.mountPictogram20X(stage, q, api)
    };
  }

  // ---- LEVEL 8: BOSS — KINGDOM FAIR (Probability Bag + Spinner Wheel!) ----
  function genL8(diff, idx) {
    const colors = [
      { id: "gold", label: "Gold", fill: "#fde047", stroke: "#ca8a04", icon: "star" },
      { id: "pink", label: "Pink", fill: "#f9a8d4", stroke: "#db2777", icon: "flower" },
      { id: "blue", label: "Blue", fill: "#7dd3fc", stroke: "#0284c7", icon: "crystal-blue" }
    ];
    const modes = ["certain", "impossible", "possible", "possible", "certain", "impossible"];
    const targetMode = modes[idx % modes.length];
    const targetColor = colors[idx % colors.length].id;
    const bagSize = idx >= 3 ? 8 : 6;
    const targetLabel = colors.find((c) => c.id === targetColor).label;

    return {
      sig: "w10-l8-" + targetMode + "-" + targetColor + "-" + bagSize + "-" + idx,
      badge: "🎪 BOSS: Kingdom Fair",
      prompt: "Fill the bag so pulling " + targetLabel + " is " + targetMode.toUpperCase() + "!",
      spoken: "Fill the magic bag so pulling a " + targetLabel + " marble is " + targetMode + ", then spin to test it!",
      interactionType: "custom",
      colors,
      targetColor,
      targetMode,
      bagSize,
      answer: targetMode,
      storyOpener: idx === 0 ? {
        artIcon: "star",
        title: "Welcome to the Kingdom Fair!",
        line: "Run the Mystery Marble Booth! Fill the bag with marbles to make each outcome CERTAIN, POSSIBLE, or IMPOSSIBLE — then spin the wheel to test!",
        spoken: "Welcome to the Kingdom Fair! Fill the marble bag to make each outcome certain, possible, or impossible!",
        cta: "Open the Booth! 🎪"
      } : null,
      strategyCompare: idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Chance Summary!",
        text: "CERTAIN = all marbles match. IMPOSSIBLE = zero marbles match. POSSIBLE = mixed colors!",
        spoken: "Certain means all match, impossible means zero match, and possible means mixed!"
      } : null,
      hints: [
        "CERTAIN means EVERY marble in the bag is " + targetLabel + ".",
        "IMPOSSIBLE means ZERO marbles are " + targetLabel + ".",
        "POSSIBLE means put SOME " + targetLabel + " and SOME other colors!"
      ],
      mount: (stage, q, api) => W10.mountKingdomFairBoss(stage, q, api)
    };
  }

  function genLevel(level, diff, puzzleIndex) {
    const idx = puzzleIndex || 0;
    if (level === 1) return genL1(diff, idx);
    if (level === 2) return genL2(diff, idx);
    if (level === 3) return genL3(diff, idx);
    if (level === 4) return genL4(diff, idx);
    if (level === 5) return genL5(diff, idx);
    if (level === 6) return genL6(diff, idx);
    if (level === 7) return genL7(diff, idx);
    return genL8(diff, idx);
  }

  const notebook = { 1: "open", 2: "closed", 3: "closed", 4: "closed", 5: "open", 6: "open", 7: "closed", 8: "closed" };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.measure_graph = { id: "measure_graph", genLevel, notebook };
})(window);
