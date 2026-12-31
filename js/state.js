/* Amalia's Magic Math Kingdom — State, Catalogs, Deep Migration & Supabase Sync */
(function (global) {
  "use strict";

  const STORAGE_KEY = "amalia_magic_math_v1";
  const MAX_PET_HEARTS = 5;

  // 10 Worlds: 6 existing IDs preserved + 4 new worlds
  const WORLDS = [
    {
      id: "regrouping",
      order: 1,
      title: "Crystal Tower",
      subtitle: "3-Digit Sums, Borrows & Bar Stories",
      emoji: "🏰",
      islandBg: "from-violet-500 to-purple-700",
      cardBg: "from-violet-50 to-purple-100",
      accent: "violet",
      bossName: "Crystal Guardian",
      bossEmoji: "🛡️",
      levels: [
        { level: 1, name: "Tower Magic Board", mechanic: "Stylus 3-digit sums & zero-borrows" },
        { level: 2, name: "Error Detective", mechanic: "Spot & fix a pet's mistake" },
        { level: 3, name: "Pack & Unpack Gifts", mechanic: "Bundle 10s & open boxes" },
        { level: 4, name: "Story Bar Builder", mechanic: "Build Singapore bar diagrams" },
        { level: 5, name: "Two Smart Paths", mechanic: "Pick valid mental math strategies" },
        { level: 6, name: "Portal Chain", mechanic: "Follow & reverse magic portals" },
        { level: 7, name: "Two-Step Kingdom Tale", mechanic: "Solve two-step word problems" },
        { level: 8, name: "Boss: Crystal Guardian", mechanic: "Bridge to 1,000 open challenge", isBoss: true }
      ]
    },
    {
      id: "number_builder",
      order: 2,
      title: "Number Builder",
      subtitle: "Place Value up to 1,000 & Beyond",
      emoji: "🧱",
      islandBg: "from-sky-500 to-blue-700",
      cardBg: "from-sky-50 to-blue-100",
      accent: "sky",
      bossName: "Pip the Wise Owl",
      bossEmoji: "🦉",
      levels: [
        { level: 1, name: "Block Bank", mechanic: "Build with 1000s, 100s, 10s, 1s" },
        { level: 2, name: "Digit Card Forge", mechanic: "Place digit cards for max/min rules" },
        { level: 3, name: "Secret Number Owl", mechanic: "Narrow down 3-clue mysteries" },
        { level: 4, name: "Animal Number Train", mechanic: "Order blocks, bills & numbers" },
        { level: 5, name: "Number Creatures", mechanic: "Merge & split numbers creatively" },
        { level: 6, name: "Even & Odd Socks", mechanic: "Pair socks & test 3-digit numbers" },
        { level: 7, name: "Firefly Flash", mechanic: "Subitize dot groups & explain" },
        { level: 8, name: "Boss: Pip the Owl", mechanic: "Build 3-clue mystery numbers", isBoss: true }
      ]
    },
    {
      id: "logic",
      order: 3,
      title: "Fairy Logic Grove",
      subtitle: "Balances, Walls, Frog Jumps & Rules",
      emoji: "🧚",
      islandBg: "from-fuchsia-500 to-pink-600",
      cardBg: "from-fuchsia-50 to-pink-100",
      accent: "fuchsia",
      bossName: "The Fairy Queen",
      bossEmoji: "👑",
      levels: [
        { level: 1, name: "Fairy Balance Scale", mechanic: "Balance 3-digit equations" },
        { level: 2, name: "Number Brick Wall", mechanic: "Complete Swiss addition pyramids" },
        { level: 3, name: "Jumping Frog Line", mechanic: "Hop +1, +10, +100 on number line" },
        { level: 4, name: "Part-Whole Tree", mechanic: "Number bonds & fact families" },
        { level: 5, name: "Magic Rule Machine", mechanic: "Discover rules & run in reverse" },
        { level: 6, name: "Stepping Stones", mechanic: "Before, after & between to 999" },
        { level: 7, name: "Spot the Pattern", mechanic: "See what changes & stays the same" },
        { level: 8, name: "Boss: Fairy Queen", mechanic: "Unlock the relation maze", isBoss: true }
      ]
    },
    {
      id: "groups",
      order: 4,
      title: "Unicorn Meadow",
      subtitle: "Skip-Count, Arrays & Equal Sharing",
      emoji: "🦄",
      islandBg: "from-emerald-500 to-teal-600",
      cardBg: "from-emerald-50 to-teal-100",
      accent: "emerald",
      bossName: "Starlight Unicorn",
      bossEmoji: "🦄",
      levels: [
        { level: 1, name: "River Skip Stones", mechanic: "Hop by 2s, 5s, 7s, 10s forward/back" },
        { level: 2, name: "Equal Groups Picnic", mechanic: "Fill plates with equal strawberries" },
        { level: 3, name: "Flower Array Garden", mechanic: "Build & rotate rows x columns" },
        { level: 4, name: "Party Fair Share", mechanic: "Share treats equally among pets" },
        { level: 5, name: "Domino Chain", mechanic: "Match groups, sums & totals" },
        { level: 6, name: "Group Bar Models", mechanic: "Equal-group bar diagrams" },
        { level: 7, name: "How Close to 100", mechanic: "Place arrays on a 100-grid" },
        { level: 8, name: "Boss: Starlight Picnic", mechanic: "Solve fair-share picnic puzzles", isBoss: true }
      ]
    },
    {
      id: "clock_stories",
      order: 5,
      title: "Starlight Clock",
      subtitle: "Clocks, Elapsed Time & Calendars",
      emoji: "🕰️",
      islandBg: "from-indigo-500 to-violet-700",
      cardBg: "from-indigo-50 to-violet-100",
      accent: "indigo",
      bossName: "Master Clock Owl",
      bossEmoji: "⏰",
      levels: [
        { level: 1, name: "Spin the Clock Hands", mechanic: "Drag hands to exact times" },
        { level: 2, name: "Count by 5s Around", mechanic: "Read 5-min & exact minutes" },
        { level: 3, name: "Clock Memory Match", mechanic: "Pair analog clocks & time words" },
        { level: 4, name: "Magic Train Journey", mechanic: "Jump +5/+15 min for arrival time" },
        { level: 5, name: "My Day Timeline", mechanic: "Order morning, afternoon & night" },
        { level: 6, name: "Magic Calendar", mechanic: "Jump +7 days & count to events" },
        { level: 7, name: "Clock Story Solver", mechanic: "Solve spoken time stories" },
        { level: 8, name: "Boss: Festival Schedule", mechanic: "Plan start, duration & end times", isBoss: true }
      ]
    },
    {
      id: "gem_shop",
      order: 6,
      title: "Colombian Market",
      subtitle: "Pesos ($50-$50,000), Change & Budgets",
      emoji: "🪙",
      islandBg: "from-amber-500 to-orange-600",
      cardBg: "from-amber-50 to-orange-100",
      accent: "amber",
      bossName: "Sunny the Fox",
      bossEmoji: "🦊",
      levels: [
        { level: 1, name: "Pay at the Plaza", mechanic: "Drag Colombian coins & bills" },
        { level: 2, name: "Pay Another Way", mechanic: "Make same price two ways" },
        { level: 3, name: "Be the Shopkeeper", mechanic: "Count up to give exact change" },
        { level: 4, name: "Enough Money?", mechanic: "Fill a basket within budget" },
        { level: 5, name: "Estimate & Check", mechanic: "Estimate total before summing" },
        { level: 6, name: "Two-Step Shopping", mechanic: "Buy 2 items & calculate change" },
        { level: 7, name: "Invent the Story", mechanic: "Build a story for a market sum" },
        { level: 8, name: "Boss: Sunny's Market", mechanic: "Serve customers & check change", isBoss: true }
      ]
    },
    {
      id: "bakery",
      order: 7,
      title: "Rainbow Bakery",
      subtitle: "Pizzas, Cakes, Bars & Liters",
      emoji: "🧁",
      islandBg: "from-rose-500 to-pink-600",
      cardBg: "from-rose-50 to-pink-100",
      accent: "rose",
      bossName: "Chef Rainbow",
      bossEmoji: "👩‍🍳",
      levels: [
        { level: 1, name: "Slice the Pizza", mechanic: "Cut & serve halves and quarters" },
        { level: 2, name: "Fair Parts Check", mechanic: "Equal parts vs unfair cuts" },
        { level: 3, name: "Chocolate Bar Compare", mechanic: "Shade & compare two bars" },
        { level: 4, name: "Fraction of a Tray", mechanic: "Half or quarter of a cookie group" },
        { level: 5, name: "Fraction Memory", mechanic: "Match fraction symbols & pictures" },
        { level: 6, name: "Thirds & Sixths", mechanic: "Cut cakes into 3 or 6 equal pieces" },
        { level: 7, name: "Magic Juice Pitchers", mechanic: "Fill half & quarter liters" },
        { level: 8, name: "Boss: Birthday Cake", mechanic: "Serve fair slices to every friend", isBoss: true }
      ]
    },
    {
      id: "shape_garden",
      order: 8,
      title: "Shape Garden",
      subtitle: "Tangrams, Symmetry, 3D & Maps",
      emoji: "🔷",
      islandBg: "from-cyan-500 to-teal-600",
      cardBg: "from-cyan-50 to-teal-100",
      accent: "cyan",
      bossName: "Garden Guardian",
      bossEmoji: "🐢",
      levels: [
        { level: 1, name: "Animal Tangram", mechanic: "Place & rotate shapes to fit" },
        { level: 2, name: "Peg Geoboard", mechanic: "Stretch bands to make polygons" },
        { level: 3, name: "Shape Hunter", mechanic: "Tap sides, vertices & hidden shapes" },
        { level: 4, name: "Butterfly Mirror", mechanic: "Paint symmetric half & fold!" },
        { level: 5, name: "3D Shadow Box", mechanic: "Inspect faces, edges & real objects" },
        { level: 6, name: "Guide the Robot", mechanic: "Arrow paths & parallel lines" },
        { level: 7, name: "Hidden Treasure Map", mechanic: "Follow & give grid directions" },
        { level: 8, name: "Boss: Garden Designer", mechanic: "Design with sides & symmetry", isBoss: true }
      ]
    },
    {
      id: "pattern_train",
      order: 9,
      title: "Pattern Train",
      subtitle: "Beads, +7 Rules, Growth & Tables",
      emoji: "🚂",
      islandBg: "from-orange-500 to-red-600",
      cardBg: "from-orange-50 to-red-100",
      accent: "orange",
      bossName: "Captain Choo-Choo",
      bossEmoji: "🚂",
      levels: [
        { level: 1, name: "Magic Bead Necklace", mechanic: "Complete & fix visual patterns" },
        { level: 2, name: "Number Train Cars", mechanic: "Complete +7, -6 & clever rules" },
        { level: 3, name: "Secret Rule Doors", mechanic: "Sort cards & deduce the rule" },
        { level: 4, name: "Growing Staircase", mechanic: "Predict next growing shape count" },
        { level: 5, name: "Create Your Pattern", mechanic: "Build a rule & fix a pet's try" },
        { level: 6, name: "Missing Sign or Number", mechanic: "Fill missing operators & values" },
        { level: 7, name: "Pattern Table", mechanic: "Spot row-to-row regularities" },
        { level: 8, name: "Boss: Express Train", mechanic: "Mixed pattern cars to the station", isBoss: true }
      ]
    },
    {
      id: "measure_graph",
      order: 10,
      title: "Measure & Graph",
      subtitle: "Rulers, Area, Weight, Charts & Luck",
      emoji: "📏",
      islandBg: "from-lime-500 to-emerald-600",
      cardBg: "from-lime-50 to-emerald-100",
      accent: "lime",
      bossName: "Kingdom Fair Host",
      bossEmoji: "🎪",
      levels: [
        { level: 1, name: "Ribbon Compare", mechanic: "Align & compare with helper string" },
        { level: 2, name: "Guess Then Measure", mechanic: "Estimate & measure in clips/blocks" },
        { level: 3, name: "Centimeter Ruler", mechanic: "Drag cm ruler & cut exact ribbon" },
        { level: 4, name: "Tile the Garden", mechanic: "Cover area with zero gaps" },
        { level: 5, name: "Market Weight Scale", mechanic: "Weigh & balance fruits" },
        { level: 6, name: "Pour the Magic Juice", mechanic: "Fill & compare jar capacities" },
        { level: 7, name: "Mystery Pictogram", mechanic: "Build 1:2, 1:5, 1:10 charts & read" },
        { level: 8, name: "Boss: Kingdom Fair", mechanic: "Measure, read charts & marble luck", isBoss: true }
      ]
    }
  ];

  const ACCESSORIES = [
    { id: "crown", name: "Star Crown", emoji: "👑", cost: 0 },
    { id: "wand", name: "Sparkle Wand", emoji: "🪄", cost: 5 },
    { id: "wings", name: "Fairy Wings", emoji: "🦋", cost: 10 },
    { id: "cape", name: "Rainbow Cape", emoji: "🌈", cost: 16 },
    { id: "hat", name: "Wizard Hat", emoji: "🧙‍♀️", cost: 22 },
    { id: "dragon", name: "Baby Dragon", emoji: "🐉", cost: 30 },
    { id: "unicorn_tiara", name: "Crystal Tiara", emoji: "💎", cost: 38 },
    { id: "owl_badge", name: "Wise Owl Cloak", emoji: "🦉", cost: 45 }
  ];

  const PET_CATALOG = [
    { id: "baby_unicorn", name: "Starlight", emoji: "🦄", cost: 0, phrase: "Starlight loves you, Amalia!" },
    { id: "fairy_bunny", name: "Clover", emoji: "🐰", cost: 8, phrase: "Clover hops with joy!" },
    { id: "star_kitten", name: "Mochi", emoji: "🐱", cost: 14, phrase: "Mochi purrs for you, Amalia!" },
    { id: "crystal_owl", name: "Pip", emoji: "🦉", cost: 20, phrase: "Hoot hoot! You are so smart!" },
    { id: "cloud_fox", name: "Sunny", emoji: "🦊", cost: 28, phrase: "Sunny wags her fluffy tail!" },
    { id: "rainbow_dragon", name: "Spark", emoji: "🐉", cost: 36, phrase: "Spark blows rainbow sparkles!" }
  ];

  const DECOR_CATALOG = [
    { id: "rainbow_tree", name: "Rainbow Tree", emoji: "🌳", cost: 0 },
    { id: "fairy_fountain", name: "Fairy Fountain", emoji: "⛲", cost: 10 },
    { id: "flower_swing", name: "Flower Swing", emoji: "🌸", cost: 16 },
    { id: "star_gazebo", name: "Star Gazebo", emoji: "✨", cost: 24 }
  ];

  const MEDAL_CATALOG = [
    { id: "first_quest", name: "First Quest", emoji: "🌟", desc: "Complete your very first mission" },
    { id: "star_25", name: "Star Collector", emoji: "💫", desc: "Earn 25 total stars" },
    { id: "star_100", name: "Kingdom Legend", emoji: "🏆", desc: "Earn 100 total stars" },
    { id: "boss_slayer", name: "Friendly Boss Champ", emoji: "👑", desc: "Complete any World Boss (Level 8)" },
    { id: "three_bosses", name: "Triple Crown", emoji: "💎", desc: "Complete 3 different World Bosses" },
    { id: "pet_friend", name: "Pet Bestie", emoji: "🐾", desc: "Adopt 2+ pets or feed a treat" },
    { id: "explorer_5", name: "World Explorer", emoji: "🗺️", desc: "Play in 5 different worlds" },
    { id: "streak_3", name: "Magic Streak", emoji: "🔥", desc: "Play 3 days in a row" }
  ];

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function dailyWorldOrder(dateKey) {
    const ids = WORLDS.map((w) => w.id);
    let hash = 0;
    for (let i = 0; i < dateKey.length; i++) hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
    const out = [];
    for (let k = 0; k < 3; k++) {
      out.push(ids[(hash + k * 3) % ids.length]);
    }
    return out;
  }

  function createEmptyWorldProgress() {
    const bestStars = {};
    for (let lv = 1; lv <= 8; lv++) bestStars[String(lv)] = 0;
    return { unlockedLevel: 1, correct: 0, total: 0, bestStars };
  }

  function createDefaultState() {
    const today = getTodayKey();
    const worlds = {};
    WORLDS.forEach((w) => {
      worlds[w.id] = createEmptyWorldProgress();
    });
    return {
      stars: 0,
      totalStarsEarned: 0,
      streakDays: 1,
      lastPlayedDate: today,
      soundEnabled: true,
      autoReadAloud: true,
      pin: "2019",
      dailyLimitMinutes: 0,
      dailyUsage: { date: today, questsToday: 0 },
      unlockedAccessories: ["crown"],
      equippedAccessory: "crown",
      worlds,
      recentMissions: [],
      questProgress: {},
      recentPuzzleSigs: {},
      sanctuary: {
        treats: 2,
        pets: [{ id: "baby_unicorn", unlocked: true, name: "Starlight", hearts: 3, lastFedDate: "" }],
        unlockedDecor: ["rainbow_tree"]
      },
      dailyAdventure: {
        date: today,
        stepsCompleted: [false, false, false],
        bonusClaimed: false,
        worldOrder: dailyWorldOrder(today)
      },
      medals: [],
      adaptiveLevel: 0,
      lastWorldId: "regrouping",
      surpriseDoneDate: ""
    };
  }

  function normalizeSanctuary(src) {
    const base = createDefaultState().sanctuary;
    if (!src || typeof src !== "object") return base;
    const treats = Number.isFinite(Number(src.treats)) ? Math.max(0, Math.round(Number(src.treats))) : base.treats;
    const rawPets = Array.isArray(src.pets) ? src.pets : [];
    const seen = new Set();
    const pets = [];
    rawPets.forEach((p) => {
      if (!p || typeof p !== "object" || typeof p.id !== "string" || seen.has(p.id)) return;
      seen.add(p.id);
      const cat = PET_CATALOG.find((c) => c.id === p.id);
      const h = Number(p.hearts);
      pets.push(Object.assign({}, p, {
        unlocked: p.unlocked !== false,
        name: (typeof p.name === "string" && p.name.trim()) ? p.name.trim().slice(0, 14) : (cat ? cat.name : p.id),
        hearts: Number.isFinite(h) ? Math.max(0, Math.min(MAX_PET_HEARTS, Math.round(h))) : 3,
        lastFedDate: typeof p.lastFedDate === "string" ? p.lastFedDate : ""
      }));
    });
    const uni = pets.find((p) => p.id === "baby_unicorn");
    if (!uni) pets.unshift({ id: "baby_unicorn", unlocked: true, name: "Starlight", hearts: 3, lastFedDate: "" });
    else uni.unlocked = true;
    const decor = (Array.isArray(src.unlockedDecor) ? src.unlockedDecor : []).filter((d, i, arr) => typeof d === "string" && arr.indexOf(d) === i);
    if (!decor.includes("rainbow_tree")) decor.unshift("rainbow_tree");
    return { treats, pets, unlockedDecor: decor };
  }

  function normalizeDailyAdventure(src) {
    const today = getTodayKey();
    if (!src || typeof src !== "object" || src.date !== today) {
      return { date: today, stepsCompleted: [false, false, false], bonusClaimed: false, worldOrder: dailyWorldOrder(today) };
    }
    const steps = [0, 1, 2].map((i) => !!(Array.isArray(src.stepsCompleted) && src.stepsCompleted[i]));
    const order = (Array.isArray(src.worldOrder) && src.worldOrder.length === 3 && src.worldOrder.every((id) => WORLDS.some((w) => w.id === id)))
      ? src.worldOrder
      : dailyWorldOrder(today);
    return Object.assign({}, src, { date: today, stepsCompleted: steps, bonusClaimed: !!src.bonusClaimed, worldOrder: order });
  }

  function normalizeState(raw) {
    const def = createDefaultState();
    if (!raw || typeof raw !== "object") return def;
    const out = Object.assign({}, def, raw);

    out.stars = Number.isFinite(Number(raw.stars)) ? Math.max(0, Math.round(Number(raw.stars))) : 0;
    out.totalStarsEarned = Number.isFinite(Number(raw.totalStarsEarned))
      ? Math.max(out.stars, Math.round(Number(raw.totalStarsEarned)))
      : out.stars;
    out.streakDays = Number.isFinite(Number(raw.streakDays)) ? Math.max(1, Math.round(Number(raw.streakDays))) : 1;
    out.soundEnabled = raw.soundEnabled !== false;
    out.autoReadAloud = raw.autoReadAloud !== false;
    out.pin = (typeof raw.pin === "string" && /^d{4}$/.test(raw.pin)) ? raw.pin : "2019";
    out.dailyLimitMinutes = 0;

    const du = (raw.dailyUsage && typeof raw.dailyUsage === "object") ? raw.dailyUsage : {};
    out.dailyUsage = {
      date: typeof du.date === "string" ? du.date : getTodayKey(),
      questsToday: Number.isFinite(Number(du.questsToday)) ? Math.max(0, Math.round(Number(du.questsToday))) : 0
    };

    const acc = Array.isArray(raw.unlockedAccessories) ? raw.unlockedAccessories.filter((x) => typeof x === "string") : ["crown"];
    if (!acc.includes("crown")) acc.unshift("crown");
    out.unlockedAccessories = Array.from(new Set(acc));
    out.equippedAccessory = (typeof raw.equippedAccessory === "string" && out.unlockedAccessories.includes(raw.equippedAccessory))
      ? raw.equippedAccessory
      : "crown";

    const mergedWorlds = {};
    const srcWorlds = (raw.worlds && typeof raw.worlds === "object") ? raw.worlds : {};
    WORLDS.forEach((w) => {
      const base = createEmptyWorldProgress();
      const s = srcWorlds[w.id];
      if (s && typeof s === "object") {
        const ul = Number(s.unlockedLevel);
        base.unlockedLevel = Number.isFinite(ul) ? Math.max(1, Math.min(8, Math.round(ul))) : 1;
        base.correct = Number.isFinite(Number(s.correct)) ? Math.max(0, Math.round(Number(s.correct))) : 0;
        base.total = Number.isFinite(Number(s.total)) ? Math.max(0, Math.round(Number(s.total))) : 0;
        if (s.bestStars && typeof s.bestStars === "object") {
          for (let lv = 1; lv <= 8; lv++) {
            const k = String(lv);
            const bv = Number(s.bestStars[k]);
            if (Number.isFinite(bv)) base.bestStars[k] = Math.max(0, Math.min(3, Math.round(bv)));
          }
        }
      }
      mergedWorlds[w.id] = base;
    });
    Object.keys(srcWorlds).forEach((k) => {
      if (!mergedWorlds[k]) mergedWorlds[k] = srcWorlds[k];
    });
    out.worlds = mergedWorlds;

    out.recentMissions = Array.isArray(raw.recentMissions) ? raw.recentMissions.slice(0, 40) : [];
    out.questProgress = (raw.questProgress && typeof raw.questProgress === "object") ? raw.questProgress : {};
    out.recentPuzzleSigs = (raw.recentPuzzleSigs && typeof raw.recentPuzzleSigs === "object") ? raw.recentPuzzleSigs : {};
    out.sanctuary = normalizeSanctuary(raw.sanctuary);
    out.dailyAdventure = normalizeDailyAdventure(raw.dailyAdventure);
    out.medals = Array.isArray(raw.medals) ? Array.from(new Set(raw.medals.filter((m) => typeof m === "string"))) : [];
    out.adaptiveLevel = [-1, 0, 1].includes(raw.adaptiveLevel) ? raw.adaptiveLevel : 0;
    out.lastWorldId = WORLDS.some((w) => w.id === raw.lastWorldId) ? raw.lastWorldId : "regrouping";
    out.surpriseDoneDate = typeof raw.surpriseDoneDate === "string" ? raw.surpriseDoneDate : "";

    return out;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function evaluateMedals(state) {
    const earned = new Set(state.medals || []);
    const newly = [];
    const add = (id) => { if (!earned.has(id)) { earned.add(id); newly.push(id); } };
    if ((state.recentMissions || []).length >= 1) add("first_quest");
    if ((state.totalStarsEarned || 0) >= 25) add("star_25");
    if ((state.totalStarsEarned || 0) >= 100) add("star_100");
    const bossesDone = WORLDS.filter((w) => ((state.worlds[w.id] && state.worlds[w.id].bestStars && state.worlds[w.id].bestStars["8"]) || 0) > 0).length;
    if (bossesDone >= 1) add("boss_slayer");
    if (bossesDone >= 3) add("three_bosses");
    const pets = (state.sanctuary && state.sanctuary.pets) || [];
    if (pets.length >= 2 || pets.some((p) => p.lastFedDate)) add("pet_friend");
    const worldsPlayed = WORLDS.filter((w) => ((state.worlds[w.id] && state.worlds[w.id].total) || 0) > 0).length;
    if (worldsPlayed >= 5) add("explorer_5");
    if ((state.streakDays || 1) >= 3) add("streak_3");
    state.medals = Array.from(earned);
    return newly;
  }

  let sbClient = null;
  let syncStatusText = "Saved locally";

  function initSupabase(onRemoteMerged) {
    try {
      const url = (window.SUPABASE_URL || "").trim();
      const key = (window.SUPABASE_ANON_KEY || "").trim();
      if (url && key && window.supabase && window.supabase.createClient) {
        sbClient = window.supabase.createClient(url, key);
        syncStatusText = "Supabase connected";
        pullFromSupabase(onRemoteMerged);
      }
    } catch (e) {
      sbClient = null;
    }
  }

  async function pushToSupabase(state, lastMission) {
    if (!sbClient) return;
    try {
      await sbClient.from("amalia_progress").upsert({
        profile_id: "amalia",
        state_json: state,
        updated_at: new Date().toISOString()
      }, { onConflict: "profile_id" });
      if (lastMission) {
        await sbClient.from("amalia_mission_logs").insert({
          profile_id: "amalia",
          world_title: lastMission.worldTitle,
          level: lastMission.level,
          score: lastMission.score,
          total: lastMission.total,
          stars: lastMission.stars
        });
      }
      syncStatusText = "Synced " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      syncStatusText = "Offline (saved locally)";
    }
  }

  async function pullFromSupabase(onRemoteMerged) {
    if (!sbClient) return;
    try {
      const { data, error } = await sbClient
        .from("amalia_progress")
        .select("state_json")
        .eq("profile_id", "amalia")
        .maybeSingle();
      if (!error && data && data.state_json && typeof onRemoteMerged === "function") {
        onRemoteMerged(data.state_json);
      }
      syncStatusText = "Synced with Supabase";
    } catch (e) {
      syncStatusText = "Offline (saved locally)";
    }
  }

  function rememberPuzzleSig(state, key, sig) {
    if (!state.recentPuzzleSigs) state.recentPuzzleSigs = {};
    const list = Array.isArray(state.recentPuzzleSigs[key]) ? state.recentPuzzleSigs[key] : [];
    list.push(sig);
    state.recentPuzzleSigs[key] = list.slice(-24);
  }

  function isRecentPuzzleSig(state, key, sig) {
    const list = (state.recentPuzzleSigs && state.recentPuzzleSigs[key]) || [];
    return list.includes(sig);
  }

  global.AMALIA_STATE = {
    STORAGE_KEY,
    MAX_PET_HEARTS,
    WORLDS,
    ACCESSORIES,
    PET_CATALOG,
    DECOR_CATALOG,
    MEDAL_CATALOG,
    getTodayKey,
    dailyWorldOrder,
    createDefaultState,
    normalizeState,
    normalizeSanctuary,
    normalizeDailyAdventure,
    loadState,
    saveState,
    evaluateMedals,
    initSupabase,
    pushToSupabase,
    pullFromSupabase,
    rememberPuzzleSig,
    isRecentPuzzleSig,
    getSyncStatus: () => syncStatusText
  };
})(window);
