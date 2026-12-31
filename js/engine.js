/* Amalia's Magic Math Kingdom v12 — Interactive Kingdom Map, Animated Guide & Quest Engine */
(function (global) {
  "use strict";

  const S = global.AMALIA_STATE;
  const A = global.AMALIA_AUDIO;
  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;

  let state = S.loadState();
  let currentView = "home"; // home | world | quest | chest | summary | sanctuary | wardrobe | medals | parent
  let selectedWorldId = state.lastWorldId || "regrouping";
  let activeQuest = null;
  let parentUnlocked = false;
  let renamePetId = null;
  let consecutiveRight = 0;
  let consecutiveWrong = 0;
  let settingsMenuOpen = false;

  // ---- QUEST GENERATION WITH VARIETY & FALLBACK ----
  function fallbackQuestion(worldId, level) {
    const a = H.randInt(120, 480);
    const b = H.randInt(45, 290);
    const ans = a + b;
    return {
      sig: "fb-" + worldId + "-" + level + "-" + a + "+" + b,
      badge: "Kingdom Challenge ✨",
      prompt: "Solve this magic challenge: " + a + " + " + b + " = ?",
      spoken: a + " plus " + b + " equals what?",
      interactionType: level % 2 === 0 ? "bubbles" : "drag",
      answer: String(ans),
      choices: H.makeNumericChoices(ans, [-100, 100, -10, 10, -2, 2], 10),
      visualHtml: '<div class="font-display text-4xl font-bold text-purple-900 text-center my-3">' + a + ' + ' + b + ' = ?</div>',
      hints: ["Add the hundreds, then tens, then ones.", a + " + " + b + " = " + ans + "."]
    };
  }

  function generateQuest(worldId, level, count) {
    const total = count || 6;
    const mod = (global.AMALIA_WORLDS && global.AMALIA_WORLDS[worldId]) || null;
    const questions = [];
    const seen = new Set();
    const sigKey = worldId + "-" + level;

    for (let i = 0; i < total; i++) {
      let q = null;
      for (let tries = 0; tries < 18; tries++) {
        const cand = mod ? mod.genLevel(level, state.adaptiveLevel || 0, i) : fallbackQuestion(worldId, level);
        const sig = cand.sig || (cand.prompt + "|" + cand.answer);
        if (!seen.has(sig) && (tries > 10 || !S.isRecentPuzzleSig(state, sigKey, sig))) {
          q = cand;
          seen.add(sig);
          S.rememberPuzzleSig(state, sigKey, sig);
          break;
        }
        q = cand;
      }
      if (!q.notebook) q.notebook = notebookDefault(worldId, level);
      questions.push(q);
    }
    return questions;
  }

  function startLevel(worldId, level) {
    const world = S.WORLDS.find((w) => w.id === worldId) || S.WORLDS[0];
    state.lastWorldId = world.id;
    selectedWorldId = world.id;
    const key = world.id + "-" + level;
    const saved = state.questProgress && state.questProgress[key];
    // Generate fresh interactive questions; preserve saved progress index if mid-mission
    const questions = generateQuest(world.id, level, 6);
    const startIdx = (saved && typeof saved.index === "number" && saved.index > 0 && saved.index < questions.length) ? saved.index : 0;
    const startCorrect = (saved && typeof saved.correct === "number") ? saved.correct : 0;

    activeQuest = {
      worldId: world.id,
      worldTitle: world.title,
      level: level,
      isBoss: level === 8,
      questions: questions,
      index: startIdx,
      correct: startCorrect,
      answeredCorrectly: false,
      hadWrongOnCurrent: false,
      hintStep: 0,
      chestTaps: 0,
      earnedStars: 0,
      earnedTreats: 0,
      newMedals: [],
      openerShownFor: {}
    };
    currentView = "quest";
    S.saveState(state);
    render();
    scrollToTopSafe();
  }

  function scrollToTopSafe() {
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  function getEquippedEmoji() {
    const acc = S.ACCESSORIES.find((a) => a.id === state.equippedAccessory);
    return acc ? acc.emoji : "👑";
  }

  function worldStarsEarned(worldId) {
    const wp = state.worlds[worldId];
    if (!wp || !wp.bestStars) return 0;
    return Object.values(wp.bestStars).reduce((a, b) => a + (Number(b) || 0), 0);
  }

  // ---- TOP HEADER BAR (>=72px touch targets; Mute/Voice/Fullscreen/Parent in clean menu) ----
  function renderTopBar() {
    return (
      '<header class="sticky top-0 z-30 bg-white/92 backdrop-blur-md border-b-2 border-purple-200 shadow-sm">' +
        '<div class="max-w-5xl mx-auto px-3 py-2 flex flex-wrap items-center justify-between gap-2">' +
          '<button type="button" id="nav-home" class="min-h-[72px] flex items-center gap-3 text-left pr-2 rounded-2xl hover:bg-purple-50 transition-colors">' +
            '<div class="relative w-14 h-14 rounded-2xl overflow-hidden border-3 border-purple-400 shadow shrink-0">' +
              '<img src="./assets/unicorn-avatar.jpg" alt="Amalia" class="w-full h-full object-cover" />' +
              '<span class="absolute -bottom-1 -right-1 text-xl">' + getEquippedEmoji() + '</span>' +
            '</div>' +
            '<div>' +
              '<div class="font-display font-bold text-xl sm:text-2xl text-purple-950 leading-tight">Amalia&apos;s Math Kingdom</div>' +
              '<div class="text-sm font-bold text-purple-600">2nd Grade Magic Adventure ✨</div>' +
            '</div>' +
          '</button>' +
          '<div class="flex items-center gap-2">' +
            '<div class="min-h-[56px] px-4 py-2 rounded-full bg-amber-100 border-2 border-amber-300 font-display font-bold text-amber-950 text-xl flex items-center gap-1">⭐ ' + state.stars + '</div>' +
            '<div class="min-h-[56px] px-4 py-2 rounded-full bg-rose-100 border-2 border-rose-300 font-display font-bold text-rose-950 text-xl flex items-center gap-1">🍓 ' + (state.sanctuary ? state.sanctuary.treats : 0) + '</div>' +
            '<button type="button" id="btn-menu" class="hdr-btn bg-purple-100 border-2 border-purple-300 text-purple-950" aria-label="Menu" title="Menu">⚙️</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      (settingsMenuOpen
        ? '<div class="settings-backdrop" id="settings-backdrop">' +
            '<div class="bg-white rounded-3xl border-3 border-purple-300 p-6 max-w-md w-full shadow-2xl space-y-3" role="dialog" aria-label="Settings">' +
              '<div class="flex items-center justify-between mb-2">' +
                '<h2 class="font-display font-bold text-2xl text-purple-950">⚙️ Kingdom Menu</h2>' +
                '<button type="button" id="btn-menu-close" class="hdr-btn bg-slate-100 border-2 border-slate-300 text-slate-800">✕</button>' +
              '</div>' +
              '<button type="button" id="btn-sound" class="w-full min-h-[72px] px-5 rounded-2xl bg-purple-100 border-2 border-purple-300 text-purple-950 font-display font-bold text-xl flex items-center justify-between">' +
                '<span>' + (state.soundEnabled ? "🔊 Sound Effects" : "🔇 Sound Effects") + '</span><span>' + (state.soundEnabled ? "ON" : "OFF") + '</span>' +
              '</button>' +
              '<button type="button" id="btn-voice" class="w-full min-h-[72px] px-5 rounded-2xl bg-sky-100 border-2 border-sky-300 text-sky-950 font-display font-bold text-xl flex items-center justify-between">' +
                '<span>' + (state.autoReadAloud ? "🗣️ Pip Voice" : "🤫 Pip Voice") + '</span><span>' + (state.autoReadAloud ? "ON" : "OFF") + '</span>' +
              '</button>' +
              '<button type="button" id="btn-fullscreen" class="w-full min-h-[72px] px-5 rounded-2xl bg-emerald-100 border-2 border-emerald-300 text-emerald-950 font-display font-bold text-xl flex items-center justify-between">' +
                '<span>⛶ Fullscreen</span><span>Toggle</span>' +
              '</button>' +
              '<button type="button" id="btn-parent" class="w-full min-h-[72px] px-5 rounded-2xl bg-slate-100 border-2 border-slate-300 text-slate-800 font-display font-bold text-xl flex items-center justify-between">' +
                '<span>🔐 Parent Zone</span><span>PIN</span>' +
              '</button>' +
            '</div>' +
          '</div>'
        : '')
    );
  }

  // ---- HOME: ANIMATED INTERACTIVE KINGDOM MAP ----
  function renderHome(main) {
    const da = S.normalizeDailyAdventure(state.dailyAdventure);
    state.dailyAdventure = da;
    const w1 = S.WORLDS.find((w) => w.id === da.worldOrder[0]) || S.WORLDS[0];
    const w2 = S.WORLDS.find((w) => w.id === da.worldOrder[1]) || S.WORLDS[1];
    const doneCount = da.stepsCompleted.filter(Boolean).length;
    const all3Done = doneCount === 3;

    const starsHtml = [
      { l: "8%", t: "6%", s: 6 }, { l: "84%", t: "8%", s: 8 }, { l: "52%", t: "14%", s: 5 },
      { l: "18%", t: "34%", s: 7 }, { l: "90%", t: "42%", s: 6 }, { l: "12%", t: "68%", s: 8 },
      { l: "78%", t: "76%", s: 6 }, { l: "45%", t: "88%", s: 7 }
    ].map((st) => '<span class="map-star" style="left:' + st.l + ';top:' + st.t + ';width:' + st.s + 'px;height:' + st.s + 'px"></span>').join("");

    const islandsHtml = S.WORLDS.map((w, idx) => {
      const wp = state.worlds[w.id] || { unlockedLevel: 1, bestStars: {} };
      const earned = worldStarsEarned(w.id);
      const bossDone = (wp.bestStars && wp.bestStars["8"] > 0);
      const isHere = state.lastWorldId === w.id;
      const offsetClass = idx % 2 === 0 ? "sm:mr-8" : "sm:ml-8";
      return (
        '<button type="button" class="world-island island-node text-left p-4 bg-gradient-to-br ' + w.islandBg + ' text-white border-3 border-white/40 ' + offsetClass + '" data-wid="' + w.id + '">' +
          (isHere ? '<div class="absolute -top-4 -right-2 px-3 py-1 rounded-full bg-amber-300 text-amber-950 font-display font-bold text-xs shadow-md animate-bounce">🦄 You are here!</div>' : '') +
          '<div class="flex items-start justify-between gap-2">' +
            '<div class="flex items-center gap-3">' +
              '<div class="w-14 h-14 rounded-2xl bg-white/25 backdrop-blur flex items-center justify-center text-3xl shadow-inner shrink-0">' + w.emoji + '</div>' +
              '<div>' +
                '<div class="text-xs font-extrabold uppercase tracking-wider text-white/80">World ' + w.order + '</div>' +
                '<div class="font-display font-bold text-xl leading-tight">' + H.escapeHtml(w.title) + '</div>' +
                '<div class="text-xs text-white/90 font-semibold mt-0.5">' + H.escapeHtml(w.subtitle) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="mt-3 flex items-center justify-between text-xs font-extrabold bg-black/20 rounded-xl px-3 py-1.5">' +
            '<span>Level ' + wp.unlockedLevel + '/8</span>' +
            '<span>⭐ ' + earned + '/24 ' + (bossDone ? '👑' : '') + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join("");

    main.innerHTML =
      '<div class="space-y-5">' +
        // Animated Owl Guide + Quick Action Buttons
        '<section class="guide-card home-guide p-4 flex flex-col lg:flex-row items-center justify-between gap-4">' +
          '<div class="flex items-center gap-3">' +
            '<div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white flex items-center justify-center text-4xl shadow-md animate-float shrink-0">🦉</div>' +
            '<div>' +
              '<div class="font-display font-bold text-xl text-purple-950">Hi Amalia! Ready for a new math adventure?</div>' +
              '<div class="text-lg font-bold text-purple-700">Pick any island on the Kingdom Map — every level is a brand new game!</div>' +
            '</div>' +
          '</div>' +
          '<div class="home-actions flex flex-wrap justify-center gap-2 shrink-0">' +
            '<button type="button" id="btn-home-sanctuary" class="btn-magic min-h-[72px] px-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xl">🐾 Pet Sanctuary</button>' +
            '<button type="button" id="btn-home-wardrobe" class="btn-magic min-h-[72px] px-5 bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white text-xl">👑 Wardrobe</button>' +
            '<button type="button" id="btn-home-medals" class="btn-magic min-h-[72px] px-5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xl">🏆 Medals (' + (state.medals || []).length + ')</button>' +
          '</div>' +
        '</section>' +

        // Today's Magic Adventure
        '<section class="bg-white rounded-3xl border-2 border-purple-200 p-4 shadow-sm space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<h2 class="font-display font-bold text-xl text-purple-950">Today&apos;s Magic Adventure ✨</h2>' +
            '<span class="text-base font-extrabold px-3 py-1 rounded-full bg-purple-100 text-purple-800">' + doneCount + ' / 3 Steps</span>' +
          '</div>' +
          '<div class="w-full h-3 rounded-full bg-purple-100 overflow-hidden"><div class="h-full bg-gradient-to-r from-fuchsia-500 to-amber-400 transition-all" style="width:' + Math.round((doneCount / 3) * 100) + '%"></div></div>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">' +
            '<div class="p-3 rounded-2xl border-2 ' + (da.stepsCompleted[0] ? 'bg-emerald-50 border-emerald-300' : 'bg-purple-50/70 border-purple-200') + ' flex items-center justify-between gap-2">' +
              '<div><div class="text-base font-extrabold text-purple-600">Step 1</div><div class="font-display font-bold text-purple-950">' + w1.emoji + ' ' + w1.title + '</div></div>' +
              (da.stepsCompleted[0] ? '<span class="text-2xl">✅</span>' : '<button type="button" class="da-play px-3 py-2 rounded-xl bg-purple-600 text-white font-display font-bold text-lg min-h-[56px]" data-wid="' + w1.id + '">Play →</button>') +
            '</div>' +
            '<div class="p-3 rounded-2xl border-2 ' + (da.stepsCompleted[1] ? 'bg-emerald-50 border-emerald-300' : 'bg-purple-50/70 border-purple-200') + ' flex items-center justify-between gap-2">' +
              '<div><div class="text-base font-extrabold text-purple-600">Step 2</div><div class="font-display font-bold text-purple-950">' + w2.emoji + ' ' + w2.title + '</div></div>' +
              (da.stepsCompleted[1] ? '<span class="text-2xl">✅</span>' : '<button type="button" class="da-play px-3 py-2 rounded-xl bg-purple-600 text-white font-display font-bold text-lg min-h-[56px]" data-wid="' + w2.id + '">Play →</button>') +
            '</div>' +
            '<div class="p-3 rounded-2xl border-2 ' + (da.stepsCompleted[2] ? 'bg-emerald-50 border-emerald-300' : 'bg-purple-50/70 border-purple-200') + ' flex items-center justify-between gap-2">' +
              '<div><div class="text-base font-extrabold text-purple-600">Step 3</div><div class="font-display font-bold text-purple-950">🐾 Feed or Pet a Friend</div></div>' +
              (da.stepsCompleted[2] ? '<span class="text-2xl">✅</span>' : '<button type="button" id="da-sanctuary" class="px-3 py-2 rounded-xl bg-emerald-600 text-white font-display font-bold text-lg min-h-[56px]">Visit →</button>') +
            '</div>' +
          '</div>' +
          (all3Done && !da.bonusClaimed
            ? '<button type="button" id="btn-claim-daily" class="btn-magic w-full py-3 bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 text-white text-xl">🎁 Claim Daily Chest (+5 ⭐ &amp; +2 🍓)</button>'
            : da.bonusClaimed ? '<div class="text-center font-display font-bold text-emerald-700 text-sm">🎉 Daily Chest claimed! Come back tomorrow for a new adventure!</div>' : '') +
        '</section>' +

        // Interactive Starry Kingdom Map (10 Worlds!)
        '<section class="kingdom-map-bg p-5 sm:p-7">' +
          starsHtml +
          '<div class="relative z-10">' +
            '<div class="flex flex-wrap items-center justify-between gap-2 mb-5">' +
              '<div>' +
                '<h1 class="font-display font-bold text-2xl sm:text-3xl text-white drop-shadow">🗺️ The Magic Math Kingdom</h1>' +
                '<p class="text-lg font-bold text-purple-100">10 Magical Worlds • 80 Unique Mini-Games • 10 Friendly Bosses</p>' +
              '</div>' +
              '<div class="px-4 py-2 rounded-2xl bg-white/15 backdrop-blur text-white font-display font-bold text-sm">Total Stars: ⭐ ' + state.totalStarsEarned + '</div>' +
            '</div>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' + islandsHtml + '</div>' +
          '</div>' +
        '</section>' +
      '</div>';

    main.querySelector("#btn-home-sanctuary").addEventListener("click", () => { currentView = "sanctuary"; render(); scrollToTopSafe(); });
    main.querySelector("#btn-home-wardrobe").addEventListener("click", () => { currentView = "wardrobe"; render(); scrollToTopSafe(); });
    main.querySelector("#btn-home-medals").addEventListener("click", () => { currentView = "medals"; render(); scrollToTopSafe(); });
    const daSanc = main.querySelector("#da-sanctuary");
    if (daSanc) daSanc.addEventListener("click", () => { currentView = "sanctuary"; render(); scrollToTopSafe(); });
    main.querySelectorAll(".da-play").forEach((b) => b.addEventListener("click", () => {
      const wid = b.dataset.wid;
      const lv = (state.worlds[wid] && state.worlds[wid].unlockedLevel) || 1;
      startLevel(wid, lv);
    }));
    const claim = main.querySelector("#btn-claim-daily");
    if (claim) claim.addEventListener("click", () => {
      state.stars += 5;
      state.totalStarsEarned += 5;
      state.sanctuary.treats += 2;
      state.dailyAdventure.bonusClaimed = true;
      S.evaluateMedals(state);
      S.saveState(state);
      S.pushToSupabase(state);
      A.playSfx("fanfare", state.soundEnabled);
      A.fireConfetti(true);
      A.speak("Woohoo Amalia! You claimed your daily chest!", state.autoReadAloud);
      render();
    });
    main.querySelectorAll(".world-island").forEach((b) => b.addEventListener("click", () => {
      selectedWorldId = b.dataset.wid;
      state.lastWorldId = selectedWorldId;
      S.saveState(state);
      currentView = "world";
      A.playSfx("hop", state.soundEnabled);
      render();
      scrollToTopSafe();
    }));
  }

  // ---- WORLD LEVEL PATH VIEW (8 Distinct Games + Boss) ----
  function renderWorldSelect(main) {
    const world = S.WORLDS.find((w) => w.id === selectedWorldId) || S.WORLDS[0];
    const wp = state.worlds[world.id] || { unlockedLevel: 1, bestStars: {} };

    const levelsHtml = world.levels.map((lv) => {
      const unlocked = lv.level <= wp.unlockedLevel;
      const stars = (wp.bestStars && wp.bestStars[String(lv.level)]) || 0;
      const starIcons = "⭐".repeat(stars) + "☆".repeat(3 - stars);
      return (
        '<button type="button" class="lv-btn text-left p-4 rounded-3xl border-3 transition-all ' +
          (lv.isBoss
            ? (unlocked ? 'bg-gradient-to-r from-purple-700 to-fuchsia-600 text-white border-amber-300 shadow-lg' : 'bg-purple-100/70 text-purple-400 border-purple-200')
            : (unlocked ? 'bg-white border-purple-300 text-purple-950 shadow-sm hover:border-fuchsia-400' : 'bg-slate-100 border-slate-200 text-slate-400')) +
          '" data-lv="' + lv.level + '"' + (unlocked ? '' : ' disabled') + '>' +
          '<div class="flex items-center justify-between gap-2">' +
            '<span class="px-3 py-1 rounded-full text-xs font-extrabold ' + (lv.isBoss ? 'bg-amber-300 text-amber-950' : 'bg-purple-100 text-purple-800') + '">' +
              (lv.isBoss ? world.bossEmoji + ' BOSS • Level 8' : 'Level ' + lv.level) +
            '</span>' +
            '<span class="text-lg">' + (unlocked ? starIcons : '🔒') + '</span>' +
          '</div>' +
          '<div class="font-display font-bold text-xl mt-2">' + H.escapeHtml(lv.name) + '</div>' +
          '<div class="text-xs font-bold mt-0.5 ' + (lv.isBoss && unlocked ? 'text-purple-100' : 'text-purple-500') + '">' + H.escapeHtml(lv.mechanic) + '</div>' +
        '</button>'
      );
    }).join("");

    main.innerHTML =
      '<div class="space-y-4">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<button type="button" id="btn-back-map" class="px-4 py-2.5 rounded-2xl bg-white border-2 border-purple-200 font-display font-bold text-purple-800">← Kingdom Map</button>' +
          '<button type="button" id="btn-play-next" class="btn-magic px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-lg">▶ Play Level ' + wp.unlockedLevel + '</button>' +
        '</div>' +
        '<div class="rounded-3xl p-5 bg-gradient-to-r ' + world.islandBg + ' text-white shadow-lg flex items-center gap-4">' +
          '<div class="text-5xl">' + world.emoji + '</div>' +
          '<div>' +
            '<div class="text-xs font-extrabold uppercase text-white/80">World ' + world.order + ' of 10</div>' +
            '<h1 class="font-display font-bold text-3xl">' + H.escapeHtml(world.title) + '</h1>' +
            '<p class="text-sm font-bold text-white/90">' + H.escapeHtml(world.subtitle) + ' • ⭐ ' + worldStarsEarned(world.id) + '/24</p>' +
          '</div>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + levelsHtml + '</div>' +
      '</div>';

    main.querySelector("#btn-back-map").addEventListener("click", () => { currentView = "home"; render(); scrollToTopSafe(); });
    main.querySelector("#btn-play-next").addEventListener("click", () => startLevel(world.id, wp.unlockedLevel));
    main.querySelectorAll(".lv-btn").forEach((b) => b.addEventListener("click", () => {
      if (!b.disabled) startLevel(world.id, Number(b.dataset.lv));
    }));
  }

  S.WORLDS.forEach((w) => {
    w.levels.forEach((lv) => { lv.notebook = notebookDefault(w.id, lv.level); });
  });

  // ---- MAGIC NOTEBOOK ----
  let notebookController = null;
  function notebookDefault(worldId, level) {
    const mod = global.AMALIA_WORLDS && global.AMALIA_WORLDS[worldId];
    return (mod && mod.notebook && mod.notebook[level]) || "closed";
  }

  function usesClassicBoard(aq) {
    const q = aq && aq.questions && aq.questions[aq.index];
    return aq.worldId === "regrouping" && aq.level === 1 && q && q.interactionType === "magic_board";
  }

  function mountNotebook(main, aq, q) {
    const button = main.querySelector("#btn-notebook");
    if (!button) return;
    if (usesClassicBoard(aq)) {
      button.addEventListener("click", () => {
        const board = main.querySelector("#mb-host");
        if (board) board.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return;
    }

    if (!aq.notebookDrawing || aq.notebookDrawing.index !== aq.index) {
      aq.notebookDrawing = { index: aq.index, strokes: [], history: [] };
    }
    let isOpen = aq.notebookPref ? aq.notebookPref === "open" : q.notebook === "open";
    const panel = document.createElement("aside");
    panel.id = "magic-notebook";
    panel.className = "magic-notebook";
    panel.setAttribute("aria-label", "Magic Notebook");
    document.getElementById("app").appendChild(panel);

    function close() { setOpen(false, true); }
    const board = W.mountMagicBoard(panel, { notebook: true, drawing: aq.notebookDrawing, helperBlocksHtml: q.helperBlocksHtml, onClose: close });

    function position() {
      const header = document.querySelector("#app > header");
      const h = header ? Math.ceil(header.getBoundingClientRect().height) : 0;
      main.style.setProperty("--app-header-height", h + "px");
      panel.style.setProperty("--app-header-height", h + "px");
    }

    function setOpen(open, byUser) {
      isOpen = open;
      if (byUser) aq.notebookPref = open ? "open" : "closed";
      panel.hidden = !isOpen;
      main.classList.toggle("notebook-open", isOpen);
      button.setAttribute("aria-expanded", String(isOpen));
      button.classList.toggle("is-open", isOpen);
      button.querySelector(".nb-button-state").textContent = isOpen ? "Close" : "Open";
      position();
      if (isOpen && board) board.resize();
    }

    button.addEventListener("click", () => setOpen(!isOpen, true));
    window.addEventListener("resize", position);
    notebookController = {
      destroy() {
        window.removeEventListener("resize", position);
        if (board && board.destroy) board.destroy();
      }
    };
    setOpen(isOpen, false);
  }

  // ---- QUEST VIEW (20X Child-First UX: Story Opener, Pip Voice Everywhere, 3-Step Visual Hints, Strategy Compare) ----
  function renderQuest(main) {
    const aq = activeQuest;
    if (!aq) { currentView = "home"; render(); return; }
    const world = S.WORLDS.find((w) => w.id === aq.worldId) || S.WORLDS[0];
    const q = aq.questions[aq.index];
    const pct = Math.round(((aq.index + (aq.answeredCorrectly ? 1 : 0)) / aq.questions.length) * 100);
    const hints = Array.isArray(q.hints) && q.hints.length ? q.hints : [q.hint || "Take your time — you can do it!"];
    const Art = global.AMALIA_ART;

    // ---- STORY OPENER (HATSUMON) ----
    if (q.storyOpener && !aq.openerShownFor[aq.index]) {
      const op = q.storyOpener;
      const charIcon = op.artIcon && Art ? Art.icon(op.artIcon, 88, "pip-bob") : '<span class="text-6xl">' + (op.emoji || "🦉") + '</span>';
      main.innerHTML =
        '<div class="space-y-4">' +
          '<div class="flex items-center justify-between gap-2">' +
            '<button type="button" id="btn-quit-quest" class="rounded-2xl bg-white border-2 border-purple-200 font-display font-bold text-purple-900">← Levels</button>' +
            '<span class="px-4 py-2 rounded-full bg-purple-100 text-purple-900 font-display font-bold text-xl">' + world.emoji + ' ' + H.escapeHtml(world.title) + ' • L' + aq.level + '</span>' +
          '</div>' +
          (Art ? Art.getWorldScene(world.id) : "") +
          '<section class="rounded-3xl bg-white border-3 border-purple-300 p-6 sm:p-8 shadow-lg text-center space-y-5 max-w-3xl mx-auto">' +
            '<div class="flex justify-center">' + charIcon + '</div>' +
            '<h2 class="font-display font-bold text-3xl text-purple-950">' + H.escapeHtml(op.title || world.title) + '</h2>' +
            '<p class="font-display font-bold text-2xl text-purple-800 leading-snug">' + H.escapeHtml(op.line) + '</p>' +
            (op.visualHtml || "") +
            '<div class="flex flex-wrap justify-center gap-3 pt-2">' +
              '<button type="button" id="btn-opener-speak" class="hdr-btn bg-sky-100 border-2 border-sky-300 text-sky-950 px-5">🔊 Listen</button>' +
              '<button type="button" id="btn-opener-go" class="btn-magic min-h-[72px] px-10 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-2xl tap-glow">' + H.escapeHtml(op.cta || "Let's Explore! ✨") + '</button>' +
            '</div>' +
          '</section>' +
        '</div>';

      if (state.autoReadAloud) A.speak(op.spoken || op.line, true);
      main.querySelector("#btn-quit-quest").addEventListener("click", () => { A.stopSpeak(); currentView = "world"; render(); scrollToTopSafe(); });
      main.querySelector("#btn-opener-speak").addEventListener("click", () => A.speak(op.spoken || op.line, true));
      main.querySelector("#btn-opener-go").addEventListener("click", () => {
        A.playSfx("sparkle", state.soundEnabled);
        aq.openerShownFor[aq.index] = true;
        render();
      });
      return;
    }

    const bossBanner = aq.isBoss
      ? '<div class="boss-banner p-4 flex items-center justify-between gap-3">' +
          '<div class="flex items-center gap-3"><span class="text-5xl">' + world.bossEmoji + '</span><div><div class="text-base font-extrabold uppercase text-amber-200">Friendly Boss</div><div class="font-display font-bold text-2xl">' + world.bossName + '</div></div></div>' +
          '<div class="font-display font-bold text-2xl bg-white/20 px-4 py-2 rounded-2xl">Round ' + (aq.index + 1) + '/' + aq.questions.length + '</div>' +
        '</div>'
      : '';

    const pipAvatar = Art ? Art.icon("owl", 56, "pip-bob") : '<span class="text-3xl">🦉</span>';
    const stageTheme = Art ? Art.worldThemeClass(world.id) : "";

    main.innerHTML =
      '<div class="space-y-4">' +
        '<div class="quest-toolbar flex items-center justify-between gap-2">' +
          '<button type="button" id="btn-quit-quest" class="rounded-2xl bg-white border-2 border-purple-200 font-display font-bold text-purple-900">← Levels</button>' +
          '<div class="flex-1 mx-2">' +
            '<div class="flex justify-between text-base font-extrabold text-purple-800 mb-1"><span>' + world.emoji + ' ' + world.title + ' • L' + aq.level + '</span><span>' + (aq.index + 1) + ' / ' + aq.questions.length + '</span></div>' +
            '<div class="h-4 rounded-full bg-purple-100 overflow-hidden"><div class="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all" style="width:' + pct + '%"></div></div>' +
          '</div>' +
          '<button type="button" id="btn-notebook" class="nb-toggle"' + (usesClassicBoard(aq) ? '' : ' aria-controls="magic-notebook" aria-expanded="false"') + '>' +
            '<span>✏️ ' + (usesClassicBoard(aq) ? 'Board' : 'Notebook') + '</span>' +
            (usesClassicBoard(aq) ? '' : '<small class="nb-button-state">Open</small>') +
          '</button>' +
        '</div>' +
        (Art ? Art.getWorldScene(world.id) : "") +
        bossBanner +

        // Animated Pip Guide + 1-line Prompt (>=22px) + 72px Speaker + 72px Hint
        '<div class="guide-card p-4 space-y-3">' +
          '<div class="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">' +
            '<div class="flex items-center gap-3">' +
              '<div id="pip-badge" class="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white flex items-center justify-center shrink-0 shadow-md">' + pipAvatar + '</div>' +
              '<div>' +
                '<div class="font-display font-bold quest-prompt-text text-purple-950">' + H.escapeHtml(q.prompt) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="flex gap-2 shrink-0">' +
              '<button type="button" id="btn-speak-q" class="rounded-2xl bg-sky-100 border-2 border-sky-300 text-sky-950 flex items-center justify-center" aria-label="Listen" title="Listen">🔊</button>' +
              '<button type="button" id="btn-hint-q" class="px-4 rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-950 font-display font-bold flex items-center justify-center" aria-label="Hint" title="Hint">💡</button>' +
            '</div>' +
          '</div>' +
          '<div id="quest-feedback" class="hidden rounded-2xl p-4 font-bold quest-feedback-text"></div>' +
        '</div>' +

        // Interactive Stage
        '<div id="quest-stage" class="rounded-3xl border-3 p-4 sm:p-5 shadow-sm ' + stageTheme + '"></div>' +

        // Strategy Compare (Neriage) container
        '<div id="strategy-compare-wrap" class="hidden"></div>' +

        // Next Button
        '<div id="quest-next-wrap" class="hidden text-center">' +
          '<button type="button" id="btn-next-q" class="btn-magic min-h-[72px] px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-2xl">' +
            (aq.index + 1 < aq.questions.length ? 'Next Puzzle →' : 'Open Treasure Chest! 🎁') +
          '</button>' +
        '</div>' +
      '</div>';

    const fb = main.querySelector("#quest-feedback");
    const stage = main.querySelector("#quest-stage");
    const nextWrap = main.querySelector("#quest-next-wrap");
    const compareWrap = main.querySelector("#strategy-compare-wrap");

    function showFeedback(text, kind) {
      fb.classList.remove("hidden", "bg-emerald-50", "text-emerald-900", "border-emerald-400", "bg-amber-50", "text-amber-950", "border-amber-400");
      fb.classList.add("border-2");
      if (kind === "good") fb.classList.add("bg-emerald-50", "text-emerald-900", "border-emerald-400");
      else fb.classList.add("bg-amber-50", "text-amber-950", "border-amber-400");
      fb.textContent = text;
    }

    function renderStrategyCompare(sc) {
      if (!sc) return;
      const petIcon = sc.artIcon && Art ? Art.icon(sc.artIcon, 56) : '<span class="text-4xl">' + (sc.emoji || "🦉") + '</span>';
      compareWrap.innerHTML =
        '<div class="rounded-3xl bg-indigo-50 border-3 border-indigo-300 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 shadow-sm">' +
          '<div class="shrink-0">' + petIcon + '</div>' +
          '<div class="flex-1 text-center sm:text-left">' +
            '<div class="font-display font-bold text-xl text-indigo-950">' + H.escapeHtml(sc.title || "How Pip solved it too!") + '</div>' +
            '<div class="font-display font-bold text-2xl text-indigo-800 mt-1">' + H.escapeHtml(sc.text) + '</div>' +
          '</div>' +
          '<button type="button" id="btn-sc-speak" class="hdr-btn bg-white border-2 border-indigo-300 text-indigo-950 shrink-0">🔊</button>' +
        '</div>';
      compareWrap.classList.remove("hidden");
      compareWrap.querySelector("#btn-sc-speak").addEventListener("click", () => A.speak(sc.spoken || sc.text, true));
    }

    const api = {
      playSfx: (name) => A.playSfx(name, state.soundEnabled),
      speak: (txt) => A.speak(txt, state.autoReadAloud),
      speakAlways: (txt) => A.speak(txt, true),
      showHandDemo: (fromEl, toEl, opts) => W.showHandDemo && W.showHandDemo(fromEl, toEl, opts),
      pass: (customMsg, opts) => {
        if (aq.answeredCorrectly) return;
        aq.answeredCorrectly = true;
        if (!aq.hadWrongOnCurrent) {
          aq.correct++;
          consecutiveRight++;
          consecutiveWrong = 0;
          if (consecutiveRight >= 4) { state.adaptiveLevel = Math.min(1, (state.adaptiveLevel || 0) + 1); consecutiveRight = 0; }
        }
        const msg = customMsg || H.pick(["Woohoo, Amalia! Spot on!", "Brilliant math magic!", "You nailed it, Amalia!", "Super smart thinking!"]);
        showFeedback("✨ " + msg, "good");
        A.playSfx("correct", state.soundEnabled);
        A.fireConfetti(false);
        A.speak(msg, state.autoReadAloud);
        const sc = (opts && opts.strategyCompare) || q.strategyCompare;
        if (sc) renderStrategyCompare(sc);
        nextWrap.classList.remove("hidden");
        const key = aq.worldId + "-" + aq.level;
        state.questProgress[key] = { worldId: aq.worldId, level: aq.level, index: aq.index + 1, correct: aq.correct };
        S.saveState(state);
      },
      softWrong: (customHint) => {
        aq.hadWrongOnCurrent = true;
        consecutiveWrong++;
        consecutiveRight = 0;
        if (consecutiveWrong >= 2) { state.adaptiveLevel = Math.max(-1, (state.adaptiveLevel || 0) - 1); consecutiveWrong = 0; }
        const stepIdx = Math.min(aq.hintStep, hints.length - 1);
        const hText = customHint || hints[stepIdx];
        aq.hintStep = Math.min(aq.hintStep + 1, hints.length - 1);
        showFeedback("💡 " + hText, "hint");
        A.playSfx("wrong", state.soundEnabled);
        A.speak(hText, state.autoReadAloud);
        if (typeof q.onHintStep === "function") {
          try { q.onHintStep(stepIdx, stage, api); } catch (e) {}
        }
      }
    };

    if (q.interactionType === "custom" && typeof q.mount === "function") {
      q.mount(stage, q, api);
    } else if (q.interactionType === "drag") {
      W.mountDragDrop(stage, q, api);
    } else if (q.interactionType === "bubbles") {
      W.mountBubbles(stage, q, api);
    } else if (q.interactionType === "magic_board") {
      stage.innerHTML =
        '<div class="space-y-4">' +
          (q.visualHtml || "") +
          '<div id="mb-np-host"></div>' +
          (usesClassicBoard(aq) ? '<div id="mb-host"></div>' : '') +
        '</div>';
      if (Art) Art.wireCPAInteractions(stage, api);
      W.mountInlineNumPad(stage.querySelector("#mb-np-host"), {
        prefix: q.prefix || "",
        suffix: q.suffix || "",
        allowColon: !!q.allowColon,
        onPlaySfx: (s) => api.playSfx(s),
        onEmpty: () => api.softWrong("Type your answer on the keypad!"),
        onSubmit: (v) => {
          const cleanAns = String(q.answer).replace(/[^0-9:]/g, "");
          if (v === String(q.answer) || v === cleanAns) api.pass("Awesome! " + v + " is right!");
          else api.softWrong();
        }
      });
      if (usesClassicBoard(aq)) W.mountMagicBoard(stage.querySelector("#mb-host"), { helperBlocksHtml: q.helperBlocksHtml });
    } else {
      const choicesHtml = q.choices.map((c) =>
        '<button type="button" class="choice-btn choice-btn-xl bg-white border-3 border-purple-300 text-purple-950 px-4" data-choice="' + H.escapeHtml(c) + '">' + H.escapeHtml(c) + '</button>'
      ).join("");
      stage.innerHTML = '<div class="space-y-4">' + (q.visualHtml || "") + '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' + choicesHtml + '</div></div>';
      stage.querySelectorAll(".choice-btn").forEach((b) => b.addEventListener("click", () => {
        if (b.disabled || aq.answeredCorrectly) return;
        if (String(b.dataset.choice) === String(q.answer)) {
          b.classList.add("bg-emerald-500", "text-white", "border-emerald-600");
          api.pass();
        } else {
          b.disabled = true;
          b.classList.add("animate-soft-shake", "opacity-40");
          api.softWrong();
        }
      }));
    }

    mountNotebook(main, aq, q);
    pinCheckButtons(stage);

    main.querySelector("#btn-quit-quest").addEventListener("click", () => { A.stopSpeak(); currentView = "world"; render(); scrollToTopSafe(); });
    main.querySelector("#btn-speak-q").addEventListener("click", () => A.speak(q.spoken || q.prompt, true));
    main.querySelector("#btn-hint-q").addEventListener("click", () => {
      const stepIdx = Math.min(aq.hintStep, hints.length - 1);
      const hText = hints[stepIdx];
      showFeedback("💡 " + hText, "hint");
      aq.hintStep = Math.min(aq.hintStep + 1, hints.length - 1);
      A.playSfx("hop", state.soundEnabled);
      A.speak(hText, true);
      if (typeof q.onHintStep === "function") {
        try { q.onHintStep(stepIdx, stage, api); } catch (e) {}
      }
    });

    main.querySelector("#btn-next-q").addEventListener("click", () => {
      A.stopSpeak();
      aq.index++;
      aq.answeredCorrectly = false;
      aq.hadWrongOnCurrent = false;
      aq.hintStep = 0;
      if (aq.index >= aq.questions.length) {
        finishQuestToChest();
      } else {
        render();
        scrollToTopSafe();
      }
    });

    if (state.autoReadAloud) {
      A.speak(q.spoken || q.prompt, true);
    }
  }

  function finishQuestToChest() {
    const aq = activeQuest;
    const total = aq.questions.length;
    const ratio = aq.correct / total;
    const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
    const treats = stars === 3 ? 2 : 1;
    aq.earnedStars = stars;
    aq.earnedTreats = treats;
    aq.chestTaps = 0;

    // Update world progress (never lower unlockedLevel or bestStars)
    const wp = state.worlds[aq.worldId] || { unlockedLevel: 1, correct: 0, total: 0, bestStars: {} };
    wp.correct = (wp.correct || 0) + aq.correct;
    wp.total = (wp.total || 0) + total;
    const prevBest = (wp.bestStars && wp.bestStars[String(aq.level)]) || 0;
    if (!wp.bestStars) wp.bestStars = {};
    wp.bestStars[String(aq.level)] = Math.max(prevBest, stars);
    if (aq.level >= wp.unlockedLevel && aq.level < 8) wp.unlockedLevel = aq.level + 1;
    state.worlds[aq.worldId] = wp;

    state.stars += stars;
    state.totalStarsEarned += stars;
    state.sanctuary.treats += treats;
    delete state.questProgress[aq.worldId + "-" + aq.level];

    // Daily Adventure check
    const da = S.normalizeDailyAdventure(state.dailyAdventure);
    if (da.worldOrder[0] === aq.worldId) da.stepsCompleted[0] = true;
    if (da.worldOrder[1] === aq.worldId) da.stepsCompleted[1] = true;
    state.dailyAdventure = da;

    const today = S.getTodayKey();
    if (state.dailyUsage.date !== today) state.dailyUsage = { date: today, questsToday: 0 };
    state.dailyUsage.questsToday++;

    const missionRecord = {
      worldTitle: aq.worldTitle,
      level: aq.level,
      score: aq.correct,
      total: total,
      stars: stars,
      timeStr: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      dateStr: today
    };
    state.recentMissions.unshift(missionRecord);
    state.recentMissions = state.recentMissions.slice(0, 40);
    aq.newMedals = S.evaluateMedals(state);

    S.saveState(state);
    S.pushToSupabase(state, missionRecord);

    currentView = "chest";
    render();
    scrollToTopSafe();
  }

  // ---- 3-TAP TREASURE CHEST ----
  function renderChest(main) {
    const aq = activeQuest;
    const left = Math.max(0, 3 - aq.chestTaps);
    const opened = aq.chestTaps >= 3;
    main.innerHTML =
      '<div class="max-w-lg mx-auto bg-white rounded-3xl border-3 border-amber-300 p-8 text-center shadow-xl space-y-5">' +
        '<h1 class="font-display font-bold text-3xl text-purple-950">' + (opened ? "🎉 Treasure Unlocked!" : "✨ Magic Treasure Chest!") + '</h1>' +
        '<p class="font-bold text-purple-600">' + (opened ? "Yay Amalia! You won " + aq.earnedStars + " stars and " + aq.earnedTreats + " pet treat(s)!" : "Tap the glowing chest " + left + " more time" + (left === 1 ? "" : "s") + " to open it!") + '</p>' +
        '<button type="button" id="btn-chest" class="text-8xl mx-auto block transition-transform active:scale-95 ' + (aq.chestTaps > 0 && !opened ? 'animate-chest-hit' : '') + '">' + (opened ? "🎁" : "🧰") + '</button>' +
        '<div class="flex justify-center gap-2">' +
          [1, 2, 3].map((k) => '<span class="w-5 h-5 rounded-full ' + (aq.chestTaps >= k ? 'bg-amber-400' : 'bg-purple-100') + '"></span>').join("") +
        '</div>' +
      '</div>';

    main.querySelector("#btn-chest").addEventListener("click", () => {
      if (aq.chestTaps >= 3) return;
      aq.chestTaps++;
      if (aq.chestTaps < 3) {
        A.playSfx("chest", state.soundEnabled);
        render();
      } else {
        A.playSfx("fanfare", state.soundEnabled);
        A.fireConfetti(true);
        A.speak("Yay Amalia! You won " + aq.earnedStars + " stars and a pet treat!", state.autoReadAloud);
        render();
        setTimeout(() => { if (currentView === "chest") { currentView = "summary"; render(); } }, 1700);
      }
    });
  }

  // ---- SUMMARY VIEW ----
  function renderSummary(main) {
    const aq = activeQuest;
    const nextLv = aq.level < 8 ? aq.level + 1 : null;
    const medalsHtml = (aq.newMedals && aq.newMedals.length)
      ? '<div class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3 font-display font-bold text-amber-900">🏆 New Medal Unlocked: ' +
          aq.newMedals.map((id) => { const m = S.MEDAL_CATALOG.find((x) => x.id === id); return m ? m.emoji + " " + m.name : id; }).join(", ") +
        '</div>'
      : '';

    main.innerHTML =
      '<div class="max-w-lg mx-auto bg-white rounded-3xl border-3 border-purple-200 p-7 text-center shadow-lg space-y-5">' +
        '<div class="text-6xl">' + "⭐".repeat(aq.earnedStars) + '</div>' +
        '<h1 class="font-display font-bold text-3xl text-purple-950">Mission Complete!</h1>' +
        '<div class="flex justify-center gap-3 font-display font-bold text-xl">' +
          '<span class="px-4 py-2 rounded-2xl bg-amber-100 text-amber-900">+' + aq.earnedStars + ' ⭐</span>' +
          '<span class="px-4 py-2 rounded-2xl bg-rose-100 text-rose-900">+' + aq.earnedTreats + ' 🍓</span>' +
        '</div>' +
        medalsHtml +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          (nextLv ? '<button type="button" id="btn-sum-next" class="btn-magic py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xl">Next: Level ' + nextLv + ' →</button>' : '') +
          '<button type="button" id="btn-summary-sanctuary" class="btn-magic py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xl">🐾 Pet Sanctuary</button>' +
          '<button type="button" id="btn-sum-map" class="btn-magic py-3 bg-purple-100 text-purple-900 text-lg sm:col-span-2">🗺️ Back to Kingdom Map</button>' +
        '</div>' +
      '</div>';

    const bn = main.querySelector("#btn-sum-next");
    if (bn) bn.addEventListener("click", () => startLevel(aq.worldId, nextLv));
    main.querySelector("#btn-summary-sanctuary").addEventListener("click", () => { currentView = "sanctuary"; render(); scrollToTopSafe(); });
    main.querySelector("#btn-sum-map").addEventListener("click", () => { currentView = "home"; render(); scrollToTopSafe(); });
  }

  // ---- PET SANCTUARY ----
  function renderSanctuary(main) {
    const sanc = state.sanctuary;
    const decorStrip = sanc.unlockedDecor.map((id) => {
      const d = S.DECOR_CATALOG.find((x) => x.id === id);
      return d ? '<span class="text-4xl drop-shadow">' + d.emoji + '</span>' : '';
    }).join(" ");

    const ownedCards = sanc.pets.map((p) => {
      const cat = S.PET_CATALOG.find((c) => c.id === p.id) || { emoji: "🐾", phrase: p.name + " loves you!" };
      const hearts = "❤️".repeat(p.hearts) + "🤍".repeat(S.MAX_PET_HEARTS - p.hearts);
      return (
        '<div class="bg-white/95 rounded-3xl border-2 border-emerald-200 p-4 text-center space-y-2 shadow">' +
          '<button type="button" class="pet-tap text-6xl block mx-auto transition-transform" data-pid="' + p.id + '">' + cat.emoji + '</button>' +
          '<div class="font-display font-bold text-xl text-purple-950">' + H.escapeHtml(p.name) + '</div>' +
          '<div class="text-sm">' + hearts + '</div>' +
          '<div class="flex justify-center gap-2">' +
            '<button type="button" class="pet-feed px-3 py-2 rounded-xl bg-rose-500 text-white font-display font-bold text-sm" data-pid="' + p.id + '">Feed 🍓</button>' +
            '<button type="button" class="pet-rename px-3 py-2 rounded-xl bg-purple-100 text-purple-800 font-display font-bold text-sm" data-pid="' + p.id + '">✏️ Name</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    const adoptCards = S.PET_CATALOG.filter((c) => !sanc.pets.some((p) => p.id === c.id)).map((c) =>
      '<div class="bg-white rounded-2xl border-2 border-purple-200 p-3 flex items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2"><span class="text-3xl">' + c.emoji + '</span><div><div class="font-display font-bold text-purple-950">' + c.name + '</div><div class="text-xs font-bold text-amber-700">' + c.cost + ' ⭐</div></div></div>' +
        '<button type="button" class="pet-adopt px-4 py-2 rounded-xl font-display font-bold text-sm ' + (state.stars >= c.cost ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400') + '" data-pid="' + c.id + '"' + (state.stars >= c.cost ? '' : ' disabled') + '>Adopt</button>' +
      '</div>'
    ).join("");

    const decorShop = S.DECOR_CATALOG.filter((d) => !sanc.unlockedDecor.includes(d.id)).map((d) =>
      '<div class="bg-white rounded-2xl border-2 border-purple-200 p-3 flex items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2"><span class="text-3xl">' + d.emoji + '</span><div><div class="font-display font-bold text-purple-950">' + d.name + '</div><div class="text-xs font-bold text-amber-700">' + d.cost + ' ⭐</div></div></div>' +
        '<button type="button" class="decor-buy px-4 py-2 rounded-xl font-display font-bold text-sm ' + (state.stars >= d.cost ? 'bg-violet-500 text-white' : 'bg-slate-200 text-slate-400') + '" data-did="' + d.id + '"' + (state.stars >= d.cost ? '' : ' disabled') + '>Unlock</button>' +
      '</div>'
    ).join("");

    const renameModal = renamePetId
      ? '<div class="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">' +
          '<div class="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">' +
            '<h3 class="font-display font-bold text-xl text-purple-950">Rename Your Pet ✨</h3>' +
            '<input id="pet-name-input" type="text" maxlength="14" class="w-full px-4 py-3 rounded-2xl border-2 border-purple-300 font-display text-lg" value="' + H.escapeHtml((sanc.pets.find((p) => p.id === renamePetId) || {}).name || "") + '" />' +
            '<div class="flex justify-end gap-2">' +
              '<button type="button" id="ren-cancel" class="px-4 py-2 rounded-xl bg-slate-100 font-bold">Cancel</button>' +
              '<button type="button" id="ren-save" class="px-5 py-2 rounded-xl bg-purple-600 text-white font-display font-bold">Save</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      : '';

    main.innerHTML =
      '<div class="space-y-5">' +
        '<div class="flex items-center justify-between">' +
          '<button type="button" id="btn-sanc-back" class="px-4 py-2 rounded-2xl bg-white border-2 border-purple-200 font-display font-bold text-purple-800">← Kingdom Map</button>' +
          '<div class="font-display font-bold text-lg text-rose-700 bg-rose-100 px-4 py-1.5 rounded-full">🍓 Treats: ' + sanc.treats + '</div>' +
        '</div>' +
        '<div class="rounded-3xl p-5 border-3 border-emerald-300 shadow-lg bg-cover bg-center relative overflow-hidden" style="background-image: linear-gradient(rgba(255,255,255,0.72), rgba(236,253,245,0.85)), url(./assets/kingdom-hero.jpg)">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-4">' +
            '<h1 class="font-display font-bold text-3xl text-emerald-950">🐾 Pet Sanctuary</h1>' +
            '<div class="flex gap-2">' + decorStrip + '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">' + ownedCards + '</div>' +
        '</div>' +
        (adoptCards ? '<section class="space-y-2"><h2 class="font-display font-bold text-xl text-purple-950">Adopt More Friends ⭐</h2><div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + adoptCards + '</div></section>' : '') +
        (decorShop ? '<section class="space-y-2"><h2 class="font-display font-bold text-xl text-purple-950">Meadow Decorations ✨</h2><div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + decorShop + '</div></section>' : '') +
        renameModal +
      '</div>';

    main.querySelector("#btn-sanc-back").addEventListener("click", () => { currentView = "home"; render(); scrollToTopSafe(); });
    main.querySelectorAll(".pet-tap").forEach((b) => b.addEventListener("click", () => {
      const p = sanc.pets.find((x) => x.id === b.dataset.pid);
      const cat = S.PET_CATALOG.find((c) => c.id === b.dataset.pid);
      b.classList.add("animate-pet-jump");
      setTimeout(() => b.classList.remove("animate-pet-jump"), 550);
      state.dailyAdventure.stepsCompleted[2] = true;
      S.saveState(state);
      A.playSfx("sparkle", state.soundEnabled);
      A.speak((p ? p.name : "Your pet") + " loves you, Amalia!", state.autoReadAloud);
    }));
    main.querySelectorAll(".pet-feed").forEach((b) => b.addEventListener("click", () => {
      if (sanc.treats <= 0) { A.playSfx("soft", state.soundEnabled); return; }
      const p = sanc.pets.find((x) => x.id === b.dataset.pid);
      if (!p) return;
      sanc.treats--;
      p.hearts = Math.min(S.MAX_PET_HEARTS, p.hearts + 1);
      p.lastFedDate = S.getTodayKey();
      state.dailyAdventure.stepsCompleted[2] = true;
      S.evaluateMedals(state);
      S.saveState(state);
      S.pushToSupabase(state);
      A.playSfx("fanfare", state.soundEnabled);
      A.fireConfetti(false);
      A.speak("Yum! " + p.name + " loved that treat!", state.autoReadAloud);
      render();
    }));
    main.querySelectorAll(".pet-rename").forEach((b) => b.addEventListener("click", () => { renamePetId = b.dataset.pid; render(); }));
    main.querySelectorAll(".pet-adopt").forEach((b) => b.addEventListener("click", () => {
      const c = S.PET_CATALOG.find((x) => x.id === b.dataset.pid);
      if (!c || state.stars < c.cost) return;
      state.stars -= c.cost;
      sanc.pets.push({ id: c.id, unlocked: true, name: c.name, hearts: 3, lastFedDate: "" });
      S.evaluateMedals(state);
      S.saveState(state);
      S.pushToSupabase(state);
      A.playSfx("fanfare", state.soundEnabled);
      A.fireConfetti(true);
      render();
    }));
    main.querySelectorAll(".decor-buy").forEach((b) => b.addEventListener("click", () => {
      const d = S.DECOR_CATALOG.find((x) => x.id === b.dataset.did);
      if (!d || state.stars < d.cost) return;
      state.stars -= d.cost;
      sanc.unlockedDecor.push(d.id);
      S.saveState(state);
      S.pushToSupabase(state);
      A.playSfx("sparkle", state.soundEnabled);
      render();
    }));
    const rc = main.querySelector("#ren-cancel");
    if (rc) rc.addEventListener("click", () => { renamePetId = null; render(); });
    const rs = main.querySelector("#ren-save");
    if (rs) rs.addEventListener("click", () => {
      const inp = main.querySelector("#pet-name-input");
      const p = sanc.pets.find((x) => x.id === renamePetId);
      if (p && inp && inp.value.trim()) p.name = inp.value.trim().slice(0, 14);
      renamePetId = null;
      S.saveState(state);
      render();
    });
  }

  // ---- WARDROBE ----
  function renderWardrobe(main) {
    const items = S.ACCESSORIES.map((a) => {
      const owned = state.unlockedAccessories.includes(a.id);
      const equipped = state.equippedAccessory === a.id;
      return (
        '<div class="bg-white rounded-3xl border-2 p-4 text-center space-y-2 ' + (equipped ? 'border-amber-400 ring-4 ring-amber-100' : 'border-purple-200') + '">' +
          '<div class="text-5xl">' + a.emoji + '</div>' +
          '<div class="font-display font-bold text-lg text-purple-950">' + a.name + '</div>' +
          (owned
            ? '<button type="button" class="acc-eq w-full py-2 rounded-xl font-display font-bold ' + (equipped ? 'bg-amber-400 text-amber-950' : 'bg-purple-100 text-purple-900') + '" data-id="' + a.id + '">' + (equipped ? 'Equipped ✓' : 'Wear') + '</button>'
            : '<button type="button" class="acc-buy w-full py-2 rounded-xl font-display font-bold ' + (state.stars >= a.cost ? 'bg-fuchsia-500 text-white' : 'bg-slate-200 text-slate-400') + '" data-id="' + a.id + '"' + (state.stars >= a.cost ? '' : ' disabled') + '>Unlock (' + a.cost + ' ⭐)</button>') +
        '</div>'
      );
    }).join("");

    main.innerHTML =
      '<div class="space-y-4">' +
        '<button type="button" id="btn-w-back" class="px-4 py-2 rounded-2xl bg-white border-2 border-purple-200 font-display font-bold text-purple-800">← Kingdom Map</button>' +
        '<h1 class="font-display font-bold text-3xl text-purple-950">👑 Magic Wardrobe</h1>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' + items + '</div>' +
      '</div>';

    main.querySelector("#btn-w-back").addEventListener("click", () => { currentView = "home"; render(); scrollToTopSafe(); });
    main.querySelectorAll(".acc-eq").forEach((b) => b.addEventListener("click", () => {
      state.equippedAccessory = b.dataset.id; S.saveState(state); A.playSfx("pop", state.soundEnabled); render();
    }));
    main.querySelectorAll(".acc-buy").forEach((b) => b.addEventListener("click", () => {
      const a = S.ACCESSORIES.find((x) => x.id === b.dataset.id);
      if (!a || state.stars < a.cost) return;
      state.stars -= a.cost;
      state.unlockedAccessories.push(a.id);
      state.equippedAccessory = a.id;
      S.saveState(state);
      A.playSfx("fanfare", state.soundEnabled);
      A.fireConfetti(false);
      render();
    }));
  }

  // ---- TROPHY ROOM (MEDALS) ----
  function renderMedals(main) {
    const cards = S.MEDAL_CATALOG.map((m) => {
      const has = (state.medals || []).includes(m.id);
      return (
        '<div class="rounded-3xl border-2 p-4 text-center space-y-1 ' + (has ? 'bg-amber-50 border-amber-300 shadow' : 'bg-white/70 border-slate-200 opacity-60') + '">' +
          '<div class="text-5xl">' + (has ? m.emoji : "🔒") + '</div>' +
          '<div class="font-display font-bold text-lg text-purple-950">' + m.name + '</div>' +
          '<div class="text-xs font-bold text-purple-600">' + m.desc + '</div>' +
        '</div>'
      );
    }).join("");

    main.innerHTML =
      '<div class="space-y-4">' +
        '<button type="button" id="btn-m-back" class="px-4 py-2 rounded-2xl bg-white border-2 border-purple-200 font-display font-bold text-purple-800">← Kingdom Map</button>' +
        '<h1 class="font-display font-bold text-3xl text-purple-950">🏆 Trophy Room</h1>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' + cards + '</div>' +
      '</div>';

    main.querySelector("#btn-m-back").addEventListener("click", () => { currentView = "home"; render(); scrollToTopSafe(); });
  }

  // ---- PARENT ZONE (PIN 2019, NO TIMER) ----
  function renderParent(main) {
    if (!parentUnlocked) {
      main.innerHTML =
        '<div class="max-w-sm mx-auto bg-white rounded-3xl border-2 border-purple-200 p-6 text-center space-y-4 shadow">' +
          '<h1 class="font-display font-bold text-2xl text-purple-950">🔐 Parent Zone</h1>' +
          '<p class="text-sm font-bold text-purple-600">Enter 4-digit PIN (default: 2019)</p>' +
          '<input id="pin-input" type="password" inputmode="numeric" maxlength="4" class="w-full text-center tracking-widest font-display text-3xl py-3 rounded-2xl border-2 border-purple-300" placeholder="••••" />' +
          '<div id="pin-err" class="hidden text-sm font-bold text-rose-600">Incorrect PIN. Try again!</div>' +
          '<div class="flex gap-2">' +
            '<button type="button" id="pin-back" class="flex-1 py-3 rounded-2xl bg-slate-100 font-bold">Back</button>' +
            '<button type="button" id="pin-go" class="flex-1 py-3 rounded-2xl bg-purple-600 text-white font-display font-bold">Unlock</button>' +
          '</div>' +
        '</div>';
      main.querySelector("#pin-back").addEventListener("click", () => { currentView = "home"; render(); });
      main.querySelector("#pin-go").addEventListener("click", () => {
        const val = main.querySelector("#pin-input").value.trim();
        if (val === state.pin) { parentUnlocked = true; render(); }
        else main.querySelector("#pin-err").classList.remove("hidden");
      });
      return;
    }

    const rows = S.WORLDS.map((w) => {
      const wp = state.worlds[w.id] || { unlockedLevel: 1, correct: 0, total: 0 };
      const acc = wp.total ? Math.round((wp.correct / wp.total) * 100) + "%" : "—";
      return '<tr class="border-t border-purple-100"><td class="py-2 font-bold">' + w.emoji + ' ' + w.title + '</td><td class="py-2 text-center">L' + wp.unlockedLevel + '/8</td><td class="py-2 text-center">⭐ ' + worldStarsEarned(w.id) + '/24</td><td class="py-2 text-center">' + acc + '</td></tr>';
    }).join("");

    main.innerHTML =
      '<div class="space-y-4">' +
        '<div class="flex items-center justify-between">' +
          '<button type="button" id="btn-p-back" class="px-4 py-2 rounded-2xl bg-white border-2 border-purple-200 font-display font-bold text-purple-800">← Back to Game</button>' +
          '<span class="text-xs font-bold text-purple-600">' + S.getSyncStatus() + '</span>' +
        '</div>' +
        '<div class="bg-white rounded-3xl border-2 border-purple-200 p-5 space-y-4">' +
          '<h1 class="font-display font-bold text-2xl text-purple-950">📊 Amalia&apos;s Progress (10 Worlds)</h1>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">' +
            '<div class="p-3 rounded-2xl bg-amber-50"><div class="text-xs font-bold text-amber-700">Total Stars</div><div class="font-display text-2xl font-bold">' + state.totalStarsEarned + '</div></div>' +
            '<div class="p-3 rounded-2xl bg-purple-50"><div class="text-xs font-bold text-purple-700">Quests Today</div><div class="font-display text-2xl font-bold">' + state.dailyUsage.questsToday + '</div></div>' +
            '<div class="p-3 rounded-2xl bg-emerald-50"><div class="text-xs font-bold text-emerald-700">Pets</div><div class="font-display text-2xl font-bold">' + state.sanctuary.pets.length + '/6</div></div>' +
            '<div class="p-3 rounded-2xl bg-sky-50"><div class="text-xs font-bold text-sky-700">Adaptive Level</div><div class="font-display text-2xl font-bold">' + (state.adaptiveLevel > 0 ? "Stretch +" : state.adaptiveLevel < 0 ? "Gentle" : "2nd Grade") + '</div></div>' +
          '</div>' +
          '<div class="overflow-x-auto"><table class="w-full text-sm"><thead><tr class="text-purple-500 text-left"><th>World</th><th class="text-center">Unlocked</th><th class="text-center">Stars</th><th class="text-center">Accuracy</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
          '<div class="flex flex-wrap gap-2 pt-2">' +
            '<button type="button" id="btn-unlock-all" class="px-4 py-2 rounded-xl bg-sky-100 text-sky-900 font-bold text-sm">🔓 Unlock All 8 Levels (Preview)</button>' +
            '<button type="button" id="btn-backup" class="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-sm">💾 Copy Backup JSON</button>' +
          '</div>' +
          '<div id="backup-msg" class="hidden text-xs font-bold text-emerald-700"></div>' +
        '</div>' +
      '</div>';

    main.querySelector("#btn-p-back").addEventListener("click", () => { parentUnlocked = false; currentView = "home"; render(); scrollToTopSafe(); });
    main.querySelector("#btn-unlock-all").addEventListener("click", () => {
      S.WORLDS.forEach((w) => { state.worlds[w.id].unlockedLevel = 8; });
      S.saveState(state);
      render();
    });
    main.querySelector("#btn-backup").addEventListener("click", () => {
      const msg = main.querySelector("#backup-msg");
      try {
        navigator.clipboard.writeText(JSON.stringify(state));
        msg.textContent = "✓ Backup copied to clipboard!";
      } catch (e) {
        msg.textContent = "Backup size: " + JSON.stringify(state).length + " bytes.";
      }
      msg.classList.remove("hidden");
    });
  }

  // ---- MAIN RENDER ----
  // ---- Sticky primary action (Check) so it stays visible while scrolling the stage ----
  let checkObserver = null;
  let checkScrollBound = false;
  let checkRaf = 0;
  let checkSettle1 = 0;
  let checkSettle2 = 0;
  function markCheckButtons(stage) {
    const btns = Array.from(stage.querySelectorAll("button"));
    const oldDock = stage.nextElementSibling && stage.nextElementSibling.classList.contains("check-dock") ? stage.nextElementSibling : null;
    if (oldDock) btns.push(...oldDock.querySelectorAll("button"));
    btns.forEach((b) => b.classList.remove("sticky-check", "check-floating"));
    const isCheck = (b) => {
      if (b.disabled || b.getAttribute("aria-disabled") === "true") return false;
      if (b.id === "np-submit") return true;
      const t = (b.textContent || "").replace(/\s+/g, " ").trim();
      if (!/[a-z]/i.test(t)) return false; // a lone check mark is a piece badge, not the Check button
      if (b.getBoundingClientRect().height > 110) return false;
      return /\bcheck\b/i.test(t) || (/✓/.test(t) && !/next/i.test(t));
    };
    const nextWrapEl = document.getElementById("quest-next-wrap");
    const solved = !!(nextWrapEl && !nextWrapEl.classList.contains("hidden"));
    const hits = solved ? [] : btns.filter(isCheck);
    if (hits.length) hits[hits.length - 1].classList.add("sticky-check");
    updateCheckFloat();
    // Layout can settle after mount (fonts, images, world animations): recheck soon after.
    clearTimeout(checkSettle1); clearTimeout(checkSettle2);
    checkSettle1 = setTimeout(scheduleCheckFloat, 350);
    checkSettle2 = setTimeout(scheduleCheckFloat, 1100);
  }
  function visibleBottom() {
    let bottom = window.innerHeight;
    const main = document.getElementById("main-content");
    if (main && main.classList.contains("notebook-open") && window.innerHeight >= window.innerWidth) {
      const nb = document.querySelector("#magic-notebook, .magic-notebook, #notebook-panel");
      if (nb) { const r = nb.getBoundingClientRect(); if (r.height > 0 && r.top > 0 && r.top < bottom) bottom = r.top; }
      else bottom -= window.innerHeight * 0.4;
    }
    return bottom;
  }
  // The Check stays in normal flow (never covers the mechanic). When its place is
  // below the visible play area, a matching Check appears in the top toolbar,
  // which is always on screen, and pressing it presses the real Check.
  function ensureProxy(stage) {
    let proxy = document.getElementById("check-proxy");
    if (proxy) return proxy;
    const nb = document.getElementById("btn-notebook");
    if (!nb || !nb.parentNode) return null;
    proxy = document.createElement("button");
    proxy.type = "button";
    proxy.id = "check-proxy";
    proxy.className = "btn-magic check-proxy";
    proxy.hidden = true;
    proxy.addEventListener("click", () => {
      const real = document.querySelector(".sticky-check");
      if (real && !real.disabled) real.click();
      scheduleCheckFloat();
    });
    nb.parentNode.insertBefore(proxy, nb);
    return proxy;
  }
  function updateCheckFloat() {
    const stage = document.getElementById("quest-stage");
    if (!stage) return;
    // Clean up any leftover slot from earlier versions of this helper.
    stage.querySelectorAll(".check-slot").forEach((sl) => sl.remove());
    const btn = stage.querySelector(".sticky-check");
    const proxy = ensureProxy(stage);
    if (!proxy) return;
    if (!btn || btn.disabled) { proxy.hidden = true; return; }
    const br = btn.getBoundingClientRect();
    const limit = visibleBottom() - 4;
    const offscreen = br.height > 0 && (br.bottom > limit + 1 || br.top < 0);
    if (offscreen) {
      const label = (btn.textContent || "").replace(/\s+/g, " ").trim() || "Check ✓";
      if (proxy.textContent !== label) proxy.textContent = label;
      proxy.hidden = false;
    } else {
      proxy.hidden = true;
    }
  }
  function scheduleCheckFloat() {
    if (checkRaf) return;
    checkRaf = requestAnimationFrame(() => { checkRaf = 0; updateCheckFloat(); });
  }
  function pinCheckButtons(stage) {
    if (checkObserver) { checkObserver.disconnect(); checkObserver = null; }
    if (!checkScrollBound) {
      checkScrollBound = true;
      const mainEl = document.getElementById("main-content");
      if (mainEl && typeof MutationObserver !== "undefined") {
        new MutationObserver(scheduleCheckFloat).observe(mainEl, { attributes: true, attributeFilter: ["class"] });
      }
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(scheduleCheckFloat);
        ro.observe(document.body);
      }
      window.addEventListener("load", scheduleCheckFloat);
      setTimeout(scheduleCheckFloat, 400);
      setTimeout(scheduleCheckFloat, 1200);
      window.addEventListener("scroll", scheduleCheckFloat, { passive: true, capture: true });
      window.addEventListener("resize", scheduleCheckFloat);
    }
    if (!stage) return;
    markCheckButtons(stage);
    if (typeof MutationObserver === "undefined") return;
    let queued = false;
    checkObserver = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; if (stage.isConnected) markCheckButtons(stage); });
    });
    checkObserver.observe(stage, { childList: true, subtree: true });
  }

  function render() {
    const app = document.getElementById("app");
    if (!app) return;
    if (notebookController) { notebookController.destroy(); notebookController = null; }
    if (checkObserver) { checkObserver.disconnect(); checkObserver = null; }
    document.querySelectorAll(".amalia-hand-demo").forEach((el) => el.remove());
    app.innerHTML = renderTopBar() + '<main id="main-content" class="max-w-5xl mx-auto px-3 sm:px-5 py-4 pb-12"></main>';
    const main = document.getElementById("main-content");

    app.querySelector("#nav-home").addEventListener("click", () => { A.stopSpeak(); settingsMenuOpen = false; currentView = "home"; parentUnlocked = false; render(); scrollToTopSafe(); });
    app.querySelector("#btn-menu").addEventListener("click", () => { settingsMenuOpen = !settingsMenuOpen; render(); });
    if (settingsMenuOpen) {
      const bd = app.querySelector("#settings-backdrop");
      if (bd) bd.addEventListener("click", (e) => { if (e.target === bd) { settingsMenuOpen = false; render(); } });
      const btnClose = app.querySelector("#btn-menu-close");
      if (btnClose) btnClose.addEventListener("click", () => { settingsMenuOpen = false; render(); });
      const btnSound = app.querySelector("#btn-sound");
      if (btnSound) btnSound.addEventListener("click", () => { state.soundEnabled = !state.soundEnabled; S.saveState(state); render(); });
      const btnVoice = app.querySelector("#btn-voice");
      if (btnVoice) btnVoice.addEventListener("click", () => { state.autoReadAloud = !state.autoReadAloud; S.saveState(state); render(); });
      const btnFs = app.querySelector("#btn-fullscreen");
      if (btnFs) btnFs.addEventListener("click", () => {
        settingsMenuOpen = false;
        try {
          if (!document.fullscreenElement) document.documentElement.requestFullscreen();
          else document.exitFullscreen();
        } catch (e) {}
        render();
      });
      const btnParent = app.querySelector("#btn-parent");
      if (btnParent) btnParent.addEventListener("click", () => { settingsMenuOpen = false; currentView = "parent"; render(); scrollToTopSafe(); });
    }

    switch (currentView) {
      case "home": renderHome(main); break;
      case "world": renderWorldSelect(main); break;
      case "quest": renderQuest(main); break;
      case "chest": renderChest(main); break;
      case "summary": renderSummary(main); break;
      case "sanctuary": renderSanctuary(main); break;
      case "wardrobe": renderWardrobe(main); break;
      case "medals": renderMedals(main); break;
      case "parent": renderParent(main); break;
      default: renderHome(main);
    }
  }

  // Initialize Supabase optional sync
  S.initSupabase((remote) => {
    if ((remote.totalStarsEarned || 0) >= (state.totalStarsEarned || 0)) {
      state = S.normalizeState(remote);
      S.saveState(state);
      render();
    }
  });

  // Register Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Expose clean test hook
  global.__T = {
    generateQuest,
    WORLDS: S.WORLDS,
    normalizeState: S.normalizeState,
    startLevel,
    render: () => render(),
    get state() { return state; },
    set state(v) { state = S.normalizeState(v); },
    get aq() { return activeQuest; },
    setView(v) { currentView = v; render(); }
  };

  if (global.AMALIA_ART) global.AMALIA_ART.ensureSprites();
  render();
})(window);
