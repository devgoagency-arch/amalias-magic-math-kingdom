/* World 4: Unicorn Meadow (groups) — 20X Redesign (8 Distinct CPA Levels + Constraint Boss, Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W4 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w4) || {};

  // ---- LEVEL 1: RIVER SKIP STONES (+2, +5, +7, +10 forward/backward + Rule Detective + Fix Clover) ----
  function genL1(diff, idx) {
    const i = idx || 0;
    if (i === 5) {
      // Deep thinking: Fix Clover's hop mistake!
      const step = H.pick([7, -7, 5]);
      const start = step > 0 ? H.randInt(25, 65) : H.randInt(75, 110);
      const seq = [0, 1, 2, 3, 4].map((k) => start + k * step);
      const wrongIdx = 3;
      const wrongVal = seq[wrongIdx] + (step > 0 ? 2 : -2);
      return {
        sig: "w4-l1-fix-" + start + "-" + step,
        badge: "River Skip Stones 🔍",
        prompt: "Clover made a mistake! Tap the wrong stone and fix it!",
        spoken: "Clover made a mistake hopping across the river! Tap the wrong stone and fix it!",
        interactionType: "custom",
        mode: "fix",
        seq,
        step,
        blanks: [wrongIdx],
        wrongIdx,
        wrongVal,
        answer: String(seq[wrongIdx]),
        strategyCompare: {
          artIcon: "owl",
          title: "Pip's Jump-by-7 Trick!",
          text: "To jump +7, jump +10 and hop back 3! To jump −7, jump −10 and hop forward 3!",
          spoken: "To jump plus seven, jump plus ten and hop back three!"
        },
        hints: [
          "Check the jump between Stone 1 and Stone 2.",
          "Stone 4 has " + wrongVal + ", which breaks the pattern!",
          "Tap Stone 4 and type " + seq[wrongIdx] + "."
        ],
        mount: (stage, q, api) => W4.mountRiverSkipStones(stage, q, api)
      };
    }

    const configs = [
      { step: 7, start: H.randInt(14, 42), blanks: [3, 4], hideRule: false },
      { step: -5, start: H.randInt(75, 115), blanks: [3, 4], hideRule: false },
      { step: 7, start: H.randInt(28, 56), blanks: [2, 4], hideRule: true }, // Rule Detective!
      { step: 10, start: H.randInt(125, 245), blanks: [3, 4], hideRule: false },
      { step: -7, start: H.randInt(84, 120), blanks: [3, 4], hideRule: false }
    ];
    const cfg = configs[i % configs.length];
    const seq = [0, 1, 2, 3, 4].map((k) => cfg.start + k * cfg.step);

    return {
      sig: "w4-l1-" + cfg.start + "-" + cfg.step + "-" + i,
      badge: "River Skip Stones 🦄",
      prompt: cfg.hideRule
        ? "Discover the secret jump and fill the missing stones!"
        : "Hop Starlight across the river by " + (cfg.step > 0 ? "+" : "−") + Math.abs(cfg.step) + "!",
      spoken: cfg.hideRule
        ? "Discover the secret jump and fill the missing stones!"
        : "Hop Starlight across the river by " + (cfg.step > 0 ? "plus " : "minus ") + Math.abs(cfg.step) + "!",
      interactionType: "custom",
      mode: "hop",
      seq,
      step: cfg.step,
      blanks: cfg.blanks,
      hideRule: cfg.hideRule,
      answer: String(seq[cfg.blanks[cfg.blanks.length - 1]]),
      storyOpener: i === 0 ? {
        artIcon: "unicorn",
        title: "Cross Rainbow River!",
        line: "Starlight wants to reach the meadow! Hop from stone to stone and write the missing numbers!",
        spoken: "Starlight wants to reach the meadow! Hop from stone to stone and write the missing numbers!",
        cta: "Start Hopping! 🦄"
      } : null,
      strategyCompare: i === 0 ? {
        artIcon: "owl",
        title: "How Pip hops by 7!",
        text: "+7 is the same as +10 then −3! Try it on the next stone!",
        spoken: "Plus seven is the same as plus ten then minus three!"
      } : null,
      hints: [
        "Tap the glowing stone to hop Starlight forward.",
        "Each jump changes by " + (cfg.step > 0 ? "+" : "−") + Math.abs(cfg.step) + ".",
        "The missing stones are " + cfg.blanks.map((b) => seq[b]).join(" and ") + "."
      ],
      mount: (stage, q, api) => W4.mountRiverSkipStones(stage, q, api)
    };
  }

  // ---- LEVEL 2: EQUAL GROUPS PICNIC ----
  function genL2(diff, idx) {
    const i = idx || 0;
    const bank = [
      { groups: 3, perGroup: 4, item: "strawberry", name: "strawberries" },
      { groups: 4, perGroup: 5, item: "apple", name: "apples" },
      { groups: 3, perGroup: 5, item: "strawberry", name: "strawberries", startPlates: [7, 4, 4] }, // Fix unfair!
      { groups: 4, perGroup: 3, item: "cupcake", name: "cupcakes" },
      { groups: 3, perGroup: 6, item: "cookie", name: "cookies" },
      { groups: 4, perGroup: 6, item: "strawberry", name: "strawberries", askTotal: true } // Two-step!
    ];
    const b = bank[i % bank.length];
    const isFix = Boolean(b.startPlates);
    return {
      sig: "w4-l2-" + b.groups + "x" + b.perGroup + "-" + i,
      badge: "Equal Groups Picnic 🍓",
      prompt: isFix
        ? "Sunny made unfair plates! Move treats so all " + b.groups + " plates are equal!"
        : "Put " + b.perGroup + " " + b.name + " on each of the " + b.groups + " plates!",
      spoken: isFix
        ? "Sunny made unfair plates! Move treats so all " + b.groups + " plates are equal!"
        : "Put " + b.perGroup + " " + b.name + " on each of the " + b.groups + " plates!",
      interactionType: "custom",
      groups: b.groups,
      perGroup: b.perGroup,
      item: b.item,
      startPlates: b.startPlates || null,
      askTotal: Boolean(b.askTotal),
      answer: String(b.groups * b.perGroup),
      storyOpener: i === 0 ? {
        artIcon: "strawberry",
        title: "Meadow Picnic Time!",
        line: "Every plate at the unicorn picnic needs the exact same number of sweet treats!",
        spoken: "Every plate at the unicorn picnic needs the exact same number of sweet treats!",
        cta: "Set the Picnic! 🍓"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Skip-Count!",
        text: b.groups + " groups of " + b.perGroup + " = " + Array(b.groups).fill(b.perGroup).join(" + ") + " = " + (b.groups * b.perGroup) + "!",
        spoken: b.groups + " groups of " + b.perGroup + " equals " + (b.groups * b.perGroup) + "!"
      } : null,
      hints: [
        isFix ? "Tap a plate with more treats, then tap a plate with fewer!" : "Drag treats from the basket onto each plate.",
        "Every plate should show " + b.perGroup + " treats.",
        b.groups + " plates of " + b.perGroup + " make " + (b.groups * b.perGroup) + " total!"
      ],
      mount: (stage, q, api) => W4.mountEqualPicnic(stage, q, api)
    };
  }

  // ---- LEVEL 3: FLOWER ARRAY GARDEN (Drag rows x cols + Rotate for Commutativity!) ----
  function genL3(diff, idx) {
    const i = idx || 0;
    const bank = [
      { r: 3, c: 4, item: "flower", mode: "exact" },
      { r: 3, c: 5, item: "flower", mode: "exact", requireRotate: true },
      { r: 3, c: 4, item: "butterfly", mode: "different", targetTotal: 12, forbidR: 2, forbidC: 6 },
      { r: 4, c: 5, item: "flower", mode: "exact", requireRotate: true },
      { r: 4, c: 6, item: "star", mode: "exact" },
      { r: 3, c: 6, item: "flower", mode: "different", targetTotal: 18, forbidR: 2, forbidC: 9 }
    ];
    const b = bank[i % bank.length];
    return {
      sig: "w4-l3-" + b.r + "x" + b.c + "-" + i,
      badge: "Flower Array Garden 🌸",
      prompt: b.mode === "different"
        ? "Clover planted " + b.forbidR + "×" + b.forbidC + " = " + b.targetTotal + ". Plant a DIFFERENT rectangle of " + b.targetTotal + "!"
        : b.requireRotate
          ? "Plant " + b.r + " rows of " + b.c + ", then Rotate 🔄 to see the twin array!"
          : "Drag across the garden to plant " + b.r + " rows of " + b.c + "!",
      spoken: b.mode === "different"
        ? "Plant a different rectangle with " + b.targetTotal + " flowers!"
        : b.requireRotate
          ? "Plant " + b.r + " rows of " + b.c + ", then tap Rotate!"
          : "Plant " + b.r + " rows of " + b.c + " flowers!",
      interactionType: "custom",
      targetRows: b.r,
      targetCols: b.c,
      item: b.item,
      mode: b.mode,
      targetTotal: b.targetTotal || (b.r * b.c),
      forbidR: b.forbidR,
      forbidC: b.forbidC,
      requireRotate: Boolean(b.requireRotate),
      answer: String(b.targetTotal || (b.r * b.c)),
      storyOpener: i === 0 ? {
        artIcon: "flower",
        title: "Plant the Royal Garden!",
        line: "Slide your finger over the soil to plant neat rows and columns — and rotate to discover math magic!",
        spoken: "Slide your finger over the soil to plant neat rows and columns!",
        cta: "Plant Flowers! 🌸"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Turn-Around Secret!",
        text: "Rotating a garden never changes the total! 3 × 5 and 5 × 3 both hold 15 flowers!",
        spoken: "Rotating a garden never changes the total! Three times five equals five times three!"
      } : null,
      hints: [
        "Slide across the soil from the top-left corner.",
        "Watch the live counter at the top: rows × columns.",
        b.mode === "different" ? "Try " + b.r + " rows of " + b.c + " = " + b.targetTotal + "!" : "Aim for " + b.r + " rows and " + b.c + " columns!"
      ],
      mount: (stage, q, api) => W4.mountFlowerArrayGarden(stage, q, api)
    };
  }

  // ---- LEVEL 4: PARTY FAIR SHARE (Division as Fair Sharing + Remainders!) ----
  function genL4(diff, idx) {
    const i = idx || 0;
    const allPets = [
      { name: "Starlight", icon: "unicorn" },
      { name: "Clover", icon: "bunny" },
      { name: "Sunny", icon: "fox" },
      { name: "Spark", icon: "dragon" }
    ];
    const bank = [
      { total: 12, count: 3, item: "cupcake", name: "cupcakes" },
      { total: 16, count: 4, item: "cookie", name: "cookies" },
      { total: 14, count: 3, item: "cupcake", name: "cupcakes" }, // 4 each + 2 left!
      { total: 17, count: 4, item: "cookie", name: "cookies", startShares: [6, 4, 4, 3] }, // Fix unfair + 1 left!
      { total: 19, count: 4, item: "strawberry", name: "strawberries" }, // 4 each + 3 left!
      { total: 22, count: 4, item: "cupcake", name: "cupcakes" } // 5 each + 2 left!
    ];
    const b = bank[i % bank.length];
    const each = Math.floor(b.total / b.count);
    const rem = b.total % b.count;
    return {
      sig: "w4-l4-" + b.total + "-" + b.count + "-" + i,
      badge: "Party Fair Share 🧁",
      prompt: b.startShares
        ? "Fix Sunny's unfair share! Put extras in Leftovers!"
        : "Share " + b.total + " " + b.name + " fairly among " + b.count + " pets!",
      spoken: b.startShares
        ? "Fix Sunny's unfair share and put any extras in the leftover basket!"
        : "Share " + b.total + " " + b.name + " fairly among " + b.count + " pets!",
      interactionType: "custom",
      total: b.total,
      pets: allPets.slice(0, b.count),
      item: b.item,
      startShares: b.startShares || null,
      answer: String(each),
      storyOpener: i === 0 ? {
        artIcon: "cupcake",
        title: "Unicorn Birthday Party!",
        line: "Deal cupcakes one by one to every pet! If some cannot be shared equally, place them in the Leftover Basket!",
        spoken: "Deal cupcakes one by one to every pet! Place any extras in the leftover basket!",
        cta: "Share Treats! 🧁"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Fair-Share Check!",
        text: b.count + " pets × " + each + " each" + (rem > 0 ? " + " + rem + " left over" : "") + " = " + b.total + "!",
        spoken: b.count + " pets times " + each + " each" + (rem > 0 ? " plus " + rem + " left over" : "") + " equals " + b.total + "!"
      } : null,
      hints: [
        "Give 1 treat to each pet in turns.",
        "Stop dealing when fewer than " + b.count + " treats remain, and put them in Leftovers!",
        "Each pet gets " + each + (rem > 0 ? " with " + rem + " left over." : ".")
      ],
      mount: (stage, q, api) => W4.mountPartyFairShare(stage, q, api)
    };
  }

  // ---- LEVEL 5: DOMINO CHAIN (Mathwelt Equivalence Chain) ----
  function genL5(diff, idx) {
    const i = idx || 0;
    const items = ["star", "flower", "strawberry", "crystal"];
    const it = items[i % items.length];
    const chains = [
      [
        { left: { type: "text", label: "Start ★", val: 0 }, right: { type: "groups", g: 3, per: 4, item: it, val: 12 } },
        { left: { type: "text", label: "4 + 4 + 4", val: 12 }, right: { type: "groups", g: 2, per: 5, item: it, val: 10 } },
        { left: { type: "text", label: "10", val: 10 }, right: { type: "groups", g: 3, per: 5, item: it, val: 15 } },
        { left: { type: "text", label: "5 + 5 + 5", val: 15 }, right: { type: "text", label: "Done! ✨", val: 99 } }
      ],
      [
        { left: { type: "text", label: "Start ★", val: 0 }, right: { type: "groups", g: 4, per: 3, item: it, val: 12 } },
        { left: { type: "text", label: "12", val: 12 }, right: { type: "groups", g: 3, per: 6, item: it, val: 18 } },
        { left: { type: "text", label: "6 + 6 + 6", val: 18 }, right: { type: "groups", g: 4, per: 5, item: it, val: 20 } },
        { left: { type: "text", label: "20", val: 20 }, right: { type: "text", label: "Done! ✨", val: 99 } }
      ],
      [
        { left: { type: "text", label: "Start ★", val: 0 }, right: { type: "groups", g: 2, per: 7, item: it, val: 14 } },
        { left: { type: "text", label: "7 + 7", val: 14 }, right: { type: "groups", g: 3, per: 7, item: it, val: 21 } },
        { left: { type: "text", label: "21", val: 21 }, right: { type: "groups", g: 4, per: 4, item: it, val: 16 } },
        { left: { type: "text", label: "16", val: 16 }, right: { type: "text", label: "3 × 8 = ?", val: 24 } }
      ],
      [
        { left: { type: "text", label: "Start ★", val: 0 }, right: { type: "groups", g: 5, per: 4, item: it, val: 20 } },
        { left: { type: "text", label: "20", val: 20 }, right: { type: "groups", g: 4, per: 6, item: it, val: 24 } },
        { left: { type: "text", label: "6+6+6+6", val: 24 }, right: { type: "groups", g: 3, per: 8, item: it, val: 24 } },
        { left: { type: "text", label: "24", val: 24 }, right: { type: "text", label: "Done! ✨", val: 99 } }
      ],
      [
        { left: { type: "text", label: "Start ★", val: 0 }, right: { type: "groups", g: 2, per: 9, item: it, val: 18 } },
        { left: { type: "text", label: "9 + 9", val: 18 }, right: { type: "groups", g: 5, per: 5, item: it, val: 25 } },
        { left: { type: "text", label: "25", val: 25 }, right: { type: "groups", g: 3, per: 9, item: it, val: 27 } },
        { left: { type: "text", label: "9 + 9 + 9", val: 27 }, right: { type: "text", label: "Done! ✨", val: 99 } }
      ],
      [
        { left: { type: "text", label: "Start ★", val: 0 }, right: { type: "groups", g: 4, per: 7, item: it, val: 28 } },
        { left: { type: "text", label: "28", val: 28 }, right: { type: "groups", g: 3, per: 10, item: it, val: 30 } },
        { left: { type: "text", label: "10+10+10", val: 30 }, right: { type: "groups", g: 4, per: 8, item: it, val: 32 } },
        { left: { type: "text", label: "32", val: 32 }, right: { type: "text", label: "5 × 7 = ?", val: 35 } }
      ]
    ];
    const ch = chains[i % chains.length];
    const missingFinalVal = i === 2 ? 24 : i === 5 ? 35 : undefined;
    return {
      sig: "w4-l5-chain-" + i,
      badge: "Domino Chain 🁣",
      prompt: "Connect all 3 dominoes so matching values touch!",
      spoken: "Connect all three dominoes so matching values touch!",
      interactionType: "custom",
      chain: ch,
      missingFinalVal,
      answer: String(missingFinalVal || ch[2].right.val),
      storyOpener: i === 0 ? {
        artIcon: "star",
        title: "Build the Magic Domino Bridge!",
        line: "Match each picture of equal groups to its sum or total to snap the bridge together!",
        spoken: "Match each picture of equal groups to its sum or total to snap the bridge together!",
        cta: "Build Chain! ✨"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Same Value, Many Faces!",
        text: "A picture of 3 groups of 4, 4 + 4 + 4, and 12 all tell the exact same math story!",
        spoken: "A picture, an addition sum, and a total can all show the exact same value!"
      } : null,
      hints: [
        "Count the groups on the glowing yellow end of the chain.",
        "Tap or drag the domino whose left side equals that value.",
        "Connect all 3 dominoes in order!"
      ],
      mount: (stage, q, api) => W4.mountDominoChain(stage, q, api)
    };
  }

  // ---- LEVEL 6: GROUP BAR MODELS (Singapore Equal-Group Bars) ----
  function genL6(diff, idx) {
    const i = idx || 0;
    const bank = [
      { groups: 3, perGroup: 15, item: "flower", itemName: "flowers", find: "total" },
      { groups: 4, perGroup: 12, item: "strawberry", itemName: "strawberries", find: "total" },
      { groups: 4, perGroup: 25, item: "crystal", itemName: "crystals", find: "total", askEstimate: true, estimatePivot: 90 },
      { groups: 3, perGroup: 20, item: "star", itemName: "stars", find: "part" },
      { groups: 4, perGroup: 15, item: "cupcake", itemName: "cupcakes", find: "part" },
      { groups: 3, perGroup: 25, item: "apple", itemName: "apples", find: "part" }
    ];
    const b = bank[i % bank.length];
    const total = b.groups * b.perGroup;
    return {
      sig: "w4-l6-" + b.groups + "x" + b.perGroup + "-" + b.find,
      badge: "Group Bar Models 📊",
      prompt: b.find === "total"
        ? "Build " + b.groups + " equal bar parts of " + b.perGroup + " and find the total!"
        : total + " " + b.itemName + " fill " + b.groups + " equal boxes! Find how many in 1 box!",
      spoken: b.find === "total"
        ? "Build " + b.groups + " equal bar parts of " + b.perGroup + " and find the total!"
        : total + " " + b.itemName + " fill " + b.groups + " equal boxes! Find how many are in one box!",
      interactionType: "custom",
      groups: b.groups,
      perGroup: b.perGroup,
      item: b.item,
      itemName: b.itemName,
      find: b.find,
      askEstimate: Boolean(b.askEstimate),
      estimatePivot: b.estimatePivot,
      answer: String(b.find === "total" ? total : b.perGroup),
      storyOpener: i === 0 ? {
        artIcon: "box",
        title: "Singapore Bar Builder!",
        line: "Build equal bar pieces first — the picture shows the answer right away!",
        spoken: "Build equal bar pieces first! The bar shows the answer right away!",
        cta: "Build Bars! 📊"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Split-Tens Trick!",
        text: "For 3 × 25, think 3 × 20 = 60, plus 3 × 5 = 15, total 75!",
        spoken: "Split into tens and ones! Three twenties is sixty, plus three fives is fifteen, making seventy-five!"
      } : null,
      hints: [
        "Tap + Add Equal Part until the bar has " + b.groups + " equal pieces.",
        b.find === "total" ? "Add " + b.perGroup + " together " + b.groups + " times." : "Split " + total + " into " + b.groups + " equal parts.",
        "The answer is " + (b.find === "total" ? total : b.perGroup) + "."
      ],
      mount: (stage, q, api) => W4.mountGroupBarModel(stage, q, api)
    };
  }

  // ---- LEVEL 7: HOW CLOSE TO 100 (Open Factor Discovery on 10x10 Grid) ----
  function genL7(diff, idx) {
    const i = idx || 0;
    const bank = [
      { targetArea: 12, needCount: 2 },
      { targetArea: 16, needCount: 2 },
      { targetArea: 18, needCount: 2 },
      { targetArea: 20, needCount: 2 },
      { targetArea: 24, needCount: 3 },
      { targetArea: 30, needCount: 3 }
    ];
    const b = bank[i % bank.length];
    return {
      sig: "w4-l7-area-" + b.targetArea,
      badge: "Factor Grid 100 🌼",
      prompt: "Find " + b.needCount + " DIFFERENT flower rectangles with area " + b.targetArea + "!",
      spoken: "Find " + b.needCount + " different flower rectangles with area " + b.targetArea + "!",
      interactionType: "custom",
      targetArea: b.targetArea,
      needCount: b.needCount,
      answer: String(b.targetArea),
      storyOpener: i === 0 ? {
        artIcon: "flower",
        title: "Secret Factor Garden!",
        line: "How many different rectangles can hold the exact same number of flowers? Discover them on the 100-grid!",
        spoken: "How many different rectangles can hold the exact same number of flowers? Discover them on the hundred grid!",
        cta: "Explore Grid! 🌼"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Factor Pairs!",
        text: "If you find 3 × 4 = 12, flip it to get 4 × 3 = 12 — and try 2 × 6 too!",
        spoken: "If you find three by four, flip it to get four by three, and try two by six too!"
      } : null,
      hints: [
        "Drag from the top-left square on the 10×10 grid.",
        "Try 2 rows, 3 rows, or 4 rows to see which reaches " + b.targetArea + "!",
        "Tap Lock Rectangle each time you hit " + b.targetArea + "!"
      ],
      mount: (stage, q, api) => W4.mountFactorGrid100(stage, q, api)
    };
  }

  // ---- LEVEL 8 BOSS: STARLIGHT PICNIC (Constraint Sharing + Dynamic Guest Arrival) ----
  function genL8(diff, idx) {
    const i = idx || 0;
    const bank = [
      { mode: "remainder_constraint", total: 14, guests: 4, targetRem: 2, item: "strawberry", ruleBanner: "Share 14 equally among 4 pets — leave 2 for Starlight!" },
      { mode: "guest_joins", total: 12, initialGuests: 3, finalGuests: 4, item: "cupcake", ruleBanner: "Share 12 among 3 pets — watch out when a 4th arrives!" },
      { mode: "remainder_constraint", total: 19, guests: 4, targetRem: 3, item: "cookie", ruleBanner: "Share 19 equally among 4 pets — leave 3 for Starlight!" },
      { mode: "guest_joins", total: 20, initialGuests: 4, finalGuests: 5, item: "apple", ruleBanner: "Share 20 among 4 pets — then re-share for 5!" },
      { mode: "remainder_constraint", total: 17, guests: 3, targetRem: 2, item: "strawberry", ruleBanner: "Share 17 equally among 3 pets — leave 2 for Starlight!" },
      { mode: "guest_joins", total: 24, initialGuests: 3, finalGuests: 4, item: "cupcake", ruleBanner: "Grand Finale: Share 24 among 3, then 4 pets!" }
    ];
    const b = bank[i % bank.length];
    return {
      sig: "w4-l8-boss-" + i + "-" + b.total,
      badge: "Boss: Starlight Picnic 🦄",
      prompt: b.ruleBanner,
      spoken: b.ruleBanner,
      interactionType: "custom",
      mode: b.mode,
      total: b.total,
      guests: b.guests || b.initialGuests,
      initialGuests: b.initialGuests,
      finalGuests: b.finalGuests,
      targetRem: b.targetRem,
      item: b.item,
      ruleBanner: b.ruleBanner,
      answer: String(b.total),
      storyOpener: i === 0 ? {
        artIcon: "unicorn",
        title: "Starlight's Grand Picnic!",
        line: "Starlight Unicorn has special picnic rules — some treats stay in her basket, and surprise guests arrive!",
        spoken: "Starlight Unicorn has special picnic rules! Ready for the Grand Picnic Boss?",
        cta: "Start Boss Picnic! 🦄"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Boss Strategy!",
        text: "When more guests arrive, each guest's share gets smaller — take 1 from each plate to feed the new friend!",
        spoken: "When more guests arrive, take one from each plate to feed the new friend!"
      } : null,
      hints: [
        "Tap + on each pet's plate so every pet has the exact same amount.",
        b.mode === "remainder_constraint" ? "Put exactly " + b.targetRem + " treats in Starlight's Basket!" : "When the new guest joins, tap − on full plates and + on the new guest!",
        "Make sure 0 treats remain on the tray before tapping Check!"
      ],
      mount: (stage, q, api) => W4.mountStarlightPicnicBoss(stage, q, api)
    };
  }

  function genLevel(level, diff, puzzleIndex) {
    const idx = typeof puzzleIndex === "number" ? puzzleIndex : 0;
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

  const notebook = { 1: "closed", 2: "closed", 3: "closed", 4: "closed", 5: "closed", 6: "open", 7: "closed", 8: "closed" };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.groups = { id: "groups", genLevel, notebook };
})(window);
