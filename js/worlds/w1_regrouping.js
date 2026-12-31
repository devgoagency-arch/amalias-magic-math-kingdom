/* World 1: Crystal Tower — 20X Reference World (8 Distinct CPA Levels + Friendly Boss, Zero Pick-1-of-4) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;
  const W1 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w1) || {};

  // ---- LEVEL 1: TOWER MAGIC BOARD (Add 3-digit numbers with regrouping + estimation rounds) ----
  function genL1(diff, idx) {
    const use3 = idx === 0 || idx === 3;
    const addends = use3
      ? [H.randInt(180, 310), H.randInt(140, 260), H.randInt(110, 220)]
      : [H.randInt(245, 568), H.randInt(165, 389)];
    const ans = addends.reduce((s, n) => s + n, 0);
    const askEst = idx === 2 || idx === 5;
    const pivot = Math.round(ans / 100) * 100 + (idx === 2 ? -50 : 50);

    return {
      sig: "w1-l1-" + addends.join("+"),
      badge: "Tower Magic Board 🏰",
      prompt: "Combine the crystal chests to find " + addends.join(" + ") + "!",
      spoken: "Combine the crystal chests to find " + addends.join(" plus ") + ".",
      interactionType: "custom",
      addends,
      askEstimate: askEst,
      estimatePivot: pivot,
      answer: String(ans),
      storyOpener: idx === 0 ? {
        artIcon: "crystal",
        title: "Light Up Crystal Tower!",
        line: "The tower floors are dark! Combine the crystal chests — every 10 loose crystals bundle into a bag of 10!",
        spoken: "The tower floors are dark! Combine the crystal chests. Every ten loose crystals bundle into a bag of ten!",
        cta: "Light the Tower! ✨"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "How Pip added them too!",
        text: "Add Hundreds first (" + addends.map((n) => Math.floor(n / 100) * 100).join(" + ") + "), then Tens, then Ones!",
        spoken: "Pip added the hundreds first, then the tens, then the ones!"
      } : null,
      hints: [
        "Tap every crystal chest to put it into the Tower Core!",
        "Watch 10 loose crystals bundle into 1 bag of 10.",
        "Add the Hundreds, Tens, and Ones to get " + ans + "."
      ],
      mount: (stage, q, api) => W1.mountTowerCombiner(stage, q, api)
    };
  }

  // ---- LEVEL 2: ERROR DETECTIVE (Clover's Homework with Borrowing Across Zeros) ----
  function genL2(diff, idx) {
    const bank = [
      { a: 803, b: 412, badCol: "T", badColName: "Tens", wrongAns: 491 },
      { a: 504, b: 238, badCol: "O", badColName: "Ones", wrongAns: 334 },
      { a: 702, b: 356, badCol: "T", badColName: "Tens", wrongAns: 456 },
      { a: 620, b: 275, badCol: "O", badColName: "Ones", wrongAns: 455 },
      { a: 905, b: 468, badCol: "T", badColName: "Tens", wrongAns: 547 },
      { a: 413, b: 187, badCol: "H", badColName: "Hundreds", wrongAns: 326 }
    ];
    const item = bank[(idx || 0) % bank.length];
    const rightAns = item.a - item.b;

    return {
      sig: "w1-l2-" + item.a + "-" + item.b,
      badge: "Error Detective 🔍",
      prompt: "Find Clover's mistake in " + item.a + " − " + item.b + " and fix it!",
      spoken: "Clover made a mistake in " + item.a + " minus " + item.b + ". Tap the wrong column and fix it!",
      interactionType: "custom",
      a: item.a,
      b: item.b,
      badCol: item.badCol,
      badColName: item.badColName,
      wrongAns: item.wrongAns,
      rightAns,
      answer: String(rightAns),
      storyOpener: idx === 0 ? {
        artIcon: "bunny",
        title: "Help Clover Check Homework!",
        line: "Clover subtracted " + item.a + " minus " + item.b + " and got " + item.wrongAns + ". Can you spot the wrong column?",
        spoken: "Clover subtracted " + item.a + " minus " + item.b + " and got " + item.wrongAns + ". Can you spot the wrong column?",
        cta: "Be a Detective! 🔍"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Check Trick!",
        text: "Check subtraction by adding back: " + rightAns + " + " + item.b + " = " + item.a + "!",
        spoken: "You can always check subtraction by adding back: " + rightAns + " plus " + item.b + " equals " + item.a + "!"
      } : null,
      hints: [
        "Look closely at the " + item.badColName + " column — did Clover forget to borrow?",
        "Tap the " + item.badColName + " column, then unpack a chest or bag to regroup!",
        item.a + " − " + item.b + " = " + rightAns + "."
      ],
      mount: (stage, q, api) => W1.mountCloverDetective(stage, q, api)
    };
  }

  // ---- LEVEL 3: PACK & UNPACK GIFTS (DragonBox Big Numbers Style Base-10) ----
  function genL3(diff, idx) {
    const scenarios = [
      { start: 564, delta: 8,   op: "+", item: "pencil",  name: "pencils" },
      { start: 403, delta: 17,  op: "-", item: "crystal", name: "crystals" },
      { start: 395, delta: 15,  op: "+", item: "star",    name: "stars" },
      { start: 602, delta: 28,  op: "-", item: "flower",  name: "flowers" },
      { start: 287, delta: 26,  op: "+", item: "cupcake", name: "cupcakes" },
      { start: 510, delta: 34,  op: "-", item: "crystal", name: "crystals" }
    ];
    const s = scenarios[(idx || 0) % scenarios.length];
    const target = s.op === "+" ? s.start + s.delta : s.start - s.delta;

    return {
      sig: "w1-l3-" + s.start + s.op + s.delta,
      badge: "Pack & Unpack Gifts 🎁",
      prompt: s.op === "+"
        ? "We have " + s.start + " " + s.name + ". Pack " + s.delta + " more! Watch 10 bundle into 1 ten!"
        : "We have " + s.start + " " + s.name + ". Unpack to take away " + s.delta + "!",
      spoken: s.op === "+"
        ? "We have " + s.start + " " + s.name + ". Pack " + s.delta + " more!"
        : "We have " + s.start + " " + s.name + ". Unpack to take away " + s.delta + "!",
      interactionType: "custom",
      answer: String(target),
      storyOpener: idx === 0 ? {
        artIcon: "box",
        title: "Kingdom Party Gift Packer!",
        line: "Every 10 loose gifts tie into a pack of 10! And you can tap any chest or bag to unpack it!",
        spoken: "Every ten loose gifts tie into a pack of ten! And you can tap any chest or bag to unpack it!",
        cta: "Start Packing! 🎁"
      } : null,
      hints: [
        s.op === "+" ? "Tap +1 or +10 to add " + s.delta + " more!" : "Tap a chest or bag to unpack it, then tap −1 or −10!",
        "Watch the live equation at the top update as you pack or unpack!",
        "Your goal total is " + target + "."
      ],
      mount: (stage, q, api) => W.mountBaseTenReal(stage, {
        startH: Math.floor(s.start / 100),
        startT: Math.floor((s.start % 100) / 10),
        startU: s.start % 10,
        target,
        item: s.item,
        cta: "Check Gift Total ✓",
        successMsg: "Packed to perfection! " + s.start + " " + s.op + " " + s.delta + " = " + target + "!"
      }, api)
    };
  }

  // ---- LEVEL 4: STORY BAR BUILDER (HERO LEVEL — 393 Crystals First!) ----
  function genL4(diff, idx) {
    const stories = [
      { whole: 393, partA: 337, item: "crystal",    itemName: "Crystals",     boxALabel: "Blue Box",    boxBLabel: "Pink Box",     hero: true },
      { whole: 425, partA: 268, item: "flower",     itemName: "Flowers",      boxALabel: "Garden Pot",  boxBLabel: "Fairy Vase" },
      { whole: 512, partA: 347, item: "strawberry", itemName: "Strawberries", boxALabel: "Red Basket",  boxBLabel: "Picnic Bowl" },
      { whole: 604, partA: 259, item: "book",       itemName: "Magic Books",  boxALabel: "Top Shelf",   boxBLabel: "Bottom Shelf" },
      { whole: 481, partA: 196, item: "star",       itemName: "Glowing Stars",boxALabel: "Moon Jar",    boxBLabel: "Sun Jar" },
      { whole: 700, partA: 438, item: "cupcake",    itemName: "Cupcakes",     boxALabel: "Party Tray",  boxBLabel: "Kitchen Tray" }
    ];
    const st = stories[(idx || 0) % stories.length];
    const partB = st.whole - st.partA;

    return {
      sig: "w1-l4-" + st.whole + "-" + st.partA,
      badge: "Story Bar Builder 💎",
      prompt: "Amalia has " + st.whole + " " + st.itemName.toLowerCase() + ". " + st.partA + " go in the " + st.boxALabel + ". How many go in the " + st.boxBLabel + "?",
      spoken: "Amalia has " + st.whole + " " + st.itemName.toLowerCase() + ". " + st.partA + " go in the " + st.boxALabel + ". How many go in the " + st.boxBLabel + "?",
      interactionType: "custom",
      whole: st.whole,
      partA: st.partA,
      item: st.item,
      itemName: st.itemName,
      boxALabel: st.boxALabel,
      boxBLabel: st.boxBLabel,
      answer: String(partB),
      storyOpener: idx === 0 ? {
        artIcon: "crystal",
        title: "Amalia's 393 Crystals!",
        line: "Amalia has 3 chests, 9 bags, and 3 loose crystals — 393 in all! Put 337 in the Blue Box to see what stays for the Pink Box!",
        spoken: "Amalia has three chests, nine bags, and three loose crystals, three hundred ninety three in all! Put three hundred thirty seven in the Blue Box to see what stays for the Pink Box!",
        cta: "Sort the Crystals! 💎"
      } : null,
      strategyCompare: {
        artIcon: "owl",
        title: "Pip's Count-Up Trick!",
        text: "Start at " + st.partA + " and jump up to " + st.whole + ": the jump is " + partB + "!",
        spoken: "Pip counted up from " + st.partA + " to " + st.whole + " and got " + partB + "!"
      },
      hints: [
        "Tap chests of 100 and bags of 10 to fill the " + st.boxALabel + " up to " + st.partA + ".",
        "Need loose ones? Tap Open 1 Bag to turn 10 into 10 loose ones!",
        "Subtract the part from the whole: " + st.whole + " − " + st.partA + " = " + partB + "."
      ],
      mount: (stage, q, api) => W1.mountStoryBarCPA(stage, q, api)
    };
  }

  // ---- LEVEL 5: TWO SMART PATHS (Japanese Make-a-Hundred Mental Math + Neriage) ----
  function genL5(diff, idx) {
    const pairs = [
      { a: 498, b: 67, need: 2 },
      { a: 396, b: 48, need: 4 },
      { a: 299, b: 85, need: 1 },
      { a: 597, b: 56, need: 3 },
      { a: 195, b: 78, need: 5 },
      { a: 698, b: 145, need: 2 }
    ];
    const p = pairs[(idx || 0) % pairs.length];
    const ans = p.a + p.b;

    return {
      sig: "w1-l5-" + p.a + "+" + p.b,
      badge: "Two Smart Paths 🛤️",
      prompt: "Move crystals to turn " + p.a + " into " + (p.a + p.need) + ", then find " + p.a + " + " + p.b + "!",
      spoken: "Move crystals to turn " + p.a + " into " + (p.a + p.need) + ", then find " + p.a + " plus " + p.b + "!",
      interactionType: "custom",
      a: p.a,
      b: p.b,
      needToRound: p.need,
      answer: String(ans),
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "Two Smart Paths!",
        line: "498 is SO close to 500! Move 2 crystals from 67 over to 498 to make adding super fast!",
        spoken: "Four hundred ninety eight is so close to five hundred! Move two crystals from sixty seven over to four hundred ninety eight!",
        cta: "Try Smart Path! ✨"
      } : null,
      strategyCompare: {
        artIcon: "fox",
        title: "Sunny's Second Path!",
        text: "Sunny added tens then ones: " + p.a + " + " + (Math.floor(p.b / 10) * 10) + " + " + (p.b % 10) + " = " + ans + ". Which path felt faster?",
        spoken: "Sunny added the tens first and then the ones to get " + ans + ". Which path felt faster to you?"
      },
      hints: [
        "Tap Move 1 Crystal until " + p.a + " becomes " + (p.a + p.need) + "!",
        "Now add " + (p.a + p.need) + " + " + (p.b - p.need) + ".",
        "The total is " + ans + "."
      ],
      mount: (stage, q, api) => W1.mountSmartPaths(stage, q, api)
    };
  }

  // ---- LEVEL 6: PORTAL CHAIN (Swiss Inverse Function Machines) ----
  function genL6(diff, idx) {
    const chains = [
      { start: 210, op1: { sign: "+", val: 120 }, op2: { sign: "-", val: 45 } },
      { start: 340, op1: { sign: "-", val: 80 },  op2: { sign: "+", val: 65 } },
      { start: 185, op1: { sign: "+", val: 150 }, op2: { sign: "-", val: 35 } },
      { start: 420, op1: { sign: "-", val: 110 }, op2: { sign: "+", val: 90 } },
      { start: 275, op1: { sign: "+", val: 125 }, op2: { sign: "-", val: 60 } },
      { start: 500, op1: { sign: "-", val: 140 }, op2: { sign: "+", val: 55 } }
    ];
    const c = chains[(idx || 0) % chains.length];
    const mid = c.op1.sign === "+" ? c.start + c.op1.val : c.start - c.op1.val;
    const end = c.op2.sign === "+" ? mid + c.op2.val : mid - c.op2.val;

    return {
      sig: "w1-l6-" + c.start + "-" + end,
      badge: "Portal Chain 🌀",
      prompt: "Flip each portal backwards from " + end + " to find the starting crystals!",
      spoken: "Flip each portal backwards from " + end + " to find how many crystals started!",
      interactionType: "custom",
      start: c.start,
      mid,
      end,
      op1: c.op1,
      op2: c.op2,
      answer: String(c.start),
      storyOpener: idx === 0 ? {
        artIcon: "crystal",
        title: "The Magic Portal Maze!",
        line: "Crystals flew through two portals and came out as " + end + "! Tap each portal to reverse its spell!",
        spoken: "Crystals flew through two portals and came out as " + end + "! Tap each portal to reverse its spell!",
        cta: "Flip the Portals! 🌀"
      } : null,
      hints: [
        "Start at the End (" + end + ") and tap Portal 2 to flip + and −!",
        "Undo Portal 2 to find the Middle number (" + mid + "), then flip Portal 1!",
        "The starting number of crystals is " + c.start + "."
      ],
      mount: (stage, q, api) => W1.mountPortalChain(stage, q, api)
    };
  }

  // ---- LEVEL 7: TWO-STEP KINGDOM TALE (Royal Library Two-Step Problem) ----
  function genL7(diff, idx) {
    const tales = [
      { a: 164, b: 168, c: 88,  item: "book",    thing: "books" },
      { a: 235, b: 145, c: 92,  item: "crystal", thing: "crystals" },
      { a: 190, b: 175, c: 115, item: "flower",  thing: "flowers" },
      { a: 248, b: 162, c: 130, item: "cupcake", thing: "cupcakes" },
      { a: 315, b: 125, c: 148, item: "star",    thing: "stars" },
      { a: 276, b: 184, c: 155, item: "book",    thing: "books" }
    ];
    const t = tales[(idx || 0) % tales.length];
    const mid = t.a + t.b;
    const ans = mid - t.c;

    return {
      sig: "w1-l7-" + t.a + "+" + t.b + "-" + t.c,
      badge: "Two-Step Tale 📚",
      prompt: "The Royal Library has " + t.a + " " + t.thing + ". " + t.b + " arrive, then fairies borrow " + t.c + "!",
      spoken: "The Royal Library has " + t.a + " " + t.thing + ". " + t.b + " arrive, then fairies borrow " + t.c + "!",
      interactionType: "custom",
      a: t.a,
      b: t.b,
      c: t.c,
      mid,
      ans,
      item: t.item,
      answer: String(ans),
      storyOpener: idx === 0 ? {
        artIcon: "book",
        title: "The Royal Library Tale!",
        line: "First open the delivery crate to see the new total, then count how many books stay after the fairies borrow!",
        spoken: "First open the delivery crate to see the new total, then count how many books stay after the fairies borrow!",
        cta: "Open the Library! 📚"
      } : null,
      hints: [
        "Tap the delivery crate first, then add " + t.a + " + " + t.b + ".",
        "After Step 1 (" + mid + "), subtract the " + t.c + " that fairies borrowed!",
        mid + " − " + t.c + " = " + ans + "."
      ],
      mount: (stage, q, api) => W1.mountTwoStepLibrary(stage, q, api)
    };
  }

  // ---- LEVEL 8 BOSS: CRYSTAL GUARDIAN (Broken Bridge to 1,000 + Second-Way Rounds) ----
  function genL8(diff, idx) {
    const sets = [
      { stones: [450, 320, 230, 550, 180, 150], secondWay: false },
      { stones: [600, 250, 150, 400, 350, 200], secondWay: false },
      { stones: [500, 300, 200, 450, 350, 150], secondWay: true, forbid: "200+300+500" },
      { stones: [380, 420, 200, 620, 180, 100], secondWay: false },
      { stones: [275, 325, 400, 525, 175, 300], secondWay: false },
      { stones: [400, 350, 250, 600, 300, 100], secondWay: true, forbid: "100+300+600" }
    ];
    const s = sets[(idx || 0) % sets.length];

    return {
      sig: "w1-l8-" + idx + "-" + s.stones.join(","),
      badge: "Boss: Crystal Guardian 👑",
      prompt: s.secondWay
        ? "Find a DIFFERENT way to build the Crystal Bridge to exactly 1,000!"
        : "Place crystal stones to build the Crystal Bridge to exactly 1,000!",
      spoken: s.secondWay
        ? "Find a different way to build the Crystal Bridge to exactly one thousand!"
        : "Place crystal stones to build the Crystal Bridge to exactly one thousand!",
      interactionType: "custom",
      target: 1000,
      stones: s.stones,
      forbidCombo: s.forbid || null,
      answer: "1000",
      storyOpener: idx === 0 ? {
        artIcon: "dragon",
        title: "Boss: Crystal Guardian!",
        line: "The Crystal Bridge is broken! Snap crystal stones together to make EXACTLY 1,000 and cross the canyon!",
        spoken: "The Crystal Bridge is broken! Snap crystal stones together to make exactly one thousand and cross the canyon!",
        cta: "Rebuild the Bridge! 🌉"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's 1,000 Shortcut!",
        text: "Look for partners that make 100 first (like 20 + 80 or 50 + 50), then add the hundreds to reach 1,000!",
        spoken: "Look for partners that make one hundred first, then add the hundreds to reach one thousand!"
      } : null,
      hints: [
        "Watch the bridge meter at the top — stop right at 1,000!",
        "Try pairing stones whose tens add up to 100 (like 320 + 180 = 500)!",
        "Tap any placed stone to take it back off the bridge."
      ],
      mount: (stage, q, api) => W1.mountGuardianBridge(stage, q, api)
    };
  }

  function genLevel(level, diff, idx) {
    const pIdx = typeof idx === "number" ? idx : 0;
    switch (Number(level)) {
      case 1: return genL1(diff, pIdx);
      case 2: return genL2(diff, pIdx);
      case 3: return genL3(diff, pIdx);
      case 4: return genL4(diff, pIdx);
      case 5: return genL5(diff, pIdx);
      case 6: return genL6(diff, pIdx);
      case 7: return genL7(diff, pIdx);
      case 8: return genL8(diff, pIdx);
      default: return genL1(diff, pIdx);
    }
  }

  // Magic Notebook open by default on calculation levels; closed on direct-manipulation levels (L3, L8)
  const notebook = { 1: "open", 2: "open", 3: "closed", 4: "open", 5: "open", 6: "open", 7: "open", 8: "closed" };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.regrouping = { id: "regrouping", genLevel, notebook };
})(window);
