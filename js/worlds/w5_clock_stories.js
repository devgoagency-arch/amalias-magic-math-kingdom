/* World 5: Starlight Clock (clock_stories) — 8 Distinct Levels + Master Clock Owl Boss */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;

  function genLevel(level) {
    switch (level) {
      case 1: return genL1SpinClock();
      case 2: return genL2CountBy5s();
      case 3: return genL3ClockMemory();
      case 4: return genL4TrainJourney();
      case 5: return genL5MyDay();
      case 6: return genL6MagicCalendar();
      case 7: return genL7ClockStory();
      case 8: return genL8ClockBoss();
      default: return genL1SpinClock();
    }
  }

  function timePhrase(h, m) {
    if (m === 0) return h + " o'clock";
    if (m === 15) return "quarter past " + h;
    if (m === 30) return "half past " + h;
    if (m === 45) return "quarter to " + ((h % 12) + 1);
    return h + ":" + String(m).padStart(2, "0");
  }

  function genL1SpinClock() {
    const h = H.randInt(1, 12);
    const m = H.pick([0, 15, 30, 45]);
    const txt = h + ":" + String(m).padStart(2, "0");
    return {
      sig: "w5l1-" + txt,
      badge: "Spin the Clock Hands 🕰️",
      prompt: "Turn the clock hands to show " + timePhrase(h, m) + " (" + txt + ")!",
      spoken: "Set the clock to " + timePhrase(h, m) + "!",
      interactionType: "custom",
      answer: txt,
      targetH: h,
      targetM: m,
      startH: 12,
      startM: 0,
      minuteStep: 5,
      hints: [
        "Use +1 hr to move the short hour hand to " + h + ".",
        "Use +15 min to move the pink minute hand to " + m + " minutes.",
        "Target time: " + txt + "!"
      ],
      mount: function (el, q, api) { W.mountDraggableClock(el, q, api); }
    };
  }

  function genL2CountBy5s() {
    const h = H.randInt(1, 12);
    const m = H.pick([5, 10, 20, 25, 35, 40, 50, 55]);
    const ans = h + ":" + String(m).padStart(2, "0");
    const cands = new Set([ans]);
    while (cands.size < 4) {
      const dm = H.pick([-15, -10, -5, 5, 10, 15]);
      const nm = (m + dm + 60) % 60;
      const nh = Math.random() < 0.3 ? ((h % 12) + 1) : h;
      cands.add(nh + ":" + String(nm).padStart(2, "0"));
    }
    return {
      sig: "w5l2-" + ans,
      badge: "Count by 5s Around ⏰",
      prompt: "Count by 5s around the clock! What time does it show?",
      spoken: "Count by fives around the clock. What time is it?",
      interactionType: "bubbles",
      answer: ans,
      choices: H.shuffle(Array.from(cands)),
      visualHtml: '<div class="my-2">' + H.renderClockSVG(h, m, 190) + '</div>',
      hints: [
        "The short dark hand points just past " + h + ".",
        "Count by 5s from 12 to the pink hand: " + (m / 5) + " × 5 = " + m + " minutes!",
        "The clock shows " + ans + "!"
      ]
    };
  }

  function genL3ClockMemory() {
    const hrs = H.shuffle([2, 4, 6, 8, 9, 11]).slice(0, 3);
    const mins = H.shuffle([0, 15, 30, 45]).slice(0, 3);
    const cards = [];
    for (let i = 0; i < 3; i++) {
      const h = hrs[i], m = mins[i];
      cards.push({ pairId: i, faceHtml: H.renderClockSVG(h, m, 86) });
      cards.push({ pairId: i, faceHtml: '<div class="font-display font-bold text-lg text-purple-950">' + timePhrase(h, m) + '</div><div class="text-xs font-bold text-purple-500">(' + h + ':' + String(m).padStart(2, "0") + ')</div>' });
    }
    return {
      sig: "w5l3-" + hrs.join("-") + "-" + mins.join("-"),
      badge: "Clock Memory Match 🃏",
      prompt: "Flip cards to match each analog clock with its written time!",
      spoken: "Match each clock with its written time!",
      interactionType: "custom",
      answer: "matched",
      cards: cards,
      hints: [
        "Remember where each clock and phrase is hiding!",
        "Quarter past = :15, Half past = :30, Quarter to = :45."
      ],
      mount: function (el, q, api) { W.mountMemoryMatch(el, q, api); }
    };
  }

  function genL4TrainJourney() {
    const startH = H.randInt(1, 10);
    const startM = H.pick([0, 15, 30]);
    const dur = H.pick([15, 30, 45, 60, 75]);
    const total = startH * 60 + startM + dur;
    const targetH = Math.floor(total / 60) % 12 || 12;
    const targetM = total % 60;
    const startStr = startH + ":" + String(startM).padStart(2, "0");
    const targetStr = targetH + ":" + String(targetM).padStart(2, "0");
    return {
      sig: "w5l4-" + startStr + "+" + dur,
      badge: "Magic Train Journey 🚂",
      prompt: "The train leaves at " + startStr + " and rides for " + dur + " minutes. Move the clock to arrival time!",
      spoken: "The train leaves at " + startStr + " and takes " + dur + " minutes. Set the arrival time!",
      interactionType: "custom",
      answer: targetStr,
      startH: startH,
      startM: startM,
      targetH: targetH,
      targetM: targetM,
      minuteStep: 5,
      hints: [
        "The clock already starts at " + startStr + "!",
        "Tap +15 min (or +1 hr) to jump forward " + dur + " minutes.",
        "The train arrives at " + targetStr + "!"
      ],
      mount: function (el, q, api) { W.mountDraggableClock(el, q, api); }
    };
  }

  function genL5MyDay() {
    const sets = [
      [
        { label: "7:30 AM Breakfast 🥞", order: 1 },
        { label: "1:00 PM Lunch & Play ☀️", order: 2 },
        { label: "8:00 PM Bedtime Story 🌙", order: 3 }
      ],
      [
        { label: "8:00 AM School Bus 🚌", order: 1 },
        { label: "4:15 PM Soccer Practice ⚽", order: 2 },
        { label: "7:30 PM Family Dinner 🍽️", order: 3 }
      ]
    ];
    const items = H.shuffle(H.pick(sets));
    return {
      sig: "w5l5-" + items.map((x) => x.label.slice(0, 6)).join("|"),
      badge: "My Day Timeline ☀️",
      prompt: "Tap Amalia's daily activities in order from MORNING to NIGHT!",
      spoken: "Put the day in order from morning to night!",
      interactionType: "custom",
      answer: "1,2,3",
      items: items,
      hints: [
        "AM comes in the morning; PM comes in the afternoon and evening!",
        "Look for breakfast or school first, then afternoon, then bedtime."
      ],
      mount: function (el, q, api) {
        const picked = [];
        function draw() {
          el.innerHTML =
            '<div class="space-y-4 text-center">' +
              '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
                q.items.map((it, idx) => {
                  const p = picked.indexOf(idx);
                  return '<button type="button" class="day-card btn-magic p-4 text-lg ' + (p >= 0 ? 'bg-indigo-100 border-3 border-indigo-500 text-indigo-950' : 'bg-white border-3 border-purple-200 text-purple-900') + '" data-i="' + idx + '">' +
                    it.label + (p >= 0 ? '<div class="text-xs mt-1 text-indigo-700">#' + (p + 1) + '</div>' : '') + '</button>';
                }).join("") +
              '</div>' +
              '<div class="flex justify-center gap-3">' +
                '<button type="button" id="day-rst" class="px-5 py-2 rounded-2xl bg-purple-100 font-bold text-purple-800">Reset</button>' +
                '<button type="button" id="day-chk" class="btn-magic px-7 py-2 bg-indigo-600 text-white text-lg">Check Timeline ✓</button>' +
              '</div>' +
            '</div>';
          el.querySelectorAll(".day-card").forEach((b) => b.addEventListener("click", () => {
            const i = Number(b.dataset.i);
            const p = picked.indexOf(i);
            if (p >= 0) picked.splice(p, 1); else picked.push(i);
            api.playSfx("hop"); draw();
          }));
          el.querySelector("#day-rst").addEventListener("click", () => { picked.length = 0; draw(); });
          el.querySelector("#day-chk").addEventListener("click", () => {
            if (picked.length !== 3) { api.softWrong("Tap all 3 activities in order!"); return; }
            const ok = picked.every((idx, k) => q.items[idx].order === k + 1);
            if (ok) api.pass("Awesome daily schedule!");
            else api.softWrong("Check AM (morning) vs PM (afternoon/night)!");
          });
        }
        draw();
      }
    };
  }

  function genL6MagicCalendar() {
    const startDay = H.randInt(3, 14);
    const weeks = H.pick([1, 2]);
    const extra = H.pick([0, 2, 3]);
    const jump = weeks * 7 + extra;
    const ans = startDay + jump;
    return {
      sig: "w5l6-" + startDay + "+" + jump,
      badge: "Magic Calendar 📅",
      prompt: "Today is May " + startDay + ". The Unicorn Festival is in " + (extra === 0 ? weeks + " week" + (weeks > 1 ? "s" : "") : jump + " days") + ". What date is the festival?",
      spoken: "Today is May " + startDay + ". What date is " + jump + " days later?",
      interactionType: "drag",
      answer: "May " + ans,
      choices: H.shuffle(["May " + ans, "May " + (ans + 1), "May " + (ans - 1), "May " + (ans + 7)]),
      visualHtml:
        '<div class="max-w-sm mx-auto bg-white rounded-3xl border-2 border-indigo-300 p-4 text-center">' +
          '<div class="font-display font-bold text-indigo-800 text-lg">📅 MAY CALENDAR</div>' +
          '<div class="text-sm font-bold text-purple-600 mt-1">1 week = 7 days! Start on <strong>May ' + startDay + '</strong> and add <strong>+' + jump + '</strong> days.</div>' +
        '</div>',
      hints: [
        "1 week is 7 days (so 2 weeks = 14 days).",
        "Add " + startDay + " + " + jump + ".",
        "The festival is on May " + ans + "!"
      ]
    };
  }

  function genL7ClockStory() {
    const h = H.randInt(2, 8);
    const m = H.pick([10, 20, 25]);
    const dur = H.pick([20, 30, 35]);
    const nm = m + dur;
    const ansH = h + Math.floor(nm / 60);
    const ansM = nm % 60;
    const ans = ansH + ":" + String(ansM).padStart(2, "0");
    return {
      sig: "w5l7-" + h + ":" + m + "+" + dur,
      badge: "Clock Story Solver 📖",
      prompt: "Amalia started painting at " + h + ":" + m + " and painted for " + dur + " minutes. When did she finish?",
      spoken: "Amalia started painting at " + h + " " + m + " and painted for " + dur + " minutes. When did she finish?",
      interactionType: "magic_board",
      answer: ans,
      choices: H.shuffle([ans, ansH + ":" + String((ansM + 10) % 60).padStart(2, "0"), (ansH + 1) + ":" + String(ansM).padStart(2, "0"), h + ":" + String((m + 15) % 60).padStart(2, "0")]),
      visualHtml: '<div class="text-center font-display text-2xl font-bold text-indigo-900 my-2">🎨 ' + h + ':' + m + ' + ' + dur + ' min = ?</div>',
      hints: [
        "Add the minutes: " + m + " + " + dur + " = " + nm + " minutes.",
        nm >= 60 ? "60 minutes make 1 whole hour! Subtract 60 and add 1 hour." : "Keep the same hour (" + h + ") and write " + nm + " minutes.",
        "She finished at " + ans + "!"
      ]
    };
  }

  function genL8ClockBoss() {
    const startH = H.randInt(3, 8);
    const startM = H.pick([15, 30, 45]);
    const dur = H.pick([30, 45, 90]);
    const tot = startH * 60 + startM + dur;
    const targetH = Math.floor(tot / 60) % 12 || 12;
    const targetM = tot % 60;
    const sStr = startH + ":" + String(startM).padStart(2, "0");
    const tStr = targetH + ":" + String(targetM).padStart(2, "0");
    return {
      sig: "w5l8-" + sStr + "+" + dur,
      badge: "⏰ BOSS: Festival Schedule",
      prompt: "The Starlight Show begins at " + sStr + " and lasts " + dur + " minutes. Set the festival clock to the ending time!",
      spoken: "The show starts at " + sStr + " and lasts " + dur + " minutes. Set the ending time!",
      interactionType: "custom",
      answer: tStr,
      startH: startH,
      startM: startM,
      targetH: targetH,
      targetM: targetM,
      minuteStep: 5,
      hints: [
        "Start at " + sStr + " and jump forward by 15 minutes at a time.",
        dur + " minutes = " + (dur / 15) + " jumps of +15 min!",
        "The show ends at " + tStr + "!"
      ],
      mount: function (el, q, api) { W.mountDraggableClock(el, q, api); }
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.clock_stories = { genLevel: genLevel, notebook: { 1: "closed", 2: "closed", 3: "closed", 4: "open", 5: "closed", 6: "open", 7: "open", 8: "open" } };
})(window);
