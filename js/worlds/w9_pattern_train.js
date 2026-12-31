/* World 9: Pattern Train — 20X Redesign (8 Distinct Interactive Levels + Boss, Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W9 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w9) || {};

  // ---- LEVEL 1: MAGIC BEAD NECKLACE ----
  function genL1(diff, idx) {
    const isCreate = idx === 2 || idx === 5;
    const allBeads = ["star", "crystal", "flower", "berry", "butterfly", "gold"];
    const picked = H.shuffle(allBeads).slice(0, 4);

    if (isCreate) {
      const unitLen = idx === 2 ? 3 : 4;
      return {
        sig: "w9-l1-create-" + unitLen + "-" + picked.join(""),
        badge: "Magic Bead Necklace 📿",
        prompt: "Create your own " + unitLen + "-bead pattern for Pip!",
        spoken: "Create your own " + unitLen + " bead pattern, then watch Pip continue it!",
        interactionType: "custom",
        mode: "create",
        unitLen,
        palette: picked,
        answer: "create",
        strategyCompare: idx === 5 ? {
          artIcon: "owl",
          title: "Pip's Pattern Trick!",
          text: "Every repeating pattern has a core unit — once you spot the unit, you can repeat it forever!",
          spoken: "Every repeating pattern has a core unit. Spot the unit and repeat it!"
        } : null,
        hints: [
          "Drag or tap beads into the numbered spots.",
          "Use at least 2 different beads!",
          "Tap Watch Pip Continue to see your pattern repeat!"
        ],
        mount: (stage, q, api) => W9.mountBeadNecklace20X(stage, q, api)
      };
    }

    const templates = [
      { unit: [picked[0], picked[1], picked[2]], name: "ABC" },
      { unit: [picked[0], picked[0], picked[1]], name: "AAB" },
      { unit: [picked[0], picked[1], picked[1]], name: "ABB" },
      { unit: [picked[0], picked[1], picked[2], picked[1]], name: "ABCB" }
    ];
    const tpl = templates[(idx + H.randInt(0, 3)) % templates.length];
    const seq = [];
    while (seq.length < 9) seq.push(...tpl.unit);
    seq.length = 9;
    const missingIndices = [6, 8];

    return {
      sig: "w9-l1-comp-" + tpl.name + "-" + seq.join("-"),
      badge: "Magic Bead Necklace 📿",
      prompt: "String the missing beads onto the necklace!",
      spoken: "String the missing beads onto the magic necklace!",
      interactionType: "custom",
      mode: "complete",
      sequence: seq,
      missingIndices,
      palette: picked,
      answer: missingIndices.map((i) => seq[i]).join(","),
      storyOpener: idx === 0 ? {
        artIcon: "star",
        title: "Starlight's Broken Necklace!",
        line: "Two magical beads fell off Starlight's necklace! Look closely at the repeating unit and string them back on.",
        spoken: "Two magical beads fell off Starlight's necklace! Find the repeating unit and string them back on!",
        cta: "String the Beads! ✨"
      } : null,
      strategyCompare: idx === 0 ? {
        artIcon: "owl",
        title: "How Pip checked the necklace!",
        text: "Pip grouped the beads into chunks of " + tpl.unit.length + " (" + tpl.name + ") to see what belongs in each spot!",
        spoken: "Pip grouped the beads into chunks of " + tpl.unit.length + " to spot what comes next!"
      } : null,
      hints: [
        "Say the bead shapes out loud from left to right!",
        "The repeating unit has " + tpl.unit.length + " beads.",
        "Look at bead #" + (missingIndices[0] - tpl.unit.length + 1) + " to match the first missing spot!"
      ],
      mount: (stage, q, api) => W9.mountBeadNecklace20X(stage, q, api)
    };
  }

  // ---- LEVEL 2: NUMBER TRAIN CARS (+7, -6, +15, +25) ----
  function genL2(diff, idx) {
    const rules = [7, -6, 15, 25, 7, -6];
    const step = rules[idx % rules.length];
    const start = step > 0 ? H.randInt(112, 340) : H.randInt(160, 420);
    const seq = [0, 1, 2, 3, 4].map((k) => start + k * step);
    const missIdx = idx % 2 === 0 ? 3 : 4;
    const hideRule = idx === 2 || idx === 5;
    const stepLabel = step > 0 ? "+" + step : "−" + Math.abs(step);

    return {
      sig: "w9-l2-" + start + "-" + step + "-" + missIdx,
      badge: "Number Train Cars 🚂",
      prompt: hideRule ? "Couple the car, find the jump rule, and fill it!" : "Couple the car and find the " + stepLabel + " number!",
      spoken: hideRule ? "Couple the train car, discover the jump rule, and type the missing number!" : "Couple the train car and type the missing number!",
      interactionType: "custom",
      seq,
      missIdx,
      step,
      hideRule,
      answer: String(seq[missIdx]),
      storyOpener: idx === 0 ? {
        artIcon: "train-car",
        title: "The Missing Express Car!",
        line: "Every car on Pattern Train jumps by the exact same magic number! Couple the loose car and find its number.",
        spoken: "Every car on Pattern Train jumps by the same magic number! Couple the loose car and find its number.",
        cta: "All Aboard! 🚂"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Mental Jump Trick!",
        text: step === 7 ? "To add 7 fast, add 10 then subtract 3! (" + seq[missIdx - 1] + " + 10 − 3 = " + seq[missIdx] + ")"
          : step === -6 ? "To subtract 6, subtract 10 then add 4!"
          : "Add the tens first, then the ones!",
        spoken: step === 7 ? "To add seven fast, Pip adds ten and subtracts three!" : "Pip adds the tens first, then the ones!"
      } : null,
      hints: [
        "First couple the golden car onto the dashed track.",
        "Check the jump from " + seq[0] + " to " + seq[1] + ": it is " + stepLabel + ".",
        seq[missIdx - 1] + " " + stepLabel + " = " + seq[missIdx] + "!"
      ],
      mount: (stage, q, api) => W9.mountNumberTrain20X(stage, q, api)
    };
  }

  // ---- LEVEL 3: SECRET RULE DOORS ----
  function genL3(diff, idx) {
    const bank = [
      {
        id: "even",
        allowedExamples: [24, 68, 142],
        blockedExamples: [17, 53, 219],
        testTickets: [{ val: 86, allow: true }, { val: 135, allow: false }, { val: 310, allow: true }],
        ruleTiles: [
          { id: "even", label: "Even numbers (ends in 0,2,4,6,8)", correct: true },
          { id: "gt50", label: "Numbers greater than 50", correct: false },
          { id: "end5", label: "Ends in 0 or 5", correct: false }
        ]
      },
      {
        id: "end05",
        allowedExamples: [35, 80, 245],
        blockedExamples: [42, 91, 138],
        testTickets: [{ val: 120, allow: true }, { val: 74, allow: false }, { val: 365, allow: true }],
        ruleTiles: [
          { id: "end05", label: "Ends in 0 or 5", correct: true },
          { id: "odd", label: "Odd numbers only", correct: false },
          { id: "lt100", label: "Less than 100", correct: false }
        ]
      },
      {
        id: "gt100",
        allowedExamples: [105, 248, 512],
        blockedExamples: [34, 89, 97],
        testTickets: [{ val: 180, allow: true }, { val: 65, allow: false }, { val: 304, allow: true }],
        ruleTiles: [
          { id: "gt100", label: "3-digit numbers (100 or more)", correct: true },
          { id: "even", label: "Even numbers only", correct: false },
          { id: "has5", label: "Contains the digit 5", correct: false }
        ]
      },
      {
        id: "odd",
        allowedExamples: [31, 79, 205],
        blockedExamples: [28, 64, 410],
        testTickets: [{ val: 93, allow: true }, { val: 146, allow: false }, { val: 217, allow: true }],
        ruleTiles: [
          { id: "odd", label: "Odd numbers (ends in 1,3,5,7,9)", correct: true },
          { id: "gt50", label: "Greater than 50", correct: false },
          { id: "end05", label: "Ends in 0 or 5", correct: false }
        ]
      },
      {
        id: "has7",
        allowedExamples: [17, 72, 274],
        blockedExamples: [25, 84, 319],
        testTickets: [{ val: 70, allow: true }, { val: 145, allow: false }, { val: 307, allow: true }],
        ruleTiles: [
          { id: "has7", label: "Has the digit 7 inside", correct: true },
          { id: "odd", label: "Odd numbers only", correct: false },
          { id: "lt100", label: "Less than 100", correct: false }
        ]
      },
      {
        id: "mult10",
        allowedExamples: [40, 120, 390],
        blockedExamples: [45, 102, 275],
        testTickets: [{ val: 260, allow: true }, { val: 85, allow: false }, { val: 500, allow: true }],
        ruleTiles: [
          { id: "mult10", label: "Ends in 0 (tens only)", correct: true },
          { id: "gt100", label: "Greater than 100", correct: false },
          { id: "even", label: "Any even number", correct: false }
        ]
      }
    ];
    const item = bank[idx % bank.length];
    return {
      sig: "w9-l3-" + item.id + "-" + idx,
      badge: "Secret Rule Doors 🚪",
      prompt: "Sort the tickets and unlock the station's secret rule!",
      spoken: "Sort the mystery tickets into the right gate, then unlock the secret rule!",
      interactionType: "custom",
      allowedExamples: item.allowedExamples,
      blockedExamples: item.blockedExamples,
      testTickets: item.testTickets,
      ruleTiles: H.shuffle(item.ruleTiles),
      answer: item.id,
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "What's the Secret Rule?",
        line: "Only special numbers can pass through the Green Gate! Test the tickets and figure out what they all share.",
        spoken: "Only special numbers can pass through the Green Gate! Test the tickets and discover the secret rule!",
        cta: "Test the Gates! 🚪"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Detective Tip!",
        text: "Always check BOTH gates — the Closed Gate tells you what the rule is NOT!",
        spoken: "Always check both gates! The closed gate tells you what the rule is not!"
      } : null,
      hints: [
        "Look at what ALL numbers in the Green Gate have in common.",
        "Check the last digit or how many digits each number has!",
        "Try dragging a ticket to see if the gate accepts it."
      ],
      mount: (stage, q, api) => W9.mountSecretRuleDoors(stage, q, api)
    };
  }

  // ---- LEVEL 4: GROWING STAIRCASE ----
  function genL4(diff, idx) {
    const patterns = [
      { steps: [2, 4, 6], target4: 8, target5: 10, desc: "+2 each step" },
      { steps: [3, 6, 9], target4: 12, target5: 15, desc: "+3 each step" },
      { steps: [1, 3, 6], target4: 10, target5: 15, desc: "+2, +3, +4, +5 (triangle staircase!)" },
      { steps: [2, 6, 10], target4: 14, target5: 18, desc: "+4 each step" },
      { steps: [5, 10, 15], target4: 20, target5: 25, desc: "+5 each step" },
      { steps: [2, 5, 8], target4: 11, target5: 14, desc: "+3 each step" }
    ];
    const p = patterns[idx % patterns.length];
    const askStep5 = idx === 2 || idx === 5;

    return {
      sig: "w9-l4-" + p.steps.join("-") + "-" + askStep5,
      badge: "Growing Staircase 🪜",
      prompt: askStep5 ? "Build Step 4 with blocks, then predict Step 5!" : "Build Step 4 of the growing staircase!",
      spoken: askStep5 ? "Build Step 4 with blocks, then predict Step 5!" : "Stack blocks to build Step 4 of the growing staircase!",
      interactionType: "custom",
      steps: p.steps,
      target4: p.target4,
      target5: p.target5,
      askStep5,
      answer: String(askStep5 ? p.target5 : p.target4),
      storyOpener: idx === 0 ? {
        artIcon: "crystal",
        title: "Build the Crystal Stairs!",
        line: "Each step in the station staircase grows bigger! Stack blocks to build Step 4 and watch the table update.",
        spoken: "Each step in the station staircase grows bigger! Stack blocks to build Step 4!",
        cta: "Stack Blocks! 🪜"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "How Pip saw the staircase!",
        text: "Look at the table row: " + p.steps.join(" → ") + " → " + p.target4 + " (" + p.desc + ")!",
        spoken: "Pip looked at how many new blocks were added each step!"
      } : null,
      hints: [
        "Count how many blocks are in Step 1, Step 2, and Step 3.",
        "The staircase grows by " + p.desc + "!",
        "Stack " + p.target4 + " blocks for Step 4."
      ],
      mount: (stage, q, api) => W9.mountGrowingStaircase(stage, q, api)
    };
  }

  // ---- LEVEL 5: FIX MOCHI'S PATTERN ----
  function genL5(diff, idx) {
    const allBeads = ["star", "crystal", "flower", "berry", "butterfly", "gold"];
    const p = H.shuffle(allBeads).slice(0, 4);
    const units = [
      [p[0], p[1], p[2]],
      [p[0], p[0], p[1]],
      [p[0], p[1], p[1]],
      [p[0], p[1], p[2], p[0]]
    ];
    const unit = units[idx % units.length];
    const correctSeq = [];
    while (correctSeq.length < 9) correctSeq.push(...unit);
    correctSeq.length = 9;

    const twoBugs = idx === 2 || idx === 5;
    const bugIndices = twoBugs ? [4, 7] : [H.randInt(3, 7)];
    const brokenSeq = correctSeq.slice();
    bugIndices.forEach((bi) => {
      const wrong = p.find((x) => x !== correctSeq[bi]) || p[0];
      brokenSeq[bi] = wrong;
    });

    return {
      sig: "w9-l5-" + brokenSeq.join("-") + "-" + bugIndices.join(","),
      badge: "Fix Mochi's Pattern 🐱",
      prompt: twoBugs ? "Mochi made 2 mistakes! Tap and fix both!" : "Mochi made a mistake! Tap the wrong bead and fix it!",
      spoken: twoBugs ? "Mochi made two mistakes! Tap the wrong beads and fix them!" : "Mochi made a mistake in the necklace! Tap the wrong bead and fix it!",
      interactionType: "custom",
      correctSeq,
      brokenSeq,
      bugIndices,
      palette: p,
      answer: bugIndices.map((i) => correctSeq[i]).join(","),
      storyOpener: idx === 0 ? {
        artIcon: "star",
        title: "Help Mochi Fix the Necklace!",
        line: "Mochi tried to make a repeating necklace, but one bead is in the wrong spot! Can you spot it and fix it?",
        spoken: "Mochi made a necklace, but one bead is in the wrong spot! Spot it and fix it!",
        cta: "Help Mochi! 🐱"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Verification Check!",
        text: "Always check the first 3 beads to learn the pattern, then check every bead after that!",
        spoken: "Pip checks the first few beads to learn the pattern, then checks every bead after!"
      } : null,
      hints: [
        "Read the first " + unit.length + " beads to find Mochi's pattern unit.",
        "Check bead #" + (bugIndices[0] + 1) + " — does it match?",
        "Tap bead #" + (bugIndices[0] + 1) + " and replace it!"
      ],
      mount: (stage, q, api) => W9.mountFixMochiPattern(stage, q, api)
    };
  }

  // ---- LEVEL 6: MISSING MAGIC SIGN ----
  function genL6(diff, idx) {
    const isAdd = idx % 2 === 0;
    let a, b, rightVal, rightLabel;
    if (idx === 2 || idx === 5) {
      // Equivalence both sides! e.g. 60 [?] 15 = 50 + 25
      a = H.randInt(40, 140);
      b = H.randInt(15, 35);
      rightVal = isAdd ? a + b : a - b;
      const rPart = H.randInt(10, 30);
      rightLabel = (rightVal - rPart) + " + " + rPart;
    } else {
      a = H.randInt(45, 280);
      b = H.randInt(18, Math.min(85, a - 12));
      rightVal = isAdd ? a + b : a - b;
      rightLabel = String(rightVal);
    }
    const correctSign = isAdd ? "+" : "−";

    return {
      sig: "w9-l6-" + a + "-" + b + "-" + correctSign + "-" + rightLabel,
      badge: "Missing Magic Sign ⚖️",
      prompt: "Place + or − to balance the equation!",
      spoken: "Place plus or minus to balance the magic scale!",
      interactionType: "custom",
      a,
      b,
      rightVal,
      rightLabel,
      correctSign,
      answer: correctSign,
      storyOpener: idx === 0 ? {
        artIcon: "crystal-gold",
        title: "Balance the Engine Scale!",
        line: "The train's balance scale lost its magic sign! Put plus or minus in the box so both sides are equal.",
        spoken: "The train's balance scale lost its magic sign! Put plus or minus so both sides are equal!",
        cta: "Balance It! ⚖️"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Size Shortcut!",
        text: "If the right side (" + rightVal + ") is BIGGER than " + a + ", you must ADD (+). If it is SMALLER, you must SUBTRACT (−)!",
        spoken: "If the answer is bigger than the first number, add! If it is smaller, subtract!"
      } : null,
      hints: [
        "Compare " + a + " with the right side (" + rightVal + ").",
        rightVal > a ? "The right side is bigger, so the numbers grew!" : "The right side is smaller, so we took away!",
        "Try placing " + correctSign + " and watch the scale balance!"
      ],
      mount: (stage, q, api) => W9.mountMagicSignBalance(stage, q, api)
    };
  }

  // ---- LEVEL 7: PATTERN TABLE ----
  function genL7(diff, idx) {
    const scenarios = [
      { iconName: "flower", inLabel: "Flowers", outLabel: "Petals", step: 5, visualTitle: "Each flower has 5 petals", perUnitLabel: "5 petals" },
      { iconName: "butterfly", inLabel: "Butterflies", outLabel: "Spots", step: 4, visualTitle: "Each butterfly has 4 spots", perUnitLabel: "4 spots" },
      { iconName: "train-car", inLabel: "Train Cars", outLabel: "Wheels", step: 6, visualTitle: "Each car has 6 wheels", perUnitLabel: "6 wheels" },
      { iconName: "strawberry", inLabel: "Baskets", outLabel: "Berries", step: 10, visualTitle: "Each basket has 10 berries", perUnitLabel: "10 berries" },
      { iconName: "star", inLabel: "Wands", outLabel: "Sparks", step: 7, visualTitle: "Each wand has 7 sparks", perUnitLabel: "7 sparks" },
      { iconName: "crystal", inLabel: "Chests", outLabel: "Crystals", step: 8, visualTitle: "Each chest has 8 crystals", perUnitLabel: "8 crystals" }
    ];
    const sc = scenarios[idx % scenarios.length];
    const jumpAhead = idx === 2 || idx === 5;
    const inVals = jumpAhead ? [1, 2, 3, 5, 10] : [1, 2, 3, 4, 5];
    const rows = inVals.map((v, i) => ({
      inVal: v,
      outVal: v * sc.step,
      missing: i === 3 || i === 4
    }));

    return {
      sig: "w9-l7-" + sc.outLabel + "-" + sc.step + "-" + inVals.join(","),
      badge: "Pattern Table 📊",
      prompt: "Find the rule and fill both missing boxes!",
      spoken: "Discover the pattern in the table and fill both missing boxes!",
      interactionType: "custom",
      iconName: sc.iconName,
      inLabel: sc.inLabel,
      outLabel: sc.outLabel,
      visualTitle: sc.visualTitle,
      perUnitLabel: sc.perUnitLabel,
      rows,
      answer: rows.filter((r) => r.missing).map((r) => r.outVal).join(","),
      storyOpener: idx === 0 ? {
        artIcon: "flower",
        title: "Fill the Station Table!",
        line: "Every flower has the same number of petals! Tap to see more flowers, then complete the station table.",
        spoken: "Every flower has the same number of petals! Complete the station table!",
        cta: "Fill the Table! 📊"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Double Trick!",
        text: "To find 10 groups, double 5 groups — or add a zero! Tables let you jump ahead fast!",
        spoken: "To find ten groups, double five groups! Tables help you jump ahead fast!"
      } : null,
      hints: [
        "Each " + sc.inLabel.slice(0, -1).toLowerCase() + " adds " + sc.step + " " + sc.outLabel.toLowerCase() + ".",
        "Count by " + sc.step + "s across the bottom row!",
        "Tap + Show to see the groups visually."
      ],
      mount: (stage, q, api) => W9.mountPatternTable(stage, q, api)
    };
  }

  // ---- LEVEL 8: BOSS — CAPTAIN CHOO-CHOO'S EXPRESS ----
  function genL8(diff, idx) {
    const modeIdx = idx % 3;
    let base;
    let bossMode;
    if (modeIdx === 0) {
      bossMode = "train";
      base = genL2(diff + 1, idx === 0 ? 0 : 3);
      base.hideRule = true; base.prompt = "Couple the car, discover the rule, and fill it!"; base.spoken = "Couple the train car, discover the jump rule, and type the missing number!";
    } else if (modeIdx === 1) {
      bossMode = "mochi";
      base = genL5(diff + 1, idx === 1 ? 2 : 5);
    } else {
      bossMode = "sign";
      base = genL6(diff + 1, idx === 2 ? 2 : 5);
    }

    return Object.assign({}, base, {
      sig: "w9-l8-boss-" + idx + "-" + base.sig,
      badge: "🚂 BOSS: Choo-Choo Express",
      bossMode,
      puzzleIndex: idx,
      storyOpener: idx === 0 ? {
        artIcon: "train-car",
        title: "Captain Choo-Choo's Grand Express!",
        line: "Six magic cars need your pattern powers: couple number cars, fix Mochi's banners, and balance the engine!",
        spoken: "Welcome to Captain Choo-Choo's Express! Power up all six cars with your pattern skills!",
        cta: "Start the Express! 🚂"
      } : null,
      strategyCompare: idx === 5 ? {
        artIcon: "owl",
        title: "Master Pattern Conductor!",
        text: "You used repeating units, jump rules, error-spotting, and equation balance to reach Starlight Station!",
        spoken: "Amazing work, conductor! You mastered every kind of pattern!"
      } : null,
      mount: (stage, q, api) => W9.mountChooChooBoss(stage, q, api)
    });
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

  const notebook = { 1: "closed", 2: "open", 3: "closed", 4: "open", 5: "closed", 6: "open", 7: "open", 8: "open" };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.pattern_train = { id: "pattern_train", genLevel, notebook };
})(window);
