/* World 5: Starlight Clock (clock_stories) — 20X Redesign (8 Distinct Time & Calendar Levels + Schedule Boss) */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W5 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w5) || {};

  function timeWords(h, m) {
    if (m === 0) return h + " o'clock";
    if (m === 15) return "quarter past " + h;
    if (m === 30) return "half past " + h;
    if (m === 45) return "quarter to " + ((h % 12) + 1);
    return h + ":" + String(m).padStart(2, "0");
  }

  // ---- LEVEL 1: SPIN THE CLOCK HANDS (Coupled Day/Night Analog Clock) ----
  function genL1(diff, idx) {
    const i = idx || 0;
    const bank = [
      { targetH: 3, targetM: 15, startH: 3, startM: 0, isNight: false },
      { targetH: 7, targetM: 30, startH: 7, startM: 0, isNight: true },
      { targetH: 4, targetM: 45, startH: 4, startM: 15, isNight: false, fixPip: true }, // Fix Pip!
      { targetH: 9, targetM: 20, startH: 9, startM: 0, isNight: false },
      { targetH: 6, targetM: 40, startH: 6, startM: 15, isNight: true },
      { targetH: 7, targetM: 45, startH: 7, startM: 0, isNight: true, hideDigital: true } // Hidden digital!
    ];
    const b = bank[i % bank.length];
    const phrase = timeWords(b.targetH, b.targetM);
    return {
      sig: "w5-l1-" + b.targetH + "-" + b.targetM + "-" + i,
      badge: "Spin the Clock Hands 🕰️",
      prompt: b.fixPip
        ? "Pip set 4:15 instead of " + phrase + "! Fix the clock hands!"
        : "Spin the pink minute hand to show " + phrase + "!",
      spoken: b.fixPip
        ? "Pip made a mistake! Spin the hands to show " + phrase + "!"
        : "Spin the pink minute hand to show " + phrase + "!",
      interactionType: "custom",
      targetH: b.targetH,
      targetM: b.targetM,
      startH: b.startH,
      startM: b.startM,
      isNight: b.isNight,
      hideDigital: Boolean(b.hideDigital),
      answer: b.targetH + ":" + String(b.targetM).padStart(2, "0"),
      storyOpener: i === 0 ? {
        artIcon: "owl",
        title: "Wake Up Starlight Clock!",
        line: "Watch the hour hand glide smoothly as you spin the pink minute hand around the clock!",
        spoken: "Watch the hour hand glide smoothly as you spin the pink minute hand!",
        cta: "Spin the Clock! 🕰️"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Quarter-To Secret!",
        text: "At quarter to 8 (7:45), the minute hand is at 9 and the hour hand is almost at 8 — not past 8 yet!",
        spoken: "At quarter to eight, the minute hand points to nine and the hour hand is almost at eight!"
      } : null,
      hints: [
        "Drag the glowing pink knob around the clock face.",
        "Each number around the clock is 5 minutes.",
        "Set the clock to " + b.targetH + ":" + String(b.targetM).padStart(2, "0") + "."
      ],
      mount: (stage, q, api) => W5.mountCoupledSkyClock(stage, q, api)
    };
  }

  // ---- LEVEL 2: COUNT BY 5S AROUND (Tap 1..12 Rim + Exact Minute Detective) ----
  function genL2(diff, idx) {
    const i = idx || 0;
    const bank = [
      { hour: 2, targetStep: 4, extraMins: 0 }, // :20
      { hour: 5, targetStep: 7, extraMins: 0 }, // :35
      { hour: 8, targetStep: 9, extraMins: 0 }, // :45
      { hour: 3, targetStep: 5, extraMins: 2 }, // :27 exact!
      { hour: 6, targetStep: 10, extraMins: 0 }, // :50
      { hour: 9, targetStep: 7, extraMins: 3 }  // :38 exact!
    ];
    const b = bank[i % bank.length];
    const totalM = b.targetStep * 5 + b.extraMins;
    return {
      sig: "w5-l2-" + b.hour + "-" + totalM,
      badge: "Count by 5s Around ⭐",
      prompt: b.extraMins > 0
        ? "Tap by 5s to the pink star (" + b.targetStep + "), then add +" + b.extraMins + " tiny minutes!"
        : "Tap 1, 2, 3 around the clock by 5s to reach the pink star at " + b.targetStep + "!",
      spoken: b.extraMins > 0
        ? "Count by fives to the pink star, then add " + b.extraMins + " more minutes!"
        : "Tap around the clock counting by fives to the pink star!",
      interactionType: "custom",
      hour: b.hour,
      targetStep: b.targetStep,
      extraMins: b.extraMins,
      answer: String(totalM),
      storyOpener: i === 0 ? {
        artIcon: "star",
        title: "Light the Starlight Rim!",
        line: "Every number on the clock hides 5 minutes! Tap them in order to hear Pip count by 5s!",
        spoken: "Every number on the clock hides five minutes! Tap them in order to count by fives!",
        cta: "Count by 5s! ⭐"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Half-Hour Shortcut!",
        text: "6 is always 30 minutes! So to find 7, just do 30 + 5 = 35!",
        spoken: "Six is always thirty minutes! So seven is thirty plus five, thirty-five!"
      } : null,
      hints: [
        "Start by tapping 1, then 2, then 3 in order.",
        "Each jump adds 5 minutes around the clock.",
        b.targetStep + " jumps of 5 is " + (b.targetStep * 5) + (b.extraMins ? " plus " + b.extraMins + " = " + totalM : "") + " minutes!"
      ],
      mount: (stage, q, api) => W5.mountClockCount5s(stage, q, api)
    };
  }

  // ---- LEVEL 3: CLOCK MEMORY MATCH (Analog Clock <-> Illustrated Daily Scene) ----
  function genL3(diff, idx) {
    const i = idx || 0;
    const allSets = [
      [
        { h: 7, m: 30, title: "Breakfast", icon: "cupcake" },
        { h: 12, m: 15, title: "Lunch", icon: "apple" },
        { h: 8, m: 45, title: "Bedtime", icon: "star" }
      ],
      [
        { h: 8, m: 0, title: "School", icon: "book" },
        { h: 3, m: 30, title: "Garden", icon: "flower" },
        { h: 6, m: 15, title: "Dinner", icon: "strawberry" }
      ],
      [
        { h: 9, m: 15, title: "Art Class", icon: "pencil" },
        { h: 2, m: 45, title: "Park", icon: "butterfly" },
        { h: 7, m: 0, title: "Storytime", icon: "owl" }
      ]
    ];
    const pairs = allSets[i % allSets.length];
    return {
      sig: "w5-l3-mem-" + i,
      badge: "Clock Memory Match 🃏",
      prompt: "Flip two cards to match every analog clock with its daily scene!",
      spoken: "Flip two cards to match every analog clock with its daily scene!",
      interactionType: "custom",
      pairs,
      answer: String(pairs.length),
      storyOpener: i === 0 ? {
        artIcon: "owl",
        title: "Starlight Memory Table!",
        line: "Match each analog clock to the right activity card — look closely at the short hour hand!",
        spoken: "Match each analog clock to the right activity card!",
        cta: "Flip Cards! 🃏"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Fast Clock Check!",
        text: "Read the short hour hand first, then count by 5s to the long pink minute hand!",
        spoken: "Read the short hour hand first, then count by fives to the pink minute hand!"
      } : null,
      hints: [
        "Look at the short purple hand for the hour.",
        "Remember: 3 is :15, 6 is :30, and 9 is :45!",
        "Match all " + pairs.length + " clock-and-scene pairs!"
      ],
      mount: (stage, q, api) => W5.mountClockMemoryMatch(stage, q, api)
    };
  }

  // ---- LEVEL 4: MAGIC TRAIN JOURNEY (Elapsed-Time Illustrated Track) ----
  function genL4(diff, idx) {
    const i = idx || 0;
    const bank = [
      { startH: 2, startM: 0, dur: 35, mode: "find_end" },
      { startH: 3, startM: 15, dur: 45, mode: "find_end" },
      { startH: 4, startM: 20, dur: 35, mode: "find_elapsed" }, // Measure elapsed!
      { startH: 1, startM: 30, dur: 75, mode: "find_end" },     // Over 1 hour!
      { startH: 5, startM: 10, dur: 50, mode: "find_elapsed" }, // Bridge to next hour!
      { startH: 2, startM: 45, dur: 80, mode: "find_end" }      // 1 hr 20 min!
    ];
    const b = bank[i % bank.length];
    const startTotal = b.startH * 60 + b.startM;
    const endTotal = startTotal + b.dur;
    const endH = Math.floor(endTotal / 60) % 12 || 12;
    const endM = endTotal % 60;
    const startStr = b.startH + ":" + String(b.startM).padStart(2, "0");
    const endStr = endH + ":" + String(endM).padStart(2, "0");
    return {
      sig: "w5-l4-" + startTotal + "-" + b.dur,
      badge: "Magic Train Journey 🚂",
      prompt: b.mode === "find_elapsed"
        ? "Train leaves at " + startStr + " and arrives at " + endStr + "! Hop the train to measure the trip!"
        : "Train leaves at " + startStr + " for a " + b.dur + "-minute ride! Hop along the track!",
      spoken: b.mode === "find_elapsed"
        ? "Hop the train from " + startStr + " to " + endStr + " to measure the trip!"
        : "The train leaves at " + startStr + " for a " + b.dur + " minute ride! Hop along the track!",
      interactionType: "custom",
      startTotalMins: startTotal,
      durationMins: b.dur,
      mode: b.mode,
      answer: endStr,
      storyOpener: i === 0 ? {
        artIcon: "train-car",
        title: "All Aboard Starlight Express!",
        line: "Use +1 hour, +15 min, and +5 min jumps to roll the magic train to the right station!",
        spoken: "Use hour and minute jumps to roll the magic train to the right station!",
        cta: "Start Train! 🚂"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Big-Jump First Trick!",
        text: "Jump the biggest chunk first (+1 hr or +15 min), then finish with +5 min hops!",
        spoken: "Jump the biggest chunk first, then finish with five-minute hops!"
      } : null,
      hints: [
        "Tap +15 min or +1 hr to make big jumps forward.",
        "Watch the Train Time and Elapsed Jump boxes update together.",
        "Target arrival time is " + endStr + " (+" + b.dur + " min)."
      ],
      mount: (stage, q, api) => W5.mountMagicTrainTimeline(stage, q, api)
    };
  }

  // ---- LEVEL 5: MY DAY TIMELINE (Order Morning->Night + Calculate Duration) ----
  function genL5(diff, idx) {
    const i = idx || 0;
    const days = [
      {
        events: [
          { id: "e1", title: "Wake Up", timeTxt: "7:00 AM", mins: 420, icon: "bird" },
          { id: "e2", title: "Breakfast", timeTxt: "7:35 AM", mins: 455, icon: "cupcake" },
          { id: "e3", title: "Park Play", timeTxt: "3:30 PM", mins: 930, icon: "butterfly" },
          { id: "e4", title: "Bedtime", timeTxt: "8:15 PM", mins: 1215, icon: "star" }
        ],
        askDurIdx: [0, 1] // 35 min
      },
      {
        events: [
          { id: "e1", title: "School Bus", timeTxt: "7:45 AM", mins: 465, icon: "train-car" },
          { id: "e2", title: "Math Class", timeTxt: "8:30 AM", mins: 510, icon: "book" },
          { id: "e3", title: "Soccer", timeTxt: "4:00 PM", mins: 960, icon: "balloon" },
          { id: "e4", title: "Storytime", timeTxt: "8:00 PM", mins: 1200, icon: "owl" }
        ],
        askDurIdx: [0, 1] // 45 min
      },
      {
        events: [
          { id: "e1", title: "Morning Yoga", timeTxt: "7:15 AM", mins: 435, icon: "flower" },
          { id: "e2", title: "Lunchbox", timeTxt: "12:15 PM", mins: 735, icon: "apple" },
          { id: "e3", title: "Art Club", timeTxt: "3:20 PM", mins: 920, icon: "pencil" },
          { id: "e4", title: "Dinner", timeTxt: "4:10 PM", mins: 970, icon: "strawberry" }
        ],
        askDurIdx: [2, 3] // 50 min
      }
    ];
    const d = days[i % days.length];
    return {
      sig: "w5-l5-day-" + i,
      badge: "My Day Timeline 🌅",
      prompt: "Put the 4 scenes in order from Morning to Night, then find the duration!",
      spoken: "Put the four scenes in order from morning to night, then find how many minutes between them!",
      interactionType: "custom",
      events: d.events,
      askDurIdx: d.askDurIdx,
      answer: String(d.events[d.askDurIdx[1]].mins - d.events[d.askDurIdx[0]].mins),
      storyOpener: i === 0 ? {
        artIcon: "bird",
        title: "Build Amalia's Day!",
        line: "Sort the illustrated scenes from Sunrise to Starry Night, then measure how long an activity takes!",
        spoken: "Sort the illustrated scenes from sunrise to starry night!",
        cta: "Plan My Day! 🌅"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "AM vs PM Clue!",
        text: "AM is Morning (before noon 12:00), and PM is Afternoon & Night!",
        spoken: "A M is morning before noon, and P M is afternoon and night!"
      } : null,
      hints: [
        "Tap a scene card, then tap its Morning, Midday, Afternoon, or Night box.",
        "AM times come before PM times!",
        "After ordering, count the minutes between the two highlighted events."
      ],
      mount: (stage, q, api) => W5.mountMyDayTimeline(stage, q, api)
    };
  }

  // ---- LEVEL 6: MAGIC CALENDAR (+7 Week Column Jumps & Counting Days) ----
  function genL6(diff, idx) {
    const i = idx || 0;
    const bank = [
      { month: "May", daysInMonth: 31, startDow: 5, startDay: 4, targetDay: 18, mode: "hop_date", prompt: "Today is May 4. Hop +7 to find the date 2 weeks later!" },
      { month: "June", daysInMonth: 30, startDow: 1, startDay: 3, targetDay: 24, mode: "hop_date", prompt: "Today is June 3. Hop +7 to find the date 3 weeks later!" },
      { month: "May", daysInMonth: 31, startDow: 5, startDay: 6, targetDay: 22, mode: "count_days", prompt: "How many days from May 6 to the Star Festival on May 22?" },
      { month: "October", daysInMonth: 31, startDow: 4, startDay: 5, targetDay: 21, mode: "hop_date", prompt: "Start on October 5. Jump 2 weeks and 2 days later!" },
      { month: "June", daysInMonth: 30, startDow: 1, startDay: 8, targetDay: 26, mode: "count_days", prompt: "How many days from June 8 to the Unicorn Fair on June 26?" },
      { month: "May", daysInMonth: 31, startDow: 5, startDay: 5, targetDay: 29, mode: "count_days", prompt: "How many days from May 5 to the Grand Party on May 29?" }
    ];
    const b = bank[i % bank.length];
    return {
      sig: "w5-l6-" + b.month + "-" + b.startDay + "-" + b.targetDay,
      badge: "Magic Calendar 📅",
      prompt: b.prompt,
      spoken: b.prompt,
      interactionType: "custom",
      month: b.month,
      daysInMonth: b.daysInMonth,
      startDow: b.startDow,
      startDay: b.startDay,
      targetDay: b.targetDay,
      mode: b.mode,
      answer: String(b.mode === "hop_date" ? b.targetDay : (b.targetDay - b.startDay)),
      storyOpener: i === 0 ? {
        artIcon: "star",
        title: "Mark the Magic Calendar!",
        line: "Every jump straight down a calendar column is +7 days — one full week!",
        spoken: "Every jump straight down a calendar column is plus seven days, one full week!",
        cta: "Open Calendar! 📅"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Column Shortcut!",
        text: "To count from 6 to 22: hop down two weeks (+14 to 20), then +2 days to 22! Total: 16 days!",
        spoken: "Hop down full weeks by seven first, then count the extra days!"
      } : null,
      hints: [
        "Tap +7 (1 Wk) to hop straight down the same day of the week!",
        "Use +1 Day for extra days beyond full weeks.",
        b.mode === "hop_date" ? "Land on " + b.month + " " + b.targetDay + "." : "The gap is " + (b.targetDay - b.startDay) + " days."
      ],
      mount: (stage, q, api) => W5.mountMagicCalendar(stage, q, api)
    };
  }

  // ---- LEVEL 7: CLOCK STORY SOLVER (Duration Bar + Cross-Hour + Work Backwards) ----
  function genL7(diff, idx) {
    const i = idx || 0;
    const bank = [
      { startM: 4 * 60 + 20, durM: 35, mode: "find_end", icon: "flower", storyLine: "Amalia starts painting at 4:20 and paints for 35 minutes. When does she finish?" },
      { startM: 2 * 60 + 40, durM: 30, mode: "find_end", icon: "cupcake", storyLine: "Baking starts at 2:40 and takes 30 minutes. What time are the cupcakes ready?" },
      { startM: 4 * 60 + 45, durM: 35, mode: "find_end", icon: "star", storyLine: "Stargazing starts at 4:45 for 35 minutes. What time does it end?" },
      { startM: 5 * 60 + 45, durM: 30, mode: "find_start", icon: "book", storyLine: "Amalia finished reading at 6:15 after 30 minutes! What time did she START?" },
      { startM: 3 * 60 + 25, durM: 45, mode: "find_end", icon: "butterfly", storyLine: "Garden walk starts at 3:25 for 45 minutes. When does it end?" },
      { startM: 6 * 60 + 50, durM: 40, mode: "find_start", icon: "unicorn", storyLine: "Unicorn practice ended at 7:30 after 40 minutes! When did it START?" }
    ];
    const b = bank[i % bank.length];
    const endM = b.startM + b.durM;
    const fmt = (m) => (Math.floor(m / 60) % 12 || 12) + ":" + String(m % 60).padStart(2, "0");
    return {
      sig: "w5-l7-" + b.startM + "-" + b.durM + "-" + b.mode,
      badge: "Clock Story Solver 📖",
      prompt: b.storyLine,
      spoken: b.storyLine,
      interactionType: "custom",
      startM: b.startM,
      durM: b.durM,
      endM,
      mode: b.mode,
      icon: b.icon,
      storyLine: b.storyLine,
      answer: b.mode === "find_end" ? fmt(endM) : fmt(b.startM),
      storyOpener: i === 0 ? {
        artIcon: "book",
        title: "Solve Real Time Stories!",
        line: "Build the duration bar first, bridge to the next o'clock, and type the exact time!",
        spoken: "Build the duration bar first, then type the exact time!",
        cta: "Solve Stories! 📖"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Pip's Bridge-to-O'Clock!",
        text: "For 4:45 + 35 min: add 15 min to reach 5:00, then add the remaining 20 min → 5:20!",
        spoken: "Bridge to the next o'clock first, then add the remaining minutes!"
      } : null,
      hints: [
        "Build the " + b.durM + "-minute bar using +30, +10, and +5 blocks.",
        b.mode === "find_end" ? "Bridge from " + fmt(b.startM) + " to the next o'clock first!" : "Count backwards from " + fmt(endM) + " to the o'clock first!",
        "The answer is " + (b.mode === "find_end" ? fmt(endM) : fmt(b.startM)) + "."
      ],
      mount: (stage, q, api) => W5.mountClockStorySolver(stage, q, api)
    };
  }

  // ---- LEVEL 8 BOSS: FESTIVAL SCHEDULE PLANNER (Non-Overlapping Event Blocks + Constraints!) ----
  function genL8(diff, idx) {
    const i = idx || 0;
    const slots = ["1:00", "1:30", "2:00", "2:30", "3:00", "3:30", "4:00", "4:30"];
    const scenarios = [
      {
        ruleText: "Unicorn Parade starts at 1:00. Cupcake Show happens AFTER Parade!",
        events: [
          { id: "parade", title: "Parade", icon: "unicorn", span: 2, fixedStart: 0 },
          { id: "cupcake", title: "Cupcakes", icon: "cupcake", span: 1, afterId: "parade" },
          { id: "music", title: "Owl Song", icon: "owl", span: 2 }
        ]
      },
      {
        ruleText: "Flower Show starts at 1:30. Star Dance happens AFTER Flower Show!",
        events: [
          { id: "flower", title: "Flowers", icon: "flower", span: 2, fixedStart: 1 },
          { id: "dance", title: "Star Dance", icon: "star", span: 2, afterId: "flower" },
          { id: "magic", title: "Magic", icon: "crystal", span: 1 }
        ]
      },
      {
        ruleText: "Train Ride starts at 2:00. Picnic happens AFTER Train Ride!",
        events: [
          { id: "train", title: "Train", icon: "train-car", span: 2, fixedStart: 2 },
          { id: "picnic", title: "Picnic", icon: "strawberry", span: 2, afterId: "train" },
          { id: "story", title: "Stories", icon: "book", span: 1 }
        ]
      }
    ];
    const sc = scenarios[i % scenarios.length];
    return {
      sig: "w5-l8-boss-" + i,
      badge: "Boss: Festival Schedule ⏰",
      prompt: "Plan the Starlight Festival with zero overlaps!",
      spoken: "Plan the Starlight Festival schedule with zero overlaps! " + sc.ruleText,
      interactionType: "custom",
      slots,
      events: sc.events,
      ruleText: sc.ruleText,
      answer: "scheduled",
      storyOpener: i === 0 ? {
        artIcon: "owl",
        title: "Master Clock Owl's Festival!",
        line: "Every event needs its own time slots with no overlaps — follow Master Clock Owl's festival rule!",
        spoken: "Every event needs its own time slots with no overlaps! Ready to plan the festival?",
        cta: "Plan Festival! ⏰"
      } : null,
      strategyCompare: i === 0 || i === 5 ? {
        artIcon: "owl",
        title: "Planner's Pro Tip!",
        text: "Always place the fixed-time event first, then fit the longest remaining events around it!",
        spoken: "Always place the fixed-time event first, then fit the other events around it!"
      } : null,
      hints: [
        "Tap an event card below, then tap its starting time slot on the timetable.",
        sc.ruleText,
        "A 60-minute event uses 2 slots in a row; a 30-minute event uses 1 slot!"
      ],
      mount: (stage, q, api) => W5.mountFestivalScheduleBoss(stage, q, api)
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

  const notebook = { 1: "closed", 2: "closed", 3: "closed", 4: "open", 5: "closed", 6: "open", 7: "open", 8: "closed" };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.clock_stories = { id: "clock_stories", genLevel, notebook };
})(window);
