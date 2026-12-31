/* World 3: Fairy Logic Grove — 20X Relations, Balances, Walls, Frog Line & Rules (Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W3 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w3) || {};

  // ---- LEVEL 1: FAIRY BALANCE SCALE (3-digit equality, subtraction equality, fix Sunny's heavy pan!) ----
  function genL1(diff, idx) {
    if (idx === 2) {
      // Subtraction equality: 450 - 120 = 200 + ?
      const a = H.pick([450, 560, 640]), b = H.pick([120, 140, 130]);
      const leftVal = a - b;
      const rightBase = 200;
      const ans = leftVal - rightBase;
      return {
        sig: "w3-l1-sub-" + a + "-" + b,
        badge: "Fairy Balance Scale ⚖️",
        prompt: "Balance the scale: " + a + " − " + b + " = " + rightBase + " + ?",
        spoken: "Balance the fairy scale! " + a + " minus " + b + " equals " + rightBase + " plus what?",
        interactionType: "custom",
        leftVal,
        leftLabel: a + " − " + b,
        rightBase,
        startAdded: 0,
        answer: String(ans),
        hints: [
          "First find the left pan: " + a + " − " + b + " = " + leftVal + ".",
          "Right pan starts at " + rightBase + ". Add crystals until it equals " + leftVal + "!",
          "Add " + ans + " to balance both pans at " + leftVal + "."
        ],
        mount: (stage, q, api) => W3.mountFairyBalance20X(stage, q, api)
      };
    }

    if (idx === 4) {
      // Fix Sunny's tilted scale (too heavy on right!)
      const a = 240, b = 135, leftVal = a + b, rightBase = 200, ans = leftVal - rightBase;
      return {
        sig: "w3-l1-fix-sunny",
        badge: "Fairy Balance Scale ⚖️",
        prompt: "Sunny put TOO MUCH on the right pan! Take crystals off to balance!",
        spoken: "Sunny put too much on the right pan! Take crystals off to balance the scale!",
        interactionType: "custom",
        leftVal,
        leftLabel: a + " + " + b,
        rightBase,
        startAdded: ans + 120,
        answer: String(ans),
        hints: [
          "The right pan is heavier than " + leftVal + ". Tap −100 and −10!",
          "Watch the beam level out as the right total approaches " + leftVal + ".",
          "Take off 120 so the added weight is " + ans + "."
        ],
        mount: (stage, q, api) => W3.mountFairyBalance20X(stage, q, api)
      };
    }

    const a = H.randInt(180, 320);
    const b = H.randInt(110, 240);
    const leftVal = a + b;
    const rightBase = Math.floor(a / 100) * 100 + 100;
    const ans = leftVal - rightBase;

    return {
      sig: "w3-l1-" + a + "+" + b,
      badge: "Fairy Balance Scale ⚖️",
      prompt: "Balance the fairy scale: " + a + " + " + b + " = " + rightBase + " + ?",
      spoken: "Add crystals to balance the fairy scale!",
      interactionType: "custom",
      leftVal,
      leftLabel: a + " + " + b,
      rightBase,
      startAdded: 0,
      answer: String(ans),
      storyOpener: idx === 0 ? {
        artIcon: "crystal",
        title: "Balance the Fairy Scale!",
        line: "The equals sign means BOTH pans weigh the same! Add +100 chests, +10 bags, and +1 crystals until the beam turns green!",
        spoken: "The equals sign means both pans weigh the same! Add crystals until the beam turns green!",
        cta: "Balance Scale! ⚖️"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Balance Trick!",
        text: "Compare " + a + " + " + b + " with " + rightBase + ": add Hundreds first, then Tens, then Ones!",
        spoken: "Add hundreds first to get close, then tens, then ones!"
      } : null,
      hints: [
        "Left pan equals " + leftVal + ". Right pan starts at " + rightBase + ".",
        "Tap +100 chests first until you get close to " + leftVal + "!",
        "You need " + ans + " more crystals so both pans equal " + leftVal + "."
      ],
      mount: (stage, q, api) => W3.mountFairyBalance20X(stage, q, api)
    };
  }

  // ---- LEVEL 2: SWISS NUMBER BRICK WALL (Add Up + Subtract Down Reverse Walls!) ----
  function genL2(diff, idx) {
    const bL = H.randInt(45, 130);
    const bM = H.randInt(35, 110);
    const bR = H.randInt(40, 125);
    const mL = bL + bM;
    const mR = bM + bR;
    const top = mL + mR;
    const solution = [top, mL, mR, bL, bM, bR];

    // Puzzles 0, 1, 2: Build UP (missing top & middle); Puzzles 3, 4, 5: Reverse wall (missing bottom brick!)
    const isReverse = idx >= 3;
    const initial = isReverse
      ? [top, null, mR, bL, null, bR]
      : [null, null, mR, bL, bM, bR];

    return {
      sig: "w3-l2-" + solution.join("-"),
      badge: "Number Brick Wall 🧱",
      prompt: isReverse
        ? "Work backwards to fill the missing bricks!"
        : "Each brick is the SUM of the two below it!",
      spoken: isReverse
        ? "Work backwards to fill the missing bricks in the wall!"
        : "Each brick equals the two bricks below it added together!",
      interactionType: "custom",
      initial,
      solution,
      answer: String(top),
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "The Swiss Number Wall!",
        line: "Every stone in this castle wall equals the SUM of the two stones holding it up! Tap any stone to see its two supports glow!",
        spoken: "Every stone equals the sum of the two stones holding it up! Tap a stone to see its supports glow!",
        cta: "Build the Wall! 🧱"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Going Up & Going Down!",
        text: "Going UP the wall, you ADD (Left + Right). Going DOWN the wall, you SUBTRACT (Top − Known)!",
        spoken: "Going up the wall you add. Going down the wall you subtract!"
      } : null,
      hints: [
        "Tap a glowing ? brick to see its two supporting bricks light up in blue!",
        isReverse ? "Subtract: " + mR + " − " + bR + " gives the middle bottom brick!" : "Add " + bL + " + " + bM + " to get the middle-left brick!",
        "The full wall top is " + top + " (middle: " + mL + " and " + mR + ")."
      ],
      mount: (stage, q, api) => W3.mountSwissBrickWall(stage, q, api)
    };
  }

  // ---- LEVEL 3: JUMPING FROG NUMBER LINE (Forward & Backward Empty Number Line!) ----
  function genL3(diff, idx) {
    const isBack = idx === 3 || idx === 5;
    let start, target;
    if (idx === 2) {
      // Friendly jump across 400!
      start = 398; target = 443;
    } else if (isBack) {
      start = H.randInt(420, 680);
      target = start - H.randInt(112, 235);
    } else {
      start = H.randInt(145, 380);
      target = start + H.randInt(112, 245);
    }
    const delta = target - start;

    return {
      sig: "w3-l3-" + start + "to" + target,
      badge: "Jumping Frog Line 🐸",
      prompt: isBack
        ? "Hop BACKWARDS from " + start + " to " + target + "!"
        : "Hop the frog from " + start + " to " + target + "!",
      spoken: isBack
        ? "Hop the frog backwards from " + start + " to " + target + "!"
        : "Hop the frog from " + start + " to " + target + "!",
      interactionType: "custom",
      start,
      target,
      answer: String(target),
      storyOpener: idx === 0 ? {
        artIcon: "star",
        title: "Frog's Empty Number Line!",
        line: "You choose the jumps! Hop by +100, +10, and +1 lily pads to reach the golden crown — watch your footprints form!",
        spoken: "You choose the jumps! Hop by hundreds, tens, and ones to reach the golden crown!",
        cta: "Let's Hop! 🐸"
      } : null,
      strategyCompare: idx === 0 || idx === 2 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Friendly Jump!",
        text: idx === 2
          ? "Jump +2 from 398 to land on friendly 400, then +40 and +3 = +45!"
          : "Big jumps of " + (isBack ? "−100" : "+100") + " first get you close super fast, then tens and ones!",
        spoken: idx === 2 ? "Jump plus two to land on friendly four hundred first!" : "Big jumps of one hundred first get you close fast!"
      } : null,
      hints: [
        isBack ? "Use −100 jumps first to get close to " + target + "!" : "Use +100 jumps first to get close to " + target + "!",
        "Next use " + (isBack ? "−10" : "+10") + " and " + (isBack ? "−1" : "+1") + " hops.",
        "Total jump from " + start + " to " + target + " is " + (delta > 0 ? "+" + delta : delta) + "."
      ],
      mount: (stage, q, api) => W3.mountFrogNumberLine20X(stage, q, api)
    };
  }

  // ---- LEVEL 4: PART-WHOLE FAIRY TREE (Number Bonds + Fact Family Twins!) ----
  function genL4(diff, idx) {
    const wholes = [360, 425, 500, 610, 480, 700];
    const whole = wholes[(idx || 0) % wholes.length];
    const partA = H.randInt(120, whole - 110);
    const partB = whole - partA;
    const askFactFamily = idx === 0 || idx === 2 || idx === 4;

    return {
      sig: "w3-l4-" + whole + "-" + partA,
      badge: "Part-Whole Tree 🌳",
      prompt: "Whole is " + whole + ". Left branch has " + partA + ". Fill the right branch!",
      spoken: "The whole tree is " + whole + ". Left branch has " + partA + ". Fill the right branch!",
      interactionType: "custom",
      whole,
      partA,
      askFactFamily,
      answer: String(partB),
      storyOpener: idx === 0 ? {
        artIcon: "strawberry",
        title: "The Fairy Number-Bond Tree!",
        line: "The two branches ALWAYS add up to the canopy total! Add fruit baskets to the right branch to make the tree bloom!",
        spoken: "The two branches always add up to the canopy total! Fill the right branch to make the tree bloom!",
        cta: "Grow the Tree! 🌳"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "4 Facts in 1 Tree!",
        text: "One tree gives 4 facts: " + partA + "+" + partB + "=" + whole + ", " + partB + "+" + partA + "=" + whole + ", " + whole + "−" + partA + "=" + partB + ", and " + whole + "−" + partB + "=" + partA + "!",
        spoken: "One number bond tree gives you two addition facts and two subtraction facts!"
      } : null,
      hints: [
        "Add +100 chests to the right branch until the total is close to " + whole + ".",
        "Use +10 bags and +1 strawberries to hit " + whole + " exactly!",
        partA + " + " + partB + " = " + whole + "."
      ],
      mount: (stage, q, api) => W3.mountPartWholeTree(stage, q, api)
    };
  }

  // ---- LEVEL 5: MAGIC RULE MACHINE (Test Lab + Forward Predict + REVERSE Mode!) ----
  function genL5(diff, idx) {
    const configs = [
      { ruleLabel: "+7",   apply: (x) => x + 7,   inv: (y) => y - 7,   reverse: false, ex: [120, 240, 350], ask: 485 },
      { ruleLabel: "+15",  apply: (x) => x + 15,  inv: (y) => y - 15,  reverse: false, ex: [100, 230, 410], ask: 560 },
      { ruleLabel: "−7",   apply: (x) => x - 7,   inv: (y) => y + 7,   reverse: false, ex: [200, 350, 427], ask: 514 },
      { ruleLabel: "+10",  apply: (x) => x + 10,  inv: (y) => y - 10,  reverse: true,  ex: [135, 260, 388], ask: 520 },
      { ruleLabel: "+7",   apply: (x) => x + 7,   inv: (y) => y - 7,   reverse: true,  ex: [210, 340, 405], ask: 612 },
      { ruleLabel: "−20",  apply: (x) => x - 20,  inv: (y) => y + 20,  reverse: true,  ex: [150, 280, 490], ask: 360 }
    ];
    const c = configs[(idx || 0) % configs.length];
    const examples = c.ex.map((x) => ({ inVal: x, outVal: c.apply(x) }));
    const target = c.reverse ? c.inv(c.ask) : c.apply(c.ask);

    return {
      sig: "w3-l5-" + idx + "-" + c.ruleLabel,
      badge: "Magic Rule Machine ⚙️",
      prompt: c.reverse
        ? "REVERSE! " + c.ask + " came OUT. What went IN?"
        : "Find the rule! If " + c.ask + " goes IN, what comes OUT?",
      spoken: c.reverse
        ? "Run the machine backwards! " + c.ask + " came out. What number went in?"
        : "Discover the secret rule! If " + c.ask + " goes in, what comes out?",
      interactionType: "custom",
      reverse: c.reverse,
      ruleLabel: c.ruleLabel,
      examples,
      applyRule: c.apply,
      askIn: c.reverse ? null : c.ask,
      askOut: c.reverse ? c.ask : null,
      target,
      answer: String(target),
      storyOpener: idx === 0 ? {
        artIcon: "star",
        title: "The Magic Rule Machine!",
        line: "Numbers go IN and come OUT transformed by a secret rule! Test your own numbers, spot the rule, and later run it BACKWARDS!",
        spoken: "Numbers go in and come out transformed by a secret rule! Test numbers to discover the rule!",
        cta: "Start Gears! ⚙️"
      } : null,
      strategyCompare: idx === 0 || idx === 3 || idx === 5 ? {
        artIcon: "owl",
        title: "Forward & Reverse!",
        text: c.reverse
          ? "To run a " + c.ruleLabel + " machine backwards, do the OPPOSITE operation!"
          : "Testing 100 makes any hidden rule jump right out!",
        spoken: c.reverse ? "To run a machine backwards, do the opposite operation!" : "Testing one hundred makes any hidden rule easy to spot!"
      } : null,
      hints: [
        "Tap ⚙️ Test 100 to watch what the machine does to 100!",
        "The hidden rule is " + c.ruleLabel + ".",
        c.reverse ? "Work backwards from " + c.ask + " to get " + target + "." : c.ask + " with rule " + c.ruleLabel + " gives " + target + "."
      ],
      mount: (stage, q, api) => W3.mountRuleMachine20X(stage, q, api)
    };
  }

  // ---- LEVEL 6: STEPPING STONES (Crossing Hundreds, ±7 River Jumps & Fix Broken Stone!) ----
  function genL6(diff, idx) {
    if (idx === 4) {
      // Fix the broken stone!
      const step = 7;
      const start = 214;
      const solution = [0, 1, 2, 3, 4].map((i) => start + i * step);
      const initial = solution.slice();
      initial[2] = solution[2] + 3; // broken!
      return {
        sig: "w3-l6-fix-" + start,
        badge: "Stepping Stones 🪨",
        prompt: "One stone is BROKEN in this +7 river! Tap and fix it!",
        spoken: "One stepping stone is broken in this plus seven river! Tap it and fix it!",
        interactionType: "custom",
        step,
        initial,
        solution,
        fixIndex: 2,
        answer: String(solution[2]),
        hints: [
          "Check each +7 jump from stone to stone: 214 + 7 = 221...",
          "What is 221 + 7? Tap the third stone!",
          "221 + 7 = " + solution[2] + "."
        ],
        mount: (stage, q, api) => W3.mountSteppingStones20X(stage, q, api)
      };
    }

    const presets = [
      { start: 498, step: 1,   blanks: [1, 3] }, // crosses 500!
      { start: 340, step: 10,  blanks: [2, 4] },
      { start: 210, step: 7,   blanks: [2, 4] }, // +7 pattern!
      { start: 695, step: 1,   blanks: [1, 3] }, // crosses 700!
      { start: 214, step: 7,   blanks: [2] },
      { start: 540, step: -10, blanks: [1, 3] }  // backward -10!
    ];
    const p = presets[(idx || 0) % presets.length];
    const solution = [0, 1, 2, 3, 4].map((i) => p.start + i * p.step);
    const initial = solution.map((v, i) => (p.blanks.includes(i) ? null : v));

    return {
      sig: "w3-l6-" + p.start + "-" + p.step,
      badge: "Stepping Stones 🪨",
      prompt: "Fill the missing river stones (jump " + (p.step > 0 ? "+" + p.step : p.step) + ")!",
      spoken: "Fill the missing stepping stones to help Clover cross the river!",
      interactionType: "custom",
      step: p.step,
      initial,
      solution,
      answer: p.blanks.map((i) => solution[i]).join(","),
      storyOpener: idx === 0 ? {
        artIcon: "bunny",
        title: "Cross the Fairy River!",
        line: "Some stepping stones washed away! Watch the jump size between stones and rebuild the missing numbers!",
        spoken: "Some stepping stones washed away! Rebuild the missing numbers so Clover can cross!",
        cta: "Rebuild Stones! 🪨"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Crossing a Hundred!",
        text: "Right after 499 comes 500 — the 9s roll over into a brand-new Hundred!",
        spoken: "Right after four hundred ninety nine comes five hundred!"
      } : null,
      hints: [
        "Look at the jump badge: every stone changes by " + (p.step > 0 ? "+" + p.step : p.step) + "!",
        "Tap a glowing ? stone and type the number on the keypad.",
        "Missing stone(s): " + p.blanks.map((i) => solution[i]).join(" and ") + "."
      ],
      mount: (stage, q, api) => W3.mountSteppingStones20X(stage, q, api)
    };
  }

  // ---- LEVEL 7: SPOT THE PATTERN (Swiss Lehrplan 21 Päckchen — Systematic Variation!) ----
  function genL7(diff, idx) {
    const bank = [
      {
        rows: ["230 + 100 = 330", "240 + 100 = 340", "250 + 100 = 350", "260 + 100 = ?"],
        target: 360,
        explainChoices: [
          { text: "Left grew by +10, so Answer grew by +10!", correct: true },
          { text: "Answer stayed the same!", correct: false }
        ]
      },
      {
        rows: ["300 + 200 = 500", "310 + 190 = 500", "320 + 180 = 500", "330 + ? = 500"],
        target: 170,
        explainChoices: [
          { text: "Left +10 and Right −10, so Sum stays 500!", correct: true },
          { text: "Both numbers grew by +10!", correct: false }
        ]
      },
      {
        rows: ["450 − 100 = 350", "450 − 110 = 340", "450 − 120 = 330", "450 − 130 = ?"],
        target: 320,
        explainChoices: [
          { text: "Subtracting 10 MORE makes the answer 10 LESS!", correct: true },
          { text: "Subtracting 10 MORE makes the answer 10 BIGGER!", correct: false }
        ]
      },
      {
        rows: ["500 − 200 = 300", "510 − 210 = 300", "520 − 220 = 300", "530 − ? = 300"],
        target: 230,
        explainChoices: [
          { text: "Both grew by +10, so the difference stays 300!", correct: true },
          { text: "The difference grew by +10!", correct: false }
        ]
      },
      {
        rows: ["107 + 20 = 127", "114 + 20 = 134", "121 + 20 = 141", "128 + 20 = ?"],
        target: 148,
        explainChoices: [
          { text: "Left grew by +7 each row, so Answer grew by +7!", correct: true },
          { text: "Left grew by +20 each row!", correct: false }
        ]
      },
      {
        rows: ["600 − 50 = 550", "600 − 60 = 540", "600 − 70 = 530", "600 − 80 = ?"],
        target: 520,
        explainChoices: [
          { text: "Taking away 10 more lowers the answer by 10!", correct: true },
          { text: "The answer stays 550!", correct: false }
        ]
      }
    ];
    const item = bank[(idx || 0) % bank.length];

    return {
      sig: "w3-l7-pack-" + idx,
      badge: "Spot the Pattern 🔎",
      prompt: "Watch what changes, then complete Row 4!",
      spoken: "Look at how the rows change, then complete row four!",
      interactionType: "custom",
      rows: item.rows,
      target: item.target,
      explainChoices: item.explainChoices,
      answer: String(item.target),
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "Swiss Pattern Detective!",
        line: "These 4 equations are a family! Don't just calculate — notice WHAT CHANGES and WHAT STAYS THE SAME from row to row!",
        spoken: "These four equations are a family! Notice what changes and what stays the same from row to row!",
        cta: "Spot Patterns! 🔎"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Mathematician's Superpower!",
        text: "Spotting how one equation changes lets you solve the next row in 1 second without starting over!",
        spoken: "Spotting how one row changes lets you solve the next row in one second!"
      } : null,
      hints: [
        "Compare Row 1, Row 2, and Row 3 side by side!",
        "Ask yourself: did the answer go UP, go DOWN, or stay the SAME?",
        "Row 4's missing number is " + item.target + "."
      ],
      mount: (stage, q, api) => W3.mountVariationPattern(stage, q, api)
    };
  }

  // ---- LEVEL 8: BOSS — FAIRY QUEEN'S RELATION MAZE (20-Tile Grid Intersection!) ----
  function genL8(diff, idx) {
    const digitSum = (n) => Math.floor(n / 100) + Math.floor((n % 100) / 10) + (n % 10);
    const gates = [
      {
        start: 241,
        rules: [
          { text: "Greater than 250", test: (n) => n > 250 },
          { text: "EVEN number", test: (n) => n % 2 === 0 },
          { text: "Digits add to 11", test: (n) => digitSum(n) === 11 }
        ]
      },
      {
        start: 401,
        rules: [
          { text: "Less than 415", test: (n) => n < 415 },
          { text: "ODD number", test: (n) => n % 2 === 1 },
          { text: "Digits add to 8", test: (n) => digitSum(n) === 8 }
        ]
      },
      {
        start: 521,
        // 2 keys! Even, > 530, ones digit <= 4 -> 532 and 534!
        rules: [
          { text: "Greater than 530", test: (n) => n > 530 },
          { text: "EVEN number", test: (n) => n % 2 === 0 },
          { text: "Ones digit ≤ 4", test: (n) => (n % 10) <= 4 && (n % 10) > 0 }
        ]
      },
      {
        start: 681,
        rules: [
          { text: "Greater than 688", test: (n) => n > 688 },
          { text: "ODD number", test: (n) => n % 2 === 1 },
          { text: "Tens digit is 9", test: (n) => Math.floor((n % 100) / 10) === 9 },
          { text: "Less than 693", test: (n) => n < 693 }
        ]
      },
      {
        start: 741,
        rules: [
          { text: "Between 745 and 758", test: (n) => n > 745 && n < 758 },
          { text: "Ends in 5", test: (n) => n % 10 === 5 },
          { text: "Greater than 750", test: (n) => n > 750 }
        ]
      },
      {
        start: 861,
        // 2 keys! Odd, > 870, ones <= 3 -> 871 and 873!
        rules: [
          { text: "Greater than 870", test: (n) => n > 870 },
          { text: "ODD number", test: (n) => n % 2 === 1 },
          { text: "Less than 875", test: (n) => n < 875 }
        ]
      }
    ];
    const g = gates[(idx || 0) % gates.length];
    const gridNums = Array.from({ length: 20 }, (_, i) => g.start + i);
    const rules = g.rules.slice(0, 3);
    const targets = gridNums.filter((n) => rules.every((r) => r.test(n)));

    return {
      sig: "w3-l8-boss-" + idx + "-" + g.start,
      badge: "Boss: Fairy Queen 👑",
      prompt: targets.length > 1
        ? "Cross out wrong tiles to leave ALL " + targets.length + " royal keys!"
        : "Cross out wrong tiles to leave the royal key!",
      spoken: targets.length > 1
        ? "Cross out numbers that break a rule to leave all " + targets.length + " royal keys!"
        : "Cross out numbers that break a rule to find the royal key!",
      interactionType: "custom",
      gridNums,
      rules,
      targets,
      answer: targets.join(","),
      storyOpener: idx === 0 ? {
        artIcon: "unicorn",
        title: "Boss: Fairy Queen's Maze!",
        line: "Welcome to the Royal Labyrinth! Cross out every number that breaks one of the Queen's 3 rules until ONLY the secret key stays glowing!",
        spoken: "Welcome to the Royal Labyrinth! Cross out numbers that break a rule until only the secret key stays glowing!",
        cta: "Enter the Maze! 👑"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Elimination Power!",
        text: "Start with the rule that crosses out the MOST tiles at once (like > 250 or EVEN) — then the last rule makes the key pop out!",
        spoken: "Start with the rule that crosses out the most tiles at once!"
      } : null,
      hints: [
        "Start with Rule 1 (" + rules[0].text + ") and tap every tile that breaks it!",
        "Next check Rule 2 (" + rules[1].text + ") and Rule 3 (" + rules[2].text + ").",
        "The magic key" + (targets.length > 1 ? "s are " : " is ") + targets.join(" and ") + "!"
      ],
      mount: (stage, q, api) => W3.mountFairyQueenMaze(stage, q, api)
    };
  }

  function genLevel(level, diff, puzzleIndex) {
    const idx = puzzleIndex || 0;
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

  const notebook = { 1: "open", 2: "open", 3: "closed", 4: "closed", 5: "open", 6: "open", 7: "open", 8: "closed" };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.logic = { id: "logic", genLevel, notebook };
})(window);
