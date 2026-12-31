/* World 8: Shape Garden (shape_garden) — 20X Visual Geometry World
 * 8 Distinct Manipulative Levels + Garden Guardian Boss (Zero Pick-1-of-4)
 */
(function (global) {
  "use strict";

  const H = global.AMALIA_HELPERS;
  const W8 = (global.AMALIA_WORLD_WIDGETS && global.AMALIA_WORLD_WIDGETS.w8) || {};

  // ---- LEVEL 1: ANIMAL TANGRAM (Real 7-piece Drag, Rotate, Flip & Snap) ----
  function genL1(diff, idx) {
    const animals = [
      {
        id: "fish", name: "Swimming Fish", emoji: "🐟", eyePos: { x: 266, y: 124 },
        slots: [
          { type: "big1", x: 184, y: 100, targetRot: 180, startPlaced: true },
          { type: "big2", x: 184, y: 158, targetRot: 0, startRot: 90 },
          { type: "sq",   x: 262, y: 129, targetRot: 45, startRot: 0 },
          { type: "med",  x: 78,  y: 129, targetRot: 270, startRot: 180 },
          { type: "sm1",  x: 184, y: 56,  targetRot: 180, startPlaced: true },
          { type: "sm2",  x: 184, y: 202, targetRot: 0, startRot: 90 },
          { type: "para", x: 118, y: 129, targetRot: 90, targetFlip: 1, startRot: 0, startFlip: 1 }
        ]
      },
      {
        id: "cat", name: "Curious Cat", emoji: "🐱", eyePos: { x: 122, y: 80 },
        slots: [
          { type: "sq",   x: 130, y: 82,  targetRot: 45, startPlaced: true },
          { type: "sm1",  x: 108, y: 46,  targetRot: 180, startRot: 90 },
          { type: "sm2",  x: 152, y: 46,  targetRot: 180, startRot: 0 },
          { type: "big1", x: 164, y: 156, targetRot: 270, startRot: 180 },
          { type: "big2", x: 220, y: 172, targetRot: 180, startRot: 0 },
          { type: "med",  x: 142, y: 134, targetRot: 0, startRot: 90 },
          { type: "para", x: 284, y: 148, targetRot: 315, targetFlip: 1, startRot: 45, startFlip: 1 }
        ]
      },
      {
        id: "rabbit", name: "Jumping Rabbit", emoji: "🐰", eyePos: { x: 138, y: 86 },
        thinking: true,
        slots: [
          { type: "sq",   x: 150, y: 90,  targetRot: 0, startRot: 45 },
          { type: "para", x: 136, y: 42,  targetRot: 45, targetFlip: 1, startRot: 0, startFlip: -1 },
          { type: "sm1",  x: 170, y: 48,  targetRot: 180, startRot: 0 },
          { type: "big1", x: 204, y: 150, targetRot: 180, startRot: 90 },
          { type: "big2", x: 170, y: 178, targetRot: 0, startRot: 180 },
          { type: "med",  x: 254, y: 184, targetRot: 90, startRot: 0 },
          { type: "sm2",  x: 276, y: 152, targetRot: 270, startRot: 90 }
        ]
      },
      {
        id: "swan", name: "Swimming Swan", emoji: "🦢", eyePos: { x: 158, y: 46 },
        slots: [
          { type: "big1", x: 200, y: 146, targetRot: 180, startRot: 90 },
          { type: "big2", x: 200, y: 194, targetRot: 0, startRot: 90 },
          { type: "med",  x: 132, y: 152, targetRot: 270, startRot: 0 },
          { type: "sq",   x: 122, y: 104, targetRot: 45, startRot: 0 },
          { type: "para", x: 134, y: 68,  targetRot: 90, targetFlip: 1, startRot: 0, startFlip: 1 },
          { type: "sm1",  x: 164, y: 46,  targetRot: 0, startRot: 180 },
          { type: "sm2",  x: 274, y: 164, targetRot: 180, startRot: 0 }
        ]
      },
      {
        id: "fox", name: "Garden Fox", emoji: "🦊", eyePos: { x: 118, y: 108 },
        thinking: true,
        slots: [
          { type: "sq",   x: 124, y: 110, targetRot: 45, startRot: 0 },
          { type: "sm1",  x: 106, y: 68,  targetRot: 180, startRot: 90 },
          { type: "sm2",  x: 142, y: 68,  targetRot: 180, startRot: 0 },
          { type: "big1", x: 196, y: 146, targetRot: 0, startRot: 90 },
          { type: "big2", x: 196, y: 196, targetRot: 180, startRot: 270 },
          { type: "med",  x: 146, y: 166, targetRot: 90, startRot: 0 },
          { type: "para", x: 280, y: 132, targetRot: 315, targetFlip: -1, startRot: 45, startFlip: 1 }
        ]
      },
      {
        id: "turtle", name: "Magic Turtle", emoji: "🐢", eyePos: { x: 280, y: 130 },
        slots: [
          { type: "big1", x: 190, y: 112, targetRot: 180, startRot: 90 },
          { type: "big2", x: 190, y: 168, targetRot: 0, startRot: 270 },
          { type: "sq",   x: 268, y: 136, targetRot: 0, startRot: 45 },
          { type: "med",  x: 126, y: 140, targetRot: 270, startRot: 90 },
          { type: "sm1",  x: 228, y: 206, targetRot: 180, startRot: 0 },
          { type: "sm2",  x: 148, y: 206, targetRot: 180, startRot: 90 },
          { type: "para", x: 86,  y: 156, targetRot: 0, targetFlip: 1, startRot: 90, startFlip: 1 }
        ]
      }
    ];
    const a = animals[(idx || 0) % animals.length];
    return {
      sig: "w8-l1-" + a.id + "-" + idx,
      badge: "Animal Tangram 🧩",
      prompt: a.thinking
        ? "Rotate and flip all 7 pieces to build the " + a.name + "!"
        : "Drag the tangram pieces to fill the " + a.name + "!",
      spoken: "Build the " + a.name + "! Drag, rotate, and flip the seven pieces until it reaches one hundred percent.",
      interactionType: "custom",
      animalName: a.name,
      animalEmoji: a.emoji,
      eyePos: a.eyePos,
      slots: a.slots,
      showDemo: idx === 0,
      answer: "100%",
      storyOpener: idx === 0 ? {
        artIcon: "fish",
        title: "Wake Up the Tangram Animals!",
        line: "Seven magic shapes can turn into any animal! Can you place all seven tans to wake up the Swimming Fish?",
        spoken: "Seven magic shapes can turn into any animal! Can you place all seven tans to wake up the Swimming Fish?",
        cta: "Build Animals! 🧩"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Pip's Tangram Trick!",
        text: "Place the two BIG triangles first! They fill half the animal, and the small shapes snap right into the spaces left.",
        spoken: "Place the two big triangles first! They fill half the animal, and the small shapes snap right in."
      } : null,
      hints: [
        "Match the shape size first: big triangles go in the biggest spaces!",
        "Tap Rotate ↻ 45° until your piece points the same way as the shadow.",
        "For the teal parallelogram, try tapping Flip ⇄ if rotating isn't enough!"
      ],
      onHintStep: (stepIdx, stage) => { if (typeof stage._qRef?._onHint === "function") stage._qRef._onHint(stepIdx); },
      mount: (stage, q, api) => {
        stage._qRef = q;
        W8.mountAnimalTangram(stage, q, api);
      }
    };
  }

  // ---- LEVEL 2: PEG GEOBOARD (Large Pegs, Rubber Band Polygons + Thinking Challenges) ----
  function genL2(diff, idx) {
    const challenges = [
      {
        id: "tri", shapeName: "Triangle", targetSides: 3, bandColor: "#ec4899",
        prompt: "Stretch a Triangle with 3 corners!",
        spoken: "Tap three pegs to stretch a triangle with three sides and three corners!",
        sampleSolution: [{ r: 0, c: 1 }, { r: 3, c: 0 }, { r: 3, c: 3 }],
        validate: (pts) => pts.length === 3 && W8.isSimplePolygon(pts)
      },
      {
        id: "sq", shapeName: "Square", targetSides: 4, bandColor: "#0ea5e9",
        prompt: "Stretch a Square with 4 equal sides!",
        spoken: "Make a square! All four sides must be equal with four square corners.",
        sampleSolution: [{ r: 1, c: 1 }, { r: 1, c: 3 }, { r: 3, c: 3 }, { r: 3, c: 1 }],
        customFailMsg: "A square needs 4 EQUAL sides and 4 square corners!",
        validate: (pts) => W8.isSquarePts(pts)
      },
      {
        id: "diff-rect", shapeName: "Different Rectangle", targetSides: 4, bandColor: "#8b5cf6",
        prompt: "Make a DIFFERENT Rectangle than Pip's!",
        spoken: "Pip made a tall rectangle. Can you make a different rectangle, like a wide one?",
        ghostPegs: [{ r: 0, c: 0 }, { r: 0, c: 1 }, { r: 3, c: 1 }, { r: 3, c: 0 }],
        ghostLabel: true,
        sampleSolution: [{ r: 1, c: 0 }, { r: 1, c: 3 }, { r: 2, c: 3 }, { r: 2, c: 0 }],
        customFailMsg: "Make a rectangle with 4 square corners that is NOT the exact same shape as Pip's!",
        validate: (pts) => {
          if (!W8.isRectanglePts(pts)) return false;
          const w = Math.max(...pts.map((p) => p.c)) - Math.min(...pts.map((p) => p.c));
          const h = Math.max(...pts.map((p) => p.r)) - Math.min(...pts.map((p) => p.r));
          return !(w === 1 && h === 3);
        }
      },
      {
        id: "pent", shapeName: "Pentagon", targetSides: 5, bandColor: "#10b981",
        prompt: "Build a 5-sided Pentagon house!",
        spoken: "Stretch the rubber band around five pegs to build a pentagon!",
        sampleSolution: [{ r: 0, c: 1 }, { r: 1, c: 3 }, { r: 3, c: 3 }, { r: 3, c: 0 }, { r: 1, c: 0 }],
        validate: (pts) => pts.length === 5 && W8.isSimplePolygon(pts)
      },
      {
        id: "fix-clover", shapeName: "Real Triangle", targetSides: 3, bandColor: "#f97316",
        prompt: "Clover made a straight line! Fix it into a Triangle!",
        spoken: "Oops! Clover put three pegs in a straight line. Move one peg to make a real triangle!",
        startPegs: [{ r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 3 }],
        sampleSolution: [{ r: 1, c: 0 }, { r: 3, c: 1 }, { r: 1, c: 3 }],
        customFailMsg: "Tap one of Clover's pegs to remove it, then tap a peg above or below the line!",
        validate: (pts) => pts.length === 3 && W8.isSimplePolygon(pts)
      },
      {
        id: "hex", shapeName: "Hexagon", targetSides: 6, bandColor: "#a855f7",
        prompt: "Build a 6-sided Hexagon gem!",
        spoken: "Stretch six corners to create a sparkling six-sided hexagon!",
        sampleSolution: [{ r: 0, c: 1 }, { r: 0, c: 2 }, { r: 1, c: 3 }, { r: 3, c: 2 }, { r: 3, c: 1 }, { r: 1, c: 0 }],
        validate: (pts) => pts.length === 6 && W8.isSimplePolygon(pts)
      }
    ];
    const ch = challenges[(idx || 0) % challenges.length];
    return {
      sig: "w8-l2-" + ch.id + "-" + idx,
      badge: "Peg Geoboard 📍",
      prompt: ch.prompt,
      spoken: ch.spoken,
      interactionType: "custom",
      rows: 4, cols: 4,
      shapeName: ch.shapeName,
      targetSides: ch.targetSides,
      bandColor: ch.bandColor,
      ghostPegs: ch.ghostPegs,
      ghostLabel: ch.ghostLabel,
      startPegs: ch.startPegs,
      sampleSolution: ch.sampleSolution,
      customFailMsg: ch.customFailMsg,
      validate: ch.validate,
      showDemo: idx === 0,
      answer: String(ch.targetSides),
      storyOpener: idx === 0 ? {
        artIcon: "flower",
        title: "Stretch the Magic Rubber Bands!",
        line: "Every garden bed needs a special polygon shape! Tap pegs in order to stretch a glowing band.",
        spoken: "Every garden bed needs a special polygon shape! Tap pegs in order to stretch a glowing rubber band.",
        cta: "Stretch Bands! 📍"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Same Name, Many Shapes!",
        text: "A triangle can be tall, wide, or tilted — as long as it has 3 straight sides and 3 corners!",
        spoken: "A triangle can be tall, wide, or tilted, as long as it has three straight sides and three corners!"
      } : null,
      hints: [
        "Count the corners as you tap! You need " + ch.targetSides + " corners.",
        "Tap pegs in a loop around the outside so the rubber band never crosses itself.",
        "Follow the glowing yellow dots on the board!"
      ],
      onHintStep: (stepIdx, stage) => { if (typeof stage._qRef?._onHint === "function") stage._qRef._onHint(stepIdx); },
      mount: (stage, q, api) => {
        stage._qRef = q;
        W8.mountMagicGeoboard(stage, q, api);
      }
    };
  }

  // ---- LEVEL 3: GARDEN SHAPE HUNTER (Tap Hidden Shapes in Rich Illustrated Scenes) ----
  function genL3(diff, idx) {
    const scenes = [
      {
        id: "fairy-house", sceneTitle: "Fairy Garden Cottage", sceneEmoji: "🏡",
        targetKind: "triangle", targetLabel: "Triangle", targetRule: "3 sides",
        prompt: "Tap ALL hidden Triangles in the cottage!",
        spoken: "Find and tap all the triangles hidden in the fairy garden cottage!",
        sceneItems: [
          { svgType: "rect", x: 165, y: 145, w: 170, h: 120, fill: "#fef08a", kind: "rectangle", kindLabel: "Rectangle", lx: 250, ly: 205 },
          { svgType: "polygon", points: "150,145 250,65 350,145", fill: "#f43f5e", kind: "triangle", kindLabel: "Triangle", lx: 250, ly: 118 },
          { svgType: "rect", x: 228, y: 200, w: 44, h: 65, fill: "#b45309", kind: "rectangle", kindLabel: "Rectangle", lx: 250, ly: 232 },
          { svgType: "circle", cx: 250, cy: 115, r: 16, fill: "#bae6fd", kind: "circle", kindLabel: "Circle", lx: 250, ly: 115 },
          // Pine tree left (2 triangles!)
          { svgType: "polygon", points: "45,215 95,135 145,215", fill: "#16a34a", kind: "triangle", kindLabel: "Triangle", lx: 95, ly: 185 },
          { svgType: "polygon", points: "58,158 95,95 132,158", fill: "#22c55e", kind: "triangle", kindLabel: "Triangle", lx: 95, ly: 136 },
          // Pennant flag right (triangle!)
          { svgType: "polygon", points: "420,120 495,148 420,176", fill: "#a855f7", kind: "triangle", kindLabel: "Triangle", lx: 448, ly: 148 },
          { svgType: "circle", cx: 490, cy: 58, r: 26, fill: "#fde047", kind: "circle", kindLabel: "Circle", lx: 490, ly: 58 }
        ],
        sceneBackdropSvg: '<rect x="87" y="215" width="16" height="50" fill="#78350f"/><rect x="414" y="120" width="8" height="145" fill="#475569"/>'
      },
      {
        id: "sailboat", sceneTitle: "Crystal Lake Boat", sceneEmoji: "⛵",
        targetKind: "triangle", targetLabel: "Triangle", targetRule: "3 sides",
        prompt: "Tap ALL Triangles on the sailboat scene!",
        spoken: "Tap every triangle you spot on the sailboat and mountains!",
        sceneItems: [
          { svgType: "polygon", points: "40,190 120,85 200,190", fill: "#94a3b8", kind: "triangle", kindLabel: "Triangle", lx: 120, ly: 150 },
          { svgType: "polygon", points: "390,190 465,95 540,190", fill: "#64748b", kind: "triangle", kindLabel: "Triangle", lx: 465, ly: 152 },
          { svgType: "polygon", points: "275,65 275,185 190,185", fill: "#ec4899", kind: "triangle", kindLabel: "Triangle", lx: 245, ly: 152 },
          { svgType: "polygon", points: "285,82 355,185 285,185", fill: "#38bdf8", kind: "triangle", kindLabel: "Triangle", lx: 308, ly: 155 },
          { svgType: "rect", x: 185, y: 192, w: 175, h: 40, rx: 12, fill: "#92400e", kind: "rectangle", kindLabel: "Rectangle", lx: 272, ly: 212 },
          { svgType: "circle", cx: 485, cy: 52, r: 24, fill: "#fde047", kind: "circle", kindLabel: "Circle", lx: 485, ly: 52 }
        ],
        sceneBackdropSvg: '<rect x="0" y="218" width="560" height="102" fill="#38bdf8" opacity="0.65"/><rect x="275" y="60" width="8" height="135" fill="#78350f"/>'
      },
      {
        id: "mosaic-star", sceneTitle: "Magic Kite Mosaic", sceneEmoji: "🪁",
        targetKind: "triangle", targetLabel: "Triangle", targetRule: "3 sides — even inside big shapes!",
        prompt: "Look INSIDE the kite! Tap ALL 5 Triangles!",
        spoken: "A big kite is made of smaller triangles! Look inside and tap all five triangles.",
        sceneItems: [
          // Kite split into 4 triangles!
          { svgType: "polygon", points: "280,55 185,145 280,145", fill: "#f472b6", kind: "triangle", kindLabel: "Triangle", lx: 248, ly: 120 },
          { svgType: "polygon", points: "280,55 375,145 280,145", fill: "#38bdf8", kind: "triangle", kindLabel: "Triangle", lx: 312, ly: 120 },
          { svgType: "polygon", points: "280,255 185,145 280,145", fill: "#fbbf24", kind: "triangle", kindLabel: "Triangle", lx: 248, ly: 175 },
          { svgType: "polygon", points: "280,255 375,145 280,145", fill: "#a78bfa", kind: "triangle", kindLabel: "Triangle", lx: 312, ly: 175 },
          // Tail bow triangle
          { svgType: "polygon", points: "430,220 495,195 495,255", fill: "#34d399", kind: "triangle", kindLabel: "Triangle", lx: 472, ly: 224 },
          // Distractors
          { svgType: "circle", cx: 88, cy: 74, r: 28, fill: "#fde047", kind: "circle", kindLabel: "Circle", lx: 88, ly: 74 },
          { svgType: "rect", x: 52, y: 210, w: 72, h: 52, fill: "#fb923c", kind: "rectangle", kindLabel: "Rectangle", lx: 88, ly: 236 }
        ],
        sceneBackdropSvg: '<path d="M280,255 Q350,295 430,225" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="6,5"/>'
      },
      {
        id: "beehive-garden", sceneTitle: "Honeybee Flower Garden", sceneEmoji: "🐝",
        targetKind: "hexagon", targetLabel: "Hexagon", targetRule: "6 sides",
        prompt: "Tap ALL 6-sided Hexagons in the beehive!",
        spoken: "Bees build six-sided hexagons! Tap every hexagon in the garden.",
        sceneItems: [
          { svgType: "polygon", points: "160,110 190,90 220,110 220,145 190,165 160,145", fill: "#fbbf24", kind: "hexagon", kindLabel: "Hexagon", lx: 190, ly: 128 },
          { svgType: "polygon", points: "225,110 255,90 285,110 285,145 255,165 225,145", fill: "#f59e0b", kind: "hexagon", kindLabel: "Hexagon", lx: 255, ly: 128 },
          { svgType: "polygon", points: "192,168 222,148 252,168 252,203 222,223 192,203", fill: "#fcd34d", kind: "hexagon", kindLabel: "Hexagon", lx: 222, ly: 186 },
          { svgType: "polygon", points: "380,150 415,130 450,150 450,190 415,210 380,190", fill: "#a78bfa", kind: "hexagon", kindLabel: "Hexagon", lx: 415, ly: 170 },
          { svgType: "rect", x: 55, y: 170, w: 68, h: 68, fill: "#38bdf8", kind: "rectangle", kindLabel: "Square", lx: 89, ly: 204 },
          { svgType: "circle", cx: 470, cy: 70, r: 28, fill: "#fde047", kind: "circle", kindLabel: "Circle", lx: 470, ly: 70 },
          { svgType: "polygon", points: "310,235 350,165 390,235", fill: "#34d399", kind: "triangle", kindLabel: "Triangle", lx: 350, ly: 210 }
        ],
        sceneBackdropSvg: ''
      },
      {
        id: "robot-park", sceneTitle: "Flower Robot Park", sceneEmoji: "🤖",
        targetKind: "circle", targetLabel: "Circle", targetRule: "round with 0 corners",
        prompt: "Tap ALL Circles in the park!",
        spoken: "Tap every round circle hidden in the robot park!",
        sceneItems: [
          { svgType: "circle", cx: 88, cy: 64, r: 28, fill: "#fde047", kind: "circle", kindLabel: "Circle", lx: 88, ly: 64 },
          { svgType: "circle", cx: 220, cy: 258, r: 24, fill: "#475569", kind: "circle", kindLabel: "Circle", lx: 220, ly: 258 },
          { svgType: "circle", cx: 320, cy: 258, r: 24, fill: "#475569", kind: "circle", kindLabel: "Circle", lx: 320, ly: 258 },
          { svgType: "circle", cx: 455, cy: 135, r: 30, fill: "#f472b6", kind: "circle", kindLabel: "Circle", lx: 455, ly: 135 },
          { svgType: "rect", x: 195, y: 140, w: 150, h: 100, fill: "#38bdf8", kind: "rectangle", kindLabel: "Rectangle", lx: 270, ly: 190 },
          { svgType: "polygon", points: "230,140 270,82 310,140", fill: "#a855f7", kind: "triangle", kindLabel: "Triangle", lx: 270, ly: 118 }
        ],
        sceneBackdropSvg: '<rect x="450" y="165" width="10" height="95" fill="#16a34a"/>'
      },
      {
        id: "greenhouse", sceneTitle: "Pip's Magic Greenhouse", sceneEmoji: "🌿",
        targetKind: "rectangle", targetLabel: "Rectangle", targetRule: "4 sides, 4 square corners",
        prompt: "Pip says there are only 2 Rectangles! Prove Pip wrong!",
        spoken: "Pip says there are only two rectangles in the greenhouse. Tap all of them to prove Pip wrong!",
        sceneItems: [
          { svgType: "rect", x: 110, y: 130, w: 100, h: 120, fill: "#bae6fd", kind: "rectangle", kindLabel: "Rectangle", lx: 160, ly: 190 },
          { svgType: "rect", x: 220, y: 130, w: 100, h: 120, fill: "#7dd3fc", kind: "rectangle", kindLabel: "Rectangle", lx: 270, ly: 190 },
          { svgType: "rect", x: 330, y: 150, w: 72, h: 100, fill: "#f59e0b", kind: "rectangle", kindLabel: "Rectangle", lx: 366, ly: 200 },
          { svgType: "rect", x: 430, y: 195, w: 84, h: 55, fill: "#a78bfa", kind: "rectangle", kindLabel: "Rectangle", lx: 472, ly: 222 },
          { svgType: "polygon", points: "100,130 255,58 410,130", fill: "#10b981", kind: "triangle", kindLabel: "Triangle", lx: 255, ly: 102 },
          { svgType: "circle", cx: 475, cy: 68, r: 26, fill: "#fde047", kind: "circle", kindLabel: "Circle", lx: 475, ly: 68 }
        ],
        sceneBackdropSvg: ''
      }
    ];
    const sc = scenes[(idx || 0) % scenes.length];
    const cnt = sc.sceneItems.filter((x) => x.kind === sc.targetKind).length;
    return {
      sig: "w8-l3-" + sc.id + "-" + idx,
      badge: "Shape Hunter 🔍",
      prompt: sc.prompt,
      spoken: sc.spoken,
      interactionType: "custom",
      sceneTitle: sc.sceneTitle,
      sceneEmoji: sc.sceneEmoji,
      targetKind: sc.targetKind,
      targetLabel: sc.targetLabel,
      targetRule: sc.targetRule,
      sceneItems: sc.sceneItems,
      sceneBackdropSvg: sc.sceneBackdropSvg,
      showDemo: idx === 0,
      answer: String(cnt),
      storyOpener: idx === 0 ? {
        artIcon: "owl",
        title: "Spy Hidden Shapes in the Garden!",
        line: "Shapes are hiding in roofs, trees, kites, and beehives! Tap every secret shape to light it up.",
        spoken: "Shapes are hiding in roofs, trees, kites, and beehives! Tap every secret shape to light it up.",
        cta: "Start Hunting! 🔍"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Big Shapes Hide Little Shapes!",
        text: "Always scan from left to right and look inside big shapes too — one kite can hide 4 triangles!",
        spoken: "Scan from left to right, and look inside big shapes too! One kite can hide four triangles."
      } : null,
      hints: [
        "Count the sides and corners before you tap! A " + sc.targetLabel + " has " + sc.targetRule + ".",
        "Scan the left side, middle, and right side of the picture.",
        "Look at the shape glowing with a red outline!"
      ],
      onHintStep: (stepIdx, stage) => { if (typeof stage._qRef?._onHint === "function") stage._qRef._onHint(stepIdx); },
      mount: (stage, q, api) => {
        stage._qRef = q;
        W8.mountGardenShapeHunter(stage, q, api);
      }
    };
  }

  // ---- LEVEL 4: BUTTERFLY MIRROR (Multi-Color Symmetry + Fix Clover + Horizontal Lake Mirror) ----
  function genL4(diff, idx) {
    const patterns = [
      {
        id: "wing-pink", centerEmoji: "🦋",
        prompt: "Paint the matching butterfly wing!",
        spoken: "Paint the right butterfly wing so it mirrors the left wing!",
        palette: [{ id: 1, name: "Pink", color: "#ec4899" }],
        template: [
          [0,1,1,0],
          [1,1,0,1],
          [0,1,1,1],
          [0,0,1,0]
        ]
      },
      {
        id: "wing-2color", centerEmoji: "🦋",
        prompt: "Mirror BOTH colors on the butterfly!",
        spoken: "Match both pink and gold squares across the mirror line!",
        palette: [{ id: 1, name: "Pink", color: "#ec4899" }, { id: 2, name: "Gold", color: "#f59e0b" }],
        template: [
          [0,1,2,0],
          [1,2,1,2],
          [0,1,1,0],
          [0,0,2,1]
        ]
      },
      {
        id: "fix-clover", centerEmoji: "🐰",
        prompt: "Clover forgot to flip! Fix 2 mistakes!",
        spoken: "Clover painted the right wing without flipping! Fix the mistakes and fold to check.",
        palette: [{ id: 1, name: "Teal", color: "#14b8a6" }, { id: 2, name: "Gold", color: "#f59e0b" }],
        template: [
          [1,0,0,2],
          [0,1,2,0],
          [0,2,1,0],
          [2,0,0,1]
        ],
        // Clover got row 0 backwards (copied instead of mirrored!)
        startUserGrid: [
          [1,0,0,2],
          [0,2,1,0],
          [0,1,2,0],
          [1,0,0,2]
        ]
      },
      {
        id: "magic-flower", centerEmoji: "🌸",
        prompt: "Complete the symmetric magic flower!",
        spoken: "Paint the mirror half of this purple and yellow magic flower!",
        palette: [{ id: 1, name: "Purple", color: "#8b5cf6" }, { id: 2, name: "Sun", color: "#eab308" }],
        template: [
          [0,0,1,1],
          [0,1,2,1],
          [0,0,1,2],
          [0,0,0,1]
        ]
      },
      {
        id: "castle-mirror", centerEmoji: "🏰",
        prompt: "Mirror the Fairy Castle towers!",
        spoken: "Mirror the fairy castle towers across the center line!",
        palette: [{ id: 1, name: "Sky", color: "#0ea5e9" }, { id: 2, name: "Rose", color: "#f43f5e" }],
        template: [
          [2,0,0,2],
          [1,0,1,1],
          [1,1,1,1],
          [1,2,1,1]
        ]
      },
      {
        id: "lake-horizontal", centerEmoji: "🌊", horizontal: true,
        prompt: "Mirror the butterfly in the Magic Lake!",
        spoken: "This mirror is sideways like a lake! Reflect the top pattern upside down on the bottom.",
        palette: [{ id: 1, name: "Blue", color: "#0284c7" }, { id: 2, name: "Gold", color: "#f59e0b" }],
        template: [
          [0,1,1,0],
          [1,2,2,1],
          [0,1,1,0]
        ]
      }
    ];
    const p = patterns[(idx || 0) % patterns.length];
    return {
      sig: "w8-l4-" + p.id + "-" + idx,
      badge: "Butterfly Mirror 🦋",
      prompt: p.prompt,
      spoken: p.spoken,
      interactionType: "custom",
      rows: p.template.length,
      cols: p.template[0].length,
      horizontal: !!p.horizontal,
      centerEmoji: p.centerEmoji,
      palette: p.palette,
      template: p.template,
      startUserGrid: p.startUserGrid,
      showDemo: idx === 0,
      answer: "mirror",
      storyOpener: idx === 0 ? {
        artIcon: "butterfly",
        title: "Paint the Mirror Wings!",
        line: "Butterfly wings match like a mirror! Paint the other half, then fold the wings together to test your symmetry.",
        spoken: "Butterfly wings match like a mirror! Paint the other half, then fold the wings together to test your symmetry.",
        cta: "Paint Wings! 🦋"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Count From the Mirror Line!",
        text: "A square right next to the mirror line stays right next to the mirror line! A square at the far edge stays at the far edge.",
        spoken: "Count steps away from the mirror line! Close stays close, and far stays far."
      } : null,
      hints: [
        "Start with squares touching the glowing mirror line first!",
        "Count how many steps away from the mirror line each colored square sits.",
        "Tap Fold & Check to see which squares glow red!"
      ],
      onHintStep: (stepIdx, stage) => { if (typeof stage._qRef?._onHint === "function") stage._qRef._onHint(stepIdx); },
      mount: (stage, q, api) => {
        stage._qRef = q;
        W8.mountButterflyMirror(stage, q, api);
      }
    };
  }

  // ---- LEVEL 5: 3D SHADOW BOX (Drag Shadows + Spin & Touch-Count Faces/Vertices) ----
  function genL5(diff, idx) {
    const challenges = [
      {
        id: "shadow-1", mode: "shadow_match",
        prompt: "Drag each 3D solid to its shadow!",
        spoken: "Shine the lamp! Drag each 3D solid onto the flat shadow shape it makes.",
        pairs: [
          { id: "cube", shadow: "square", label: "Square Shadow" },
          { id: "pyramid", shadow: "triangle", label: "Triangle Shadow" },
          { id: "cylinder", shadow: "circle", label: "Circle Shadow" }
        ]
      },
      {
        id: "count-cube-faces", mode: "count_3d", solidKey: "cube", countTarget: "faces",
        prompt: "Spin the Cube and tap ALL its faces!",
        spoken: "Spin the cube with your finger and tap every flat face to paint and count them all!",
        answer: "6"
      },
      {
        id: "shadow-2", mode: "shadow_match",
        prompt: "Match the Gift Box, Tent, and Wizard Hat!",
        spoken: "Drag each 3D shape to the shadow it casts on the garden wall!",
        pairs: [
          { id: "prism", shadow: "rectangle", label: "Rectangle Shadow" },
          { id: "tri_prism", shadow: "triangle", label: "Triangle Shadow" },
          { id: "cone", shadow: "circle", label: "Circle Shadow" }
        ]
      },
      {
        id: "count-cube-verts", mode: "count_3d", solidKey: "cube", countTarget: "vertices",
        prompt: "Spin the Cube and tap ALL corners (vertices)!",
        spoken: "Spin the cube and tap every pointy corner vertex until you count them all!",
        answer: "8"
      },
      {
        id: "count-tent-faces", mode: "count_3d", solidKey: "tri_prism", countTarget: "faces",
        prompt: "Spin the Tent Prism and paint ALL faces!",
        spoken: "How many flat faces does this tent prism have? Spin it and tap every face!",
        answer: "5"
      },
      {
        id: "pip-pyramid", mode: "count_3d", solidKey: "pyramid", countTarget: "faces",
        prompt: "Pip says a Pyramid has 4 faces! Tilt it to check!",
        spoken: "Pip thinks a square pyramid has only four faces. Tilt it to check the bottom and tap every face!",
        answer: "5"
      }
    ];
    const c = challenges[(idx || 0) % challenges.length];
    return {
      sig: "w8-l5-" + c.id + "-" + idx,
      badge: "3D Shadow Box 📦",
      prompt: c.prompt,
      spoken: c.spoken,
      interactionType: "custom",
      mode: c.mode,
      pairs: c.pairs,
      solidKey: c.solidKey,
      countTarget: c.countTarget,
      showDemo: idx === 0 || idx === 1,
      answer: c.answer || "matched",
      storyOpener: idx === 0 ? {
        artIcon: "box",
        title: "Welcome to the 3D Shadow Box!",
        line: "3D shapes pop out into the world and cast flat 2D shadows! Spin them in your hands to inspect every hidden face.",
        spoken: "3D shapes cast flat 2D shadows! Match their shadows and spin them to count every hidden face.",
        cta: "Explore 3D! 📦"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Don't Forget the Bottom Face!",
        text: "A pyramid has 4 triangle sides PLUS 1 square bottom = 5 faces! Tilting a 3D shape reveals hidden faces.",
        spoken: "A pyramid has four triangle sides plus one square bottom, making five faces in all!"
      } : null,
      hints: [
        c.mode === "shadow_match" ? "Look at the flat bottom or side of each 3D solid!" : "Drag or tap Spin ↻ to turn the 3D shape around.",
        c.mode === "shadow_match" ? "A cylinder has round circle ends; a cube has square faces!" : "Tap Tilt ⇅ to look underneath at the bottom face!",
        c.mode === "shadow_match" ? "Tap a 3D solid, then tap its matching shadow box." : "Every face turns bright gold with a checkmark when you tap it!"
      ],
      onHintStep: (stepIdx, stage) => { if (typeof stage._qRef?._onHint === "function") stage._qRef._onHint(stepIdx); },
      mount: (stage, q, api) => {
        stage._qRef = q;
        W8.mount3DShadowBox(stage, q, api);
      }
    };
  }

  // ---- LEVEL 6: GUIDE THE ROBOT (Arrow Sequence Programming + Shortest Path + Debug Pip) ----
  function genL6(diff, idx) {
    const maps = [
      {
        id: "garden-1", rows: 4, cols: 5,
        start: { r: 3, c: 0 }, goal: { r: 1, c: 3 },
        walls: [{ r: 2, c: 1 }, { r: 2, c: 2 }],
        prompt: "Program the robot to reach the flower!",
        spoken: "Tap arrows to program the robot around the hedges to the flower, then press Run!",
        hintFirstDir: "U"
      },
      {
        id: "garden-2", rows: 4, cols: 5,
        start: { r: 0, c: 0 }, goal: { r: 3, c: 4 },
        walls: [{ r: 1, c: 0 }, { r: 1, c: 1 }, { r: 2, c: 3 }],
        prompt: "Guide the robot around the garden hedges!",
        spoken: "Build an arrow code to steer the robot safely to the glowing flower!",
        hintFirstDir: "R"
      },
      {
        id: "shortest-1", rows: 4, cols: 5,
        start: { r: 3, c: 0 }, goal: { r: 0, c: 3 },
        walls: [{ r: 1, c: 1 }, { r: 2, c: 2 }],
        optimalSteps: 6,
        prompt: "Find the SHORTEST path (6 steps)!",
        spoken: "Challenge! Reach the flower in just six steps, the shortest path!",
        hintFirstDir: "U"
      },
      {
        id: "seed-pickup", rows: 4, cols: 5,
        start: { r: 3, c: 0 }, goal: { r: 0, c: 4 },
        seeds: [{ r: 1, c: 1 }],
        walls: [{ r: 2, c: 2 }, { r: 1, c: 3 }],
        prompt: "Pick up the magic seed 🌱 first, then bloom!",
        spoken: "Program the robot to pick up the magic seed on the way to the flower!",
        hintFirstDir: "U"
      },
      {
        id: "debug-pip", rows: 4, cols: 5,
        start: { r: 3, c: 0 }, goal: { r: 1, c: 3 },
        walls: [{ r: 2, c: 0 }, { r: 2, c: 2 }],
        // Buggy code: R, U, U, R, R -> hits wall at (2,0)? No, let's make step 2 hit (2,2): R, R, U, R, U -> (3,1)->(3,2)->hits (2,2)!
        startProgram: ["R", "R", "U", "R", "U"],
        prompt: "Pip's code hits a hedge! Fix it and Run!",
        spoken: "Pip's robot code has a bug and hits a hedge! Tap arrows to fix the code, then press Run.",
        hintFirstDir: "R"
      },
      {
        id: "shortest-seed", rows: 4, cols: 5,
        start: { r: 3, c: 4 }, goal: { r: 0, c: 0 },
        seeds: [{ r: 3, c: 1 }],
        walls: [{ r: 2, c: 3 }, { r: 1, c: 1 }, { r: 1, c: 2 }],
        optimalSteps: 7,
        prompt: "Collect the seed 🌱 and reach 🌺 in 7 steps!",
        spoken: "Final robot challenge! Grab the seed and reach the flower in seven steps!",
        hintFirstDir: "L"
      }
    ];
    const m = maps[(idx || 0) % maps.length];
    return {
      sig: "w8-l6-" + m.id + "-" + idx,
      badge: "Guide the Robot 🤖",
      prompt: m.prompt,
      spoken: m.spoken,
      interactionType: "custom",
      rows: m.rows, cols: m.cols,
      start: m.start, goal: m.goal,
      walls: m.walls, seeds: m.seeds,
      optimalSteps: m.optimalSteps,
      startProgram: m.startProgram,
      hintFirstDir: m.hintFirstDir,
      showDemo: idx === 0,
      answer: "goal",
      storyOpener: idx === 0 ? {
        artIcon: "flower",
        title: "Code the Garden Robot!",
        line: "Our helper robot only moves when you give it an arrow program! Build the steps first, then press Run to watch it go.",
        spoken: "Our helper robot only moves when you give it an arrow program! Build the steps, then press Run.",
        cta: "Start Coding! 🤖"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Count Across, Then Up!",
        text: "Count how many columns across and how many rows up — that tells you the shortest possible number of steps!",
        spoken: "Count steps across and steps up to know the shortest possible route!"
      } : null,
      hints: [
        "Trace the path with your finger on the grid before tapping arrows!",
        "Tap any arrow inside the dark code tray to remove it.",
        "Watch where the robot stops and adjust just that step!"
      ],
      onHintStep: (stepIdx, stage) => { if (typeof stage._qRef?._onHint === "function") stage._qRef._onHint(stepIdx); },
      mount: (stage, q, api) => {
        stage._qRef = q;
        W8.mountGardenRobot(stage, q, api);
      }
    };
  }

  // ---- LEVEL 7: HIDDEN TREASURE MAP (Coordinate Grid: Follow Clues + Give Directions to Pip) ----
  function genL7(diff, idx) {
    const maps = [
      {
        id: "dig-1", mode: "dig",
        start: { r: 1, c: 1 }, target: { r: 2, c: 3 },
        landmarks: { "1-1": "🌳", "0-4": "⛰️", "3-0": "🌊" },
        clueHtml: "Start at 🌳 <strong>B2</strong>. Go <strong>2 East ➡️</strong> and <strong>1 South ⬇️</strong>!",
        prompt: "Follow the compass clues and dig!",
        spoken: "Start at the tree on B2. Go two steps East and one step South, then tap to dig!"
      },
      {
        id: "dig-2", mode: "dig",
        start: { r: 3, c: 4 }, target: { r: 1, c: 1 },
        landmarks: { "3-4": "🏰", "0-0": "🌈", "2-3": "🌸" },
        clueHtml: "Start at 🏰 <strong>E4</strong>. Go <strong>3 West ⬅️</strong> and <strong>2 North ⬆️</strong>!",
        prompt: "Read the coordinates and find the chest!",
        spoken: "Start at the castle on E4. Go three steps West and two steps North!"
      },
      {
        id: "guide-1", mode: "guide_pip",
        start: { r: 0, c: 0 }, target: { r: 2, c: 3 },
        landmarks: { "1-2": "🌳", "3-1": "🌊" },
        clueHtml: "Guide 🦉 Pip from <strong>A1</strong> to the 💎 Gem at <strong>D3</strong>!",
        prompt: "Give Pip the East & South directions!",
        spoken: "Now YOU give directions! Set how many steps East and South Pip should fly to reach D3."
      },
      {
        id: "dig-3", mode: "dig",
        start: { r: 2, c: 0 }, target: { r: 0, c: 4 },
        landmarks: { "2-0": "🌉", "3-3": "🍄", "1-2": "🦋" },
        clueHtml: "Start at 🌉 <strong>A3</strong>. Go <strong>4 East ➡️</strong> and <strong>2 North ⬆️</strong>!",
        prompt: "Follow the bridge clues to the treasure!",
        spoken: "Start at the bridge on A3. Go four steps East and two steps North!"
      },
      {
        id: "guide-2", mode: "guide_pip",
        start: { r: 3, c: 3 }, target: { r: 1, c: 0 },
        landmarks: { "0-4": "⛰️", "2-2": "🌳" },
        clueHtml: "Sunny got lost! Guide 🦉 Pip from <strong>D4</strong> to 💎 <strong>A2</strong>!",
        prompt: "Fix Sunny's directions to reach A2!",
        spoken: "Sunny got turned around! Tell Pip how many steps West and North to reach A2."
      },
      {
        id: "guide-3", mode: "guide_pip",
        start: { r: 3, c: 1 }, target: { r: 0, c: 4 },
        landmarks: { "1-1": "🌸", "2-3": "🌉" },
        clueHtml: "Guide 🦉 Pip from <strong>B4</strong> to the Royal Gem at <strong>E1</strong>!",
        prompt: "Set Pip's compass directions to E1!",
        spoken: "Tell Pip the exact North and East steps from B4 to the royal gem at E1!"
      }
    ];
    const m = maps[(idx || 0) % maps.length];
    return {
      sig: "w8-l7-" + m.id + "-" + idx,
      badge: "Treasure Map 🗺️",
      prompt: m.prompt,
      spoken: m.spoken,
      interactionType: "custom",
      mode: m.mode,
      start: m.start,
      target: m.target,
      landmarks: m.landmarks,
      clueHtml: m.clueHtml,
      showDemo: idx === 0,
      answer: "treasure",
      storyOpener: idx === 0 ? {
        artIcon: "crystal-gold",
        title: "Read the Royal Treasure Map!",
        line: "Letters A–E go across, and numbers 1–4 go down! Use the compass (North, South, East, West) to find hidden gems.",
        spoken: "Letters A to E go across, and numbers one to four go down! Use the compass to find the hidden gems.",
        cta: "Open Map! 🗺️"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "Letter First, Number Second!",
        text: "Say the column letter first (like D), then slide down to the row number (like 3) to land on D3 every time!",
        spoken: "Say the column letter first, then slide down to the row number!"
      } : null,
      hints: [
        "East ➡️ goes right, West ⬅️ goes left, North ⬆️ goes up, South ⬇️ goes down.",
        "Start at the blue flag square and hop one square at a time.",
        "Check the letter at the top and the number on the left!"
      ],
      mount: (stage, q, api) => W8.mountTreasureMap(stage, q, api)
    };
  }

  // ---- LEVEL 8: BOSS — GARDEN GUARDIAN (3-Round Open Designer: Shapes + Creative Symmetry + Robot) ----
  function genL8(diff, idx) {
    const bossSets = [
      {
        id: "boss-1",
        r1: {
          shapeName: "Square", targetSides: 4,
          customFailMsg: "Make a square pond with 4 equal sides and 4 square corners!",
          sampleSolution: [{ r: 1, c: 1 }, { r: 1, c: 3 }, { r: 3, c: 3 }, { r: 3, c: 1 }],
          validate: (pts) => W8.isSquarePts(pts)
        },
        r2: { minPairs: 4 },
        r3: {
          rows: 4, cols: 5, start: { r: 3, c: 0 }, goal: { r: 0, c: 4 },
          walls: [{ r: 2, c: 1 }, { r: 1, c: 3 }], seeds: [{ r: 1, c: 1 }]
        }
      },
      {
        id: "boss-2",
        r1: {
          shapeName: "Pentagon", targetSides: 5,
          sampleSolution: [{ r: 0, c: 1 }, { r: 1, c: 3 }, { r: 3, c: 3 }, { r: 3, c: 0 }, { r: 1, c: 0 }],
          validate: (pts) => pts.length === 5 && W8.isSimplePolygon(pts)
        },
        r2: { minPairs: 5 },
        r3: {
          rows: 4, cols: 5, start: { r: 0, c: 0 }, goal: { r: 3, c: 4 },
          walls: [{ r: 1, c: 1 }, { r: 2, c: 2 }], seeds: [{ r: 3, c: 1 }]
        }
      },
      {
        id: "boss-3",
        r1: {
          shapeName: "Hexagon", targetSides: 6,
          sampleSolution: [{ r: 0, c: 1 }, { r: 0, c: 2 }, { r: 1, c: 3 }, { r: 3, c: 2 }, { r: 3, c: 1 }, { r: 1, c: 0 }],
          validate: (pts) => pts.length === 6 && W8.isSimplePolygon(pts)
        },
        r2: { minPairs: 4 },
        r3: {
          rows: 4, cols: 5, start: { r: 3, c: 4 }, goal: { r: 0, c: 0 },
          walls: [{ r: 2, c: 2 }, { r: 1, c: 1 }], seeds: [{ r: 0, c: 3 }]
        }
      }
    ];
    const b = bossSets[(idx || 0) % bossSets.length];
    return {
      sig: "w8-l8-" + b.id + "-" + idx,
      badge: "Boss: Garden Guardian 🌿",
      prompt: "Design the Royal Garden in 3 magic rounds!",
      spoken: "Meet the Garden Guardian! Complete three rounds: build a shape pond, design a symmetric flowerbed, and guide the watering robot!",
      interactionType: "custom",
      r1: b.r1,
      r2: b.r2,
      r3: b.r3,
      answer: "guardian",
      storyOpener: idx === 0 ? {
        artIcon: "flower",
        title: "The Garden Guardian's Royal Challenge!",
        line: "You mastered shapes, symmetry, and robot coding! Now design a brand-new Royal Garden in 3 rounds!",
        spoken: "You mastered shapes, symmetry, and robot coding! Now design a brand new Royal Garden in three rounds!",
        cta: "Design the Garden! 🌿"
      } : null,
      strategyCompare: idx === 0 || idx === 5 ? {
        artIcon: "owl",
        title: "True Geometry Designer!",
        text: "You combined polygons, mirror symmetry, and robot path planning — just like a real landscape architect!",
        spoken: "You combined polygons, mirror symmetry, and robot path planning, just like a real architect!"
      } : null,
      hints: [
        "Round 1: Tap pegs to build the requested polygon pond.",
        "Round 2: Place matching flowers on BOTH sides of the mirror line!",
        "Round 3: Pick up the seed 🌱 and reach the Guardian flower 🌺!"
      ],
      mount: (stage, q, api) => W8.mountGardenGuardianBoss(stage, q, api)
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

  // All 8 levels in Shape Garden are direct visual/spatial manipulation, so Magic Notebook starts closed
  const notebook = { 1: "closed", 2: "closed", 3: "closed", 4: "closed", 5: "closed", 6: "closed", 7: "closed", 8: "closed" };

  global.AMALIA_WORLDS = global.AMALIA_WORLDS || {};
  global.AMALIA_WORLDS.shape_garden = { id: "shape_garden", genLevel, notebook };
})(window);
