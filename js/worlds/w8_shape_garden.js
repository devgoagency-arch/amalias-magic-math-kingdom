/* World 8: Shape Garden (shape_garden) — 8 Distinct Levels + Garden Guardian Boss */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W = global.AMALIA_WIDGETS;

  function genLevel(level) {
    switch (level) {
      case 1: return genL1Tangram();
      case 2: return genL2Geoboard();
      case 3: return genL3ShapeHunter();
      case 4: return genL4ButterflyMirror();
      case 5: return genL5ShadowBox3D();
      case 6: return genL6GuideRobot();
      case 7: return genL7TreasureMap();
      case 8: return genL8GardenBoss();
      default: return genL1Tangram();
    }
  }

  function genL1Tangram() {
    const puzzles = [
      { animal: "Magic Cat 🐱", pieces: ["2 Triangles (ears)", "1 Square (head)", "1 Large Triangle (body)"], missing: "Square (4 equal sides)", choices: ["Square (4 equal sides)", "Circle (0 sides)", "Hexagon (6 sides)", "Pentagon (5 sides)"] },
      { animal: "Swimming Fish 🐟", pieces: ["1 Square (body)", "1 Triangle (tail)"], missing: "Triangle (3 sides)", choices: ["Triangle (3 sides)", "Pentagon (5 sides)", "Octagon (8 sides)", "Circle (0 sides)"] },
      { animal: "Rocket House 🚀", pieces: ["1 Rectangle (walls)", "1 Triangle (roof)"], missing: "Rectangle (4 sides, 4 square corners)", choices: ["Rectangle (4 sides, 4 square corners)", "Triangle (3 sides)", "Circle (0 sides)", "Hexagon (6 sides)"] }
    ];
    const p = H.pick(puzzles);
    return {
      sig: "w8l1-" + p.animal,
      badge: "Animal Tangram 🧩",
      prompt: "To finish the " + p.animal + " tangram, which shape piece fits the glowing outline?",
      spoken: "Which tangram shape completes the " + p.animal.replace(/[^a-zA-Z ]/g, "") + "?",
      interactionType: "drag",
      answer: p.missing,
      choices: H.shuffle(p.choices),
      visualHtml:
        '<div class="max-w-sm mx-auto bg-cyan-50 rounded-3xl p-4 border-2 border-cyan-300 text-center space-y-2">' +
          '<div class="font-display text-2xl font-bold text-cyan-950">' + p.animal + '</div>' +
          '<div class="text-sm font-bold text-cyan-800">Parts needed: ' + p.pieces.join(" + ") + '</div>' +
        '</div>',
      hints: [
        "Count the sides and corners needed for the missing piece!",
        "Look for: " + p.missing + "."
      ]
    };
  }

  function genL2Geoboard() {
    const shapes = [
      { name: "Triangle", sides: 3 },
      { name: "Quadrilateral (4 corners)", sides: 4 },
      { name: "Pentagon (5 corners)", sides: 5 }
    ];
    const s = H.pick(shapes);
    return {
      sig: "w8l2-" + s.sides,
      badge: "Peg Geoboard 📍",
      prompt: "Tap pegs on the Geoboard to stretch a rubber band into a " + s.name + " (" + s.sides + " corners)!",
      spoken: "Tap " + s.sides + " pegs to make a " + s.name + "!",
      interactionType: "custom",
      answer: String(s.sides),
      targetSides: s.sides,
      validate: function (pegs) {
        if (pegs.length !== s.sides) return false;
        // Ensure not all collinear on same row or same col
        const sameR = pegs.every((p) => p.r === pegs[0].r);
        const sameC = pegs.every((p) => p.c === pegs[0].c);
        return !sameR && !sameC;
      },
      hints: [
        "A " + s.name + " has exactly " + s.sides + " vertices (corners).",
        "Make sure the pegs are not all in one straight line!"
      ],
      mount: function (el, q, api) { W.mountGeoboard(el, q, api); }
    };
  }

  function genL3ShapeHunter() {
    const poly = H.pick([
      { name: "Triangle", sides: 3, pts: "60,12 108,100 12,100" },
      { name: "Pentagon", sides: 5, pts: "60,10 108,45 90,102 30,102 12,45" },
      { name: "Hexagon", sides: 6, pts: "60,10 104,35 104,85 60,110 16,85 16,35" },
      { name: "Octagon", sides: 8, pts: "42,10 78,10 108,40 108,76 78,106 42,106 12,76 12,40" }
    ]);
    return {
      sig: "w8l3-" + poly.name,
      badge: "Shape Hunter 🔍",
      prompt: "Count every side and corner! How many sides does this " + poly.name + " have?",
      spoken: "How many sides does this " + poly.name + " have?",
      interactionType: "bubbles",
      answer: String(poly.sides),
      choices: H.makeNumericChoices(poly.sides, [-2, -1, 1, 2, 3], 3),
      visualHtml: '<svg viewBox="0 0 120 120" width="140" height="140" class="mx-auto"><polygon points="' + poly.pts + '" fill="#a5f3fc" stroke="#0e7490" stroke-width="4"/></svg>',
      hints: [
        "Touch each flat edge around the shape one by one.",
        "A " + poly.name + " has " + poly.sides + " sides and " + poly.sides + " corners!"
      ]
    };
  }

  function genL4ButterflyMirror() {
    const patterns = [
      [[0,1,0],[1,1,1],[0,1,1],[1,0,1]],
      [[1,0,0],[1,1,0],[0,1,1],[0,1,0]],
      [[0,0,1],[0,1,1],[1,1,1],[0,0,1]]
    ];
    const pat = H.pick(patterns);
    return {
      sig: "w8l4-" + pat.flat().join(""),
      badge: "Butterfly Mirror 🦋",
      prompt: "Paint the right side so it is a PERFECT mirror reflection of the pink butterfly wing!",
      spoken: "Complete the symmetric butterfly wing and tap Fold and Check!",
      interactionType: "custom",
      answer: "symmetric",
      pattern: pat,
      hints: [
        "Squares right next to the gold mirror line reflect right next to the gold line!",
        "Squares at the far left edge reflect at the far right edge."
      ],
      mount: function (el, q, api) { W.mountSymmetryMirror(el, q, api); }
    };
  }

  function genL5ShadowBox3D() {
    const solid = H.pick([
      { name: "Cube", emoji: "🎲", clue: "6 flat square faces, 12 edges, 8 corners (like a dice!)" },
      { name: "Cylinder", emoji: "🥫", clue: "2 flat circle faces and 1 curved surface (like a soup can!)" },
      { name: "Sphere", emoji: "⚽", clue: "0 flat faces, 0 corners, rolls in every direction (like a ball!)" },
      { name: "Cone", emoji: "🍦", clue: "1 flat circle face and 1 pointy vertex (like an ice cream cone!)" }
    ]);
    return {
      sig: "w8l5-" + solid.name,
      badge: "3D Shadow Box 📦",
      prompt: "Mystery 3D Solid: " + solid.clue + " Which 3D shape is it?",
      spoken: solid.clue + " Which 3D shape is it?",
      interactionType: "drag",
      answer: solid.name,
      choices: H.shuffle(["Cube", "Cylinder", "Sphere", "Cone"]),
      visualHtml: '<div class="text-center text-6xl my-2">' + solid.emoji + '</div>',
      hints: [
        "Picture the real-world object in your hands!",
        "It is a " + solid.name + "!"
      ]
    };
  }

  function genL6GuideRobot() {
    const goal = { r: H.randInt(0, 1), c: H.randInt(3, 4) };
    const start = { r: 4, c: 0 };
    const walls = [{ r: 2, c: 1 }, { r: 2, c: 2 }, { r: 3, c: 3 }];
    return {
      sig: "w8l6-" + goal.r + "-" + goal.c,
      badge: "Guide the Robot 🤖",
      prompt: "Tap the arrow buttons to steer the robot around the rocks to the glowing gem 💎!",
      spoken: "Guide the robot around the rocks to reach the diamond!",
      interactionType: "custom",
      answer: goal.r + "," + goal.c,
      start: start,
      goal: goal,
      walls: walls,
      showGoal: true,
      tapTargetMode: false,
      avatar: "🤖",
      hints: [
        "Tap ⬆️ to move UP and ➡️ to move RIGHT!",
        "When the robot lands on the 💎, tap Check Position!"
      ],
      mount: function (el, q, api) { W.mountGridNavigator(el, q, api); }
    };
  }

  function genL7TreasureMap() {
    const start = { r: 3, c: 1 };
    const rightSteps = H.randInt(1, 3);
    const upSteps = H.randInt(1, 3);
    const goal = { r: start.r - upSteps, c: start.c + rightSteps };
    return {
      sig: "w8l7-" + rightSteps + "-" + upSteps,
      badge: "Hidden Treasure Map 🗺️",
      prompt: "Start at the star ⭐. Go " + rightSteps + " steps RIGHT and " + upSteps + " steps UP. Tap the hidden treasure square!",
      spoken: "Start at the star. Go " + rightSteps + " steps right and " + upSteps + " steps up. Tap the treasure!",
      interactionType: "custom",
      answer: goal.r + "," + goal.c,
      start: start,
      goal: goal,
      walls: [],
      showGoal: false,
      tapTargetMode: true,
      avatar: "⭐",
      hints: [
        "Count " + rightSteps + " boxes to the right of ⭐.",
        "From there, count " + upSteps + " boxes straight up!"
      ],
      mount: function (el, q, api) { W.mountGridNavigator(el, q, api); }
    };
  }

  function genL8GardenBoss() {
    const pat = [[1,0,1],[1,1,0],[0,1,1],[1,1,1]];
    return {
      sig: "w8l8-" + H.randInt(1, 50),
      badge: "🐢 BOSS: Garden Guardian",
      prompt: "Complete the Royal Symmetric Flowerbed for the Garden Guardian!",
      spoken: "Mirror the royal flowerbed across the golden line!",
      interactionType: "custom",
      answer: "symmetric",
      pattern: pat,
      hints: [
        "Reflect every pink square across the golden mirror line.",
        "Tap Fold & Check when both sides match!"
      ],
      mount: function (el, q, api) { W.mountSymmetryMirror(el, q, api); }
    };
  }

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.shape_garden = { genLevel: genLevel, notebook: { 1: "closed", 2: "closed", 3: "closed", 4: "closed", 5: "closed", 6: "closed", 7: "closed", 8: "closed" } };
})(window);
