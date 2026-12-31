/* World 2: Number Builder — 20X Place Value up to 1,000 (8 Distinct CPA Levels + Boss, Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W2 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w2) || {};

  // ---- LEVEL 1: BLOCK BANK 3D (Build 3-digit numbers, unbundle another way, fix Clover's vault) ----
  function genL1(diff, idx) {
    // 0, 1, 3, 5: Build fresh 3-digit numbers (including zero-in-tens like 608)
    // 2: Another Way — build 240 using ONLY 1 hundred flat (requires 14 tens!)
    // 4: Fix Clover's Vault — Clover built 570 instead of 507!
    if (idx === 2) {
      const target = H.pick([240, 230, 320, 250]);
      const reqH = Math.floor(target / 100) - 1;
      return {
        sig: "w2-l1-another-" + target,
        badge: "Block Bank 🏦",
        prompt: "Build " + target + " using ONLY " + reqH + " hundred flat!",
        spoken: "Build " + target + " using only " + reqH + " hundred flat!",
        interactionType: "custom",
        target,
        startH: Math.floor(target / 100),
        startT: Math.floor((target % 100) / 10),
        startU: 0,
        allowExtraTens: true,
        requireExactH: reqH,
        constraintText: "Use exactly " + reqH + " Hundred Flat + Tens Rods!",
        answer: String(target),
        strategyCompare: {
          artIcon: "owl",
          title: "Pip's Regrouping Secret!",
          text: target + " can be " + Math.floor(target / 100) + "H + " + Math.floor((target % 100) / 10) + "T, OR " + reqH + "H + " + (Math.floor((target % 100) / 10) + 10) + "T!",
          spoken: target + " can be built with fewer hundreds by unpacking one hundred into ten tens!"
        },
        hints: [
          "Tap a 100 Flat inside the vault to unpack it into 10 Tens!",
          "1 hundred flat turns into 10 blue ten rods.",
          "You need " + reqH + " hundred flat and " + (Math.floor((target % 100) / 10) + 10) + " tens rods."
        ],
        onHintStep: (step, stage) => {
          const el = stage.querySelector(".bb-unbundle-h");
          if (el) el.classList.add("ring-4", "ring-amber-400");
        },
        mount: (stage, q, api) => W2.mountBlockBank3D(stage, q, api)
      };
    }

    if (idx === 4) {
      const h = H.randInt(3, 8);
      const u = H.randInt(2, 9);
      const target = h * 100 + u;
      return {
        sig: "w2-l1-fix-" + target,
        badge: "Block Bank 🏦",
        prompt: "Clover built " + (h * 100 + u * 10) + " instead of " + target + "! Fix the vault!",
        spoken: "Clover built " + (h * 100 + u * 10) + " instead of " + target + ". Fix the vault!",
        interactionType: "custom",
        target,
        startH: h,
        startT: u,
        startU: 0,
        removeOnTap: true,
        constraintText: "Fix Clover's mistake! Goal: " + target + " (0 Tens!)",
        answer: String(target),
        hints: [
          "Clover put " + u + " in the Tens instead of the Ones!",
          "Tap the blue Ten Rods inside the vault to take them out.",
          "Add " + u + " green One Cubes so the vault equals " + target + "."
        ],
        onHintStep: (step, stage) => {
          const el = stage.querySelector(step === 0 ? ".bb-unbundle-t" : '.bb-pile[data-kind="U"]');
          if (el) el.classList.add("ring-4", "ring-fuchsia-400");
        },
        mount: (stage, q, api) => W2.mountBlockBank3D(stage, q, api)
      };
    }

    const withZero = idx === 1;
    const h = H.randInt(2, 8);
    const t = withZero ? 0 : H.randInt(1, 8);
    const u = H.randInt(1, 9);
    const target = h * 100 + t * 10 + u;

    return {
      sig: "w2-l1-build-" + target,
      badge: "Block Bank 🏦",
      prompt: "Build " + target + " in the Magic Vault!",
      spoken: "Build " + target + " in the Magic Vault!",
      interactionType: "custom",
      target,
      answer: String(target),
      storyOpener: idx === 0 ? {
        artIcon: "chest",
        title: "Welcome to the Block Bank!",
        line: "Gold flats are 100, blue rods are 10, and green cubes are 1. Drag blocks into the vault to build the secret total!",
        spoken: "Welcome to the Block Bank! Drag gold hundreds, blue tens, and green ones into the vault!",
        cta: "Open the Bank! 🏦"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "How Pip Builds Fast!",
        text: "Start with the biggest blocks: " + h + " flats (" + (h * 100) + "), " + t + " rods (" + (t * 10) + "), and " + u + " cubes (" + u + ")!",
        spoken: "Pip builds the hundreds first, then the tens, then the ones!"
      } : null,
      hints: [
        "Start with Hundreds: add " + h + " gold 100 Flats!",
        "Next add " + t + " blue 10 Rods.",
        "Finish with " + u + " green 1 Cubes to reach " + target + "."
      ],
      onHintStep: (step, stage) => {
        const k = step === 0 ? "H" : step === 1 ? "T" : "U";
        const el = stage.querySelector('.bb-pile[data-kind="' + k + '"]');
        if (el) el.classList.add("ring-4", "ring-amber-400");
      },
      mount: (stage, q, api) => W2.mountBlockBank3D(stage, q, api)
    };
  }

  // ---- LEVEL 2: DIGIT CARD FORGE (Largest, Smallest with 0, Closest to Target, Fix Sunny!) ----
  function genL2(diff, idx) {
    if (idx === 1) {
      // Smallest with a 0 card (discovers 0 cannot go in Hundreds!)
      const d1 = H.randInt(2, 5), d2 = H.randInt(6, 9);
      const cards = H.shuffle([0, d1, d2]);
      const target = d1 * 100 + 0 * 10 + d2;
      return {
        sig: "w2-l2-small0-" + d1 + "-" + d2,
        badge: "Digit Card Forge 🏰",
        prompt: "Forge the SMALLEST 3-digit number!",
        spoken: "Forge the smallest three digit number!",
        interactionType: "custom",
        cards,
        target,
        answer: String(target),
        hints: [
          "Can 0 go in the Hundreds tower? No — put the smallest non-zero digit first!",
          "Put " + d1 + " in Hundreds and 0 in Tens.",
          "The smallest 3-digit number is " + target + "."
        ],
        mount: (stage, q, api) => W2.mountDigitCardForge20X(stage, q, api)
      };
    }

    if (idx === 3) {
      // Open-ended: Build an EVEN number > 500
      const sets = [[6, 3, 4], [7, 2, 8], [8, 5, 2], [9, 1, 6]];
      const cards = H.shuffle(H.pick(sets));
      return {
        sig: "w2-l2-even-" + cards.join(""),
        badge: "Digit Card Forge 🏰",
        prompt: "Forge an EVEN number bigger than 500!",
        spoken: "Forge an even number bigger than five hundred!",
        interactionType: "custom",
        cards,
        validate: (n) => n > 500 && n % 2 === 0,
        successMsg: (n) => "Smart! " + n + " is bigger than 500 and even!",
        wrongMsg: (n) => n <= 500 ? (n + " is not bigger than 500! Put a big digit in Hundreds.") : (n + " is odd! Put an even digit in Ones."),
        answer: "even>500",
        hints: [
          "Put an EVEN digit in the Ones tower so the whole number is even.",
          "Put a digit 6 or higher in the Hundreds tower.",
          "Check both rules: bigger than 500 AND ends in an even digit!"
        ],
        mount: (stage, q, api) => W2.mountDigitCardForge20X(stage, q, api)
      };
    }

    if (idx === 4) {
      // Fix Sunny's Castle! Sunny put [2, 9, 5] as 295 thinking it's largest
      const a = H.randInt(2, 4), b = H.randInt(5, 7), c = H.randInt(8, 9);
      const target = c * 100 + b * 10 + a;
      return {
        sig: "w2-l2-fix-" + target,
        badge: "Digit Card Forge 🏰",
        prompt: "Sunny forged " + (a * 100 + c * 10 + b) + " for LARGEST! Fix Sunny's castle!",
        spoken: "Sunny forged " + (a * 100 + c * 10 + b) + " for largest. Fix Sunny's castle!",
        interactionType: "custom",
        cards: [a, b, c],
        prefill: [a, c, b],
        target,
        answer: String(target),
        hints: [
          "Hundreds are worth the most! Tap the cards to move " + c + " into Hundreds.",
          "Put " + b + " in Tens and " + a + " in Ones.",
          "The largest number is " + target + "."
        ],
        mount: (stage, q, api) => W2.mountDigitCardForge20X(stage, q, api)
      };
    }

    if (idx === 5) {
      // Closest to 500!
      const bank = [
        { cards: [4, 9, 2], goal: 500, target: 492 },
        { cards: [5, 1, 8], goal: 500, target: 518 },
        { cards: [6, 9, 1], goal: 700, target: 691 },
        { cards: [7, 2, 9], goal: 700, target: 729 }
      ];
      const pick = H.pick(bank);
      return {
        sig: "w2-l2-close-" + pick.target,
        badge: "Digit Card Forge 🏰",
        prompt: "Forge the number CLOSEST to " + pick.goal + "!",
        spoken: "Forge the number closest to " + pick.goal + "!",
        interactionType: "custom",
        cards: H.shuffle(pick.cards),
        target: pick.target,
        answer: String(pick.target),
        strategyCompare: {
          artIcon: "owl",
          title: "Pip's Distance Check!",
          text: pick.target + " is only " + Math.abs(pick.goal - pick.target) + " away from " + pick.goal + "!",
          spoken: pick.target + " is only " + Math.abs(pick.goal - pick.target) + " away from " + pick.goal + "!"
        },
        hints: [
          "Test which Hundreds digit gets you closest to " + pick.goal + "!",
          "Watch the live blocks grow as you place each card.",
          "The closest number to " + pick.goal + " is " + pick.target + "."
        ],
        mount: (stage, q, api) => W2.mountDigitCardForge20X(stage, q, api)
      };
    }

    // Default (idx 0, 2): Largest or Smallest
    const wantMax = idx === 0;
    const pool = H.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
    const sorted = pool.slice().sort((x, y) => wantMax ? y - x : x - y);
    const target = sorted[0] * 100 + sorted[1] * 10 + sorted[2];
    return {
      sig: "w2-l2-" + (wantMax ? "max" : "min") + "-" + target,
      badge: "Digit Card Forge 🏰",
      prompt: wantMax ? "Forge the LARGEST 3-digit number!" : "Forge the SMALLEST 3-digit number!",
      spoken: wantMax ? "Forge the largest three digit number!" : "Forge the smallest three digit number!",
      interactionType: "custom",
      cards: H.shuffle(pool),
      target,
      answer: String(target),
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "The Digit Card Castle!",
        line: "Each castle tower gives a digit a different power! Drag cards into Hundreds, Tens, and Ones and watch the blocks appear!",
        spoken: "Each castle tower gives a digit a different power! Drag cards into Hundreds, Tens, and Ones!",
        cta: "Forge Cards! 🏰"
      } : null,
      strategyCompare: idx === 0 ? {
        artIcon: "owl",
        title: "Why Hundreds First?",
        text: "Putting " + sorted[0] + " in Hundreds makes " + (sorted[0] * 100) + " — way bigger than putting it in Ones!",
        spoken: "Putting " + sorted[0] + " in hundreds makes " + (sorted[0] * 100) + "!"
      } : null,
      hints: [
        wantMax ? "Put the BIGGEST digit in the Hundreds tower!" : "Put the SMALLEST digit in the Hundreds tower!",
        wantMax ? "Next put " + sorted[1] + " in Tens." : "Next put " + sorted[1] + " in Tens.",
        "The answer is " + target + "."
      ],
      mount: (stage, q, api) => W2.mountDigitCardForge20X(stage, q, api)
    };
  }

  // ---- LEVEL 3: SECRET NUMBER OWL (Street of 10 Cottages + 3 Deductive Clues) ----
  function genL3(diff, idx) {
    const baseTens = [860, 420, 730, 580, 340, 910][(idx || 0) % 6];
    const houseNums = Array.from({ length: 10 }, (_, i) => baseTens + i);
    const configs = [
      // Even, ones > 4, NOT base+8 -> secret = base+6
      {
        secret: baseTens + 6,
        clues: [
          { text: "I am an EVEN number", test: (n) => n % 2 === 0 },
          { text: "My Ones digit is > 4", test: (n) => (n % 10) > 4 },
          { text: "I am NOT " + (baseTens + 8), test: (n) => n !== baseTens + 8 }
        ]
      },
      // Odd, less than base+5, NOT base+1 -> secret = base+3
      {
        secret: baseTens + 3,
        clues: [
          { text: "I am an ODD number", test: (n) => n % 2 === 1 },
          { text: "I am LESS than " + (baseTens + 5), test: (n) => n < baseTens + 5 },
          { text: "My Ones digit is > 1", test: (n) => (n % 10) > 1 }
        ]
      },
      // Greater than base+4, even, ones digit = 8 -> secret = base+8
      {
        secret: baseTens + 8,
        clues: [
          { text: "I am GREATER than " + (baseTens + 4), test: (n) => n > baseTens + 4 },
          { text: "I am an EVEN number", test: (n) => n % 2 === 0 },
          { text: "My Ones digit is > 6", test: (n) => (n % 10) > 6 }
        ]
      },
      // Odd, greater than base+5, NOT base+9 -> secret = base+7
      {
        secret: baseTens + 7,
        clues: [
          { text: "I am an ODD number", test: (n) => n % 2 === 1 },
          { text: "I am GREATER than " + (baseTens + 5), test: (n) => n > baseTens + 5 },
          { text: "I am LESS than " + (baseTens + 9), test: (n) => n < baseTens + 9 }
        ]
      },
      // Even, between base+1 and base+6, NOT base+2 -> secret = base+4
      {
        secret: baseTens + 4,
        clues: [
          { text: "I am an EVEN number", test: (n) => n % 2 === 0 },
          { text: "I am LESS than " + (baseTens + 6), test: (n) => n < baseTens + 6 },
          { text: "I am GREATER than " + (baseTens + 2), test: (n) => n > baseTens + 2 }
        ]
      },
      // Odd, ones digit is 5 (halfway!) -> secret = base+5
      {
        secret: baseTens + 5,
        clues: [
          { text: "I am an ODD number", test: (n) => n % 2 === 1 },
          { text: "I am GREATER than " + (baseTens + 3), test: (n) => n > baseTens + 3 },
          { text: "I am LESS than " + (baseTens + 7), test: (n) => n < baseTens + 7 }
        ]
      }
    ];
    const cfg = configs[(idx || 0) % configs.length];

    return {
      sig: "w2-l3-" + cfg.secret,
      badge: "Secret Number Owl 🦉",
      prompt: "Turn off houses that break Pip's clues!",
      spoken: "Turn off the houses that break Pip's three clues!",
      interactionType: "custom",
      houseNums,
      secret: cfg.secret,
      clues: cfg.clues,
      answer: String(cfg.secret),
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "Pip's Mystery Street!",
        line: "One cozy house on this street hides the secret number! Tap every house that does NOT fit Pip's clues until only 1 house stays lit!",
        spoken: "One cozy house hides the secret number! Tap houses that do not fit Pip's clues until only one stays lit!",
        cta: "Solve Mystery! 🔍"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Detective Strategy!",
        text: "Use Clue 1 first to turn off half the street at once — then Clue 2 and Clue 3 make it super fast!",
        spoken: "Use clue one first to turn off half the street at once!"
      } : null,
      hints: [
        "Start with Clue 1: " + cfg.clues[0].text + " — tap every house that does not match!",
        "Now check Clue 2: " + cfg.clues[1].text + ".",
        "Only house " + cfg.secret + " fits all 3 clues!"
      ],
      mount: (stage, q, api) => W2.mountSecretStreetOwl(stage, q, api)
    };
  }

  // ---- LEVEL 4: ANIMAL NUMBER TRAIN (Multi-Rep Ordering: Blocks, Expanded, Digits, Words) ----
  function genL4(diff, idx) {
    const order = idx % 2 === 0 ? "desc" : "asc";
    const animals = H.shuffle(["owl", "unicorn", "bunny", "fox"]);
    const baseH = H.randInt(2, 7);
    const vals = idx >= 3
      // Same hundreds! Forces comparing Tens & Ones!
      ? H.shuffle([baseH * 100 + 84, baseH * 100 + 48, baseH * 100 + 9, baseH * 100 + 62]).slice(0, idx === 5 ? 4 : 3)
      : H.shuffle([H.randInt(180, 340), H.randInt(410, 620), H.randInt(680, 920)]);

    const reps = ["blocks", "expanded", "digits", "words"];
    const cars = vals.map((v, i) => ({ val: v, rep: reps[i], animal: animals[i] }));

    return {
      sig: "w2-l4-" + order + "-" + vals.join(","),
      badge: "Animal Number Train 🚂",
      prompt: order === "desc" ? "Order the train BIGGEST to SMALLEST!" : "Order the train SMALLEST to BIGGEST!",
      spoken: order === "desc" ? "Order the animal train from biggest to smallest!" : "Order the animal train from smallest to biggest!",
      interactionType: "custom",
      order,
      cars: H.shuffle(cars),
      answer: vals.slice().sort((a, b) => order === "desc" ? b - a : a - b).join(","),
      storyOpener: idx === 0 ? {
        artIcon: "unicorn",
        title: "All Aboard the Number Train!",
        line: "Each animal carries a number shown as blocks, expanded sums, or digits! Drag the cars in order so the train can leave!",
        spoken: "Each animal carries a number in blocks, sums, or digits! Put the cars in order so the train can leave!",
        cta: "Load the Train! 🚂"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Compare Trick!",
        text: "Turn every car into a 3-digit number first, then compare Hundreds — if tied, compare Tens!",
        spoken: "Compare the hundreds first! If they tie, compare the tens!"
      } : null,
      hints: [
        "Count the gold 100 flats on the block car first!",
        order === "desc" ? "The BIGGEST number goes in Car #1 behind the engine." : "The SMALLEST number goes in Car #1 behind the engine.",
        "Values are: " + vals.slice().sort((a, b) => order === "desc" ? b - a : a - b).join(", ") + "."
      ],
      mount: (stage, q, api) => W2.mountAnimalNumberTrain(stage, q, api)
    };
  }

  // ---- LEVEL 5: NUMBER CREATURES (DragonBox Nooms — Slice 2 Ways + Merge!) ----
  function genL5(diff, idx) {
    if (idx === 2 || idx === 4) {
      // Merge mode
      const bank = [
        { target: 300, pool: [180, 120, 150, 210] },
        { target: 450, pool: [260, 190, 200, 140] },
        { target: 500, pool: [340, 160, 250, 180] },
        { target: 620, pool: [380, 240, 310, 290] }
      ];
      const item = bank[(idx + H.randInt(0, 1)) % bank.length];
      return {
        sig: "w2-l5-merge-" + item.target,
        badge: "Number Creatures 👾",
        prompt: "Merge 2 creatures to make " + item.target + "!",
        spoken: "Merge two creatures to make " + item.target + "!",
        interactionType: "custom",
        mode: "merge",
        target: item.target,
        pool: H.shuffle(item.pool),
        answer: String(item.target),
        hints: [
          "Add the Hundreds of two creatures first to see if they get close to " + item.target + ".",
          "Check if the Tens make another 100!",
          "Look for the pair that adds to exactly " + item.target + "."
        ],
        mount: (stage, q, api) => W2.mountNumberCreatures(stage, q, api)
      };
    }

    const wholes = [240, 360, 420, 500, 320, 480];
    const whole = wholes[(idx || 0) % wholes.length];
    const waysNeeded = idx === 0 ? 2 : 2;
    return {
      sig: "w2-l5-slice-" + whole + "-" + idx,
      badge: "Number Creatures 👾",
      prompt: "Slice creature " + whole + " in " + waysNeeded + " DIFFERENT ways!",
      spoken: "Slice creature " + whole + " in two different ways!",
      interactionType: "custom",
      mode: "slice",
      whole,
      step: 10,
      waysNeeded,
      answer: String(whole),
      storyOpener: idx === 0 ? {
        artIcon: "dragon",
        title: "Meet the Number Creatures!",
        line: "Number Creatures can split into two smaller friends — and there are LOTS of right answers! Slide to slice 240 two different ways!",
        spoken: "Number Creatures can split into two smaller friends! Slide to slice 240 two different ways!",
        cta: "Slice Creatures! ✂️"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "So Many Ways!",
        text: whole + " can be " + (Math.floor(whole / 100) * 100) + " + " + (whole % 100) + ", OR half and half (" + (whole / 2) + " + " + (whole / 2) + ")!",
        spoken: whole + " can split by place value or right down the middle!"
      } : null,
      hints: [
        "Slide the magic bar or tap −10 / +10 to choose your first split!",
        "Tap Slice Creature! Then slide to a NEW spot for your second way.",
        "Any two parts that add to " + whole + " work — like " + (whole - 100) + " + 100!"
      ],
      mount: (stage, q, api) => W2.mountNumberCreatures(stage, q, api)
    };
  }

  // ---- LEVEL 6: EVEN & ODD SOCKS (Pair Concrete Socks + Discover Ones Rule) ----
  function genL6(diff, idx) {
    const nums = [383, 426, 517, 648, 295, 742];
    const num = nums[(idx || 0) % nums.length];
    const askRuleDigit = idx === 2 || idx === 5;
    const isSunnyChallenge = idx === 4;

    return {
      sig: "w2-l6-sock-" + num,
      badge: "Even & Odd Socks 🧦",
      prompt: isSunnyChallenge
        ? "Sunny says " + num + " is EVEN! Pair the socks to test!"
        : "Pair the loose socks of " + num + "! Even or Odd?",
      spoken: isSunnyChallenge
        ? "Sunny says " + num + " is even! Pair the socks to test!"
        : "Pair the loose socks of " + num + ". Is it even or odd?",
      interactionType: "custom",
      num,
      askRuleDigit,
      answer: num % 2 === 0 ? "EVEN" : "ODD",
      storyOpener: idx === 0 ? {
        artIcon: "bunny",
        title: "Clover's Magic Laundry Line!",
        line: "Hundreds and Tens are ALREADY in neat pairs! Drag the loose Ones socks together to see if one is left lonely!",
        spoken: "Hundreds and tens are already in neat pairs! Pair the loose socks to see if one is left lonely!",
        cta: "Pair Socks! 🧦"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Fast Even/Odd Rule!",
        text: "Because 100 and 10 are ALWAYS even, only the ONES digit (0, 2, 4, 6, 8 = Even; 1, 3, 5, 7, 9 = Odd) matters!",
        spoken: "Only the ones digit decides if a big number is even or odd!"
      } : null,
      hints: [
        "Drag one loose sock onto another loose sock (or tap two socks)!",
        "Keep pairing until 0 or 1 loose sock is left.",
        num + " ends in " + (num % 10) + ", so it is " + (num % 2 === 0 ? "EVEN" : "ODD") + "!"
      ],
      mount: (stage, q, api) => W2.mountEvenOddSocks(stage, q, api)
    };
  }

  // ---- LEVEL 7: FIREFLY FLASH (Mathwelt Blitz-Blick — Flash & Reconstruct in Ten-Frames) ----
  function genL7(diff, idx) {
    const configs = [
      { frames: 3, target: 26, talkOptions: ["10 + 10 + 6", "30 − 4"] },
      { frames: 3, target: 24, talkOptions: ["2 full tens + 4", "20 + 4"] },
      { frames: 3, target: 19, talkOptions: ["20 − 1", "10 + 9"] },
      { frames: 3, target: 28, talkOptions: ["30 − 2", "10 + 10 + 8"] },
      { frames: 3, target: 17, talkOptions: ["10 + 5 + 2", "20 − 3"] },
      { frames: 3, target: 25, talkOptions: ["10 + 10 + 5", "Half of 50!"] }
    ];
    const cfg = configs[(idx || 0) % configs.length];
    const patternIndices = Array.from({ length: cfg.target }, (_, i) => i);

    return {
      sig: "w2-l7-ff-" + cfg.target + "-" + idx,
      badge: "Firefly Flash ✨",
      prompt: "Watch the fireflies, then build them in the frames!",
      spoken: "Watch the fireflies flash, then build them in the ten frames!",
      interactionType: "custom",
      frames: cfg.frames,
      target: cfg.target,
      patternIndices,
      talkOptions: idx === 0 || idx === 3 || idx === 5 ? cfg.talkOptions : null,
      answer: String(cfg.target),
      storyOpener: idx === 0 ? {
        artIcon: "star",
        title: "Twilight Firefly Flash!",
        line: "Fireflies glow in neat frames of 10! Look fast for groups of 10, then rebuild the exact same group!",
        spoken: "Fireflies glow in neat frames of ten! Look for groups of ten, then rebuild what you saw!",
        cta: "Watch Fireflies! ✨"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Subitizing Trick!",
        text: "Count full frames of 10 first — or spot how many EMPTY boxes are missing from 30!",
        spoken: "Count full frames of ten first, or spot how many empty boxes are missing!"
      } : null,
      hints: [
        "Tap Flash Again to count the FULL frames of 10 first!",
        "Use the +10 Full Frame button, then tap the extra ones.",
        "There are " + cfg.target + " fireflies in all (" + Math.floor(cfg.target / 10) + " tens and " + (cfg.target % 10) + " ones)."
      ],
      mount: (stage, q, api) => W2.mountFireflyFlash(stage, q, api)
    };
  }

  // ---- LEVEL 8: BOSS — PIP THE WISE OWL (3-Rune Open-Ended Observatory) ----
  function genL8(diff, idx) {
    const bossPuzzles = [
      {
        solutionsNeeded: 2,
        runes: [
          { text: "Between 400 and 500", test: (n) => n > 400 && n < 500 },
          { text: "EVEN number", test: (n) => n % 2 === 0 },
          { text: "Tens digit is 6", test: (n) => Math.floor((n % 100) / 10) === 6 }
        ],
        example: "462 and 468"
      },
      {
        solutionsNeeded: 1,
        runes: [
          { text: "Greater than 700", test: (n) => n > 700 },
          { text: "ODD number", test: (n) => n % 2 === 1 },
          { text: "Tens digit is 0", test: (n) => Math.floor((n % 100) / 10) === 0 }
        ],
        example: "705 or 803"
      },
      {
        solutionsNeeded: 2,
        runes: [
          { text: "Between 200 and 400", test: (n) => n > 200 && n < 400 },
          { text: "Ends in 5", test: (n) => n % 10 === 5 },
          { text: "Tens digit > 4", test: (n) => Math.floor((n % 100) / 10) > 4 }
        ],
        example: "255 and 385"
      },
      {
        solutionsNeeded: 1,
        runes: [
          { text: "Between 500 and 600", test: (n) => n > 500 && n < 600 },
          { text: "Digits add to 10", test: (n) => Math.floor(n / 100) + Math.floor((n % 100) / 10) + (n % 10) === 10 },
          { text: "EVEN number", test: (n) => n % 2 === 0 }
        ],
        example: "532 or 514"
      },
      {
        solutionsNeeded: 2,
        runes: [
          { text: "Less than 300", test: (n) => n >= 100 && n < 300 },
          { text: "EVEN number", test: (n) => n % 2 === 0 },
          { text: "Ones digit > 5", test: (n) => (n % 10) > 5 }
        ],
        example: "126 and 248"
      },
      {
        solutionsNeeded: 2,
        runes: [
          { text: "Greater than 800", test: (n) => n > 800 },
          { text: "Tens = Ones", test: (n) => Math.floor((n % 100) / 10) === (n % 10) },
          { text: "ODD number", test: (n) => n % 2 === 1 }
        ],
        example: "833 and 955"
      }
    ];
    const bp = bossPuzzles[(idx || 0) % bossPuzzles.length];

    return {
      sig: "w2-l8-boss-" + idx,
      badge: "Boss: Pip the Owl 🦉",
      prompt: bp.solutionsNeeded > 1
        ? "Build 2 DIFFERENT numbers that light all 3 runes!"
        : "Build a number that lights all 3 runes!",
      spoken: bp.solutionsNeeded > 1
        ? "Build two different numbers that light all three runes!"
        : "Build a number that lights all three runes!",
      interactionType: "custom",
      runes: bp.runes,
      solutionsNeeded: bp.solutionsNeeded,
      answer: bp.example,
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "Boss: Pip's Rune Observatory!",
        line: "Hoot! Build numbers with your 3D blocks until ALL THREE glowing runes turn green — and see if you can find MORE than one key!",
        spoken: "Hoot! Build numbers with your blocks until all three runes turn green! Can you find more than one key?",
        cta: "Challenge Pip! 🦉"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Open-Ended Math Power!",
        text: "Great mathematicians love problems with MANY right answers — like " + bp.example + "!",
        spoken: "Great mathematicians love problems with many right answers!"
      } : null,
      hints: [
        "Fix Rune 1 first using Hundreds: " + bp.runes[0].text + ".",
        "Next satisfy Rune 2 and Rune 3 by adjusting Tens and Ones!",
        "Try a number like " + bp.example + "."
      ],
      mount: (stage, q, api) => W2.mountPipBossVault(stage, q, api)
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

  const notebook = { 1: "closed", 2: "closed", 3: "closed", 4: "closed", 5: "open", 6: "closed", 7: "closed", 8: "open" };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.number_builder = { id: "number_builder", genLevel, notebook };
})(window);
