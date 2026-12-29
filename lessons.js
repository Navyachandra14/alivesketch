/* AliveSketch — 30-Day Pure Graphite Pencil Drawing Guide
 * ViewBox: 0 0 320 240  |  NO COLOR — Monochrome Pencil Only
 * Stroke classes:
 *   .p2h    — 2H light construction / number / shape guide (faint dashed or hairline graphite)
 *   .phb    — HB medium pencil outline
 *   .p4b    — 4B bold final graphite line for lively character & depth
 *   .pshade — soft light graphite hatching / shadow / breeze / water ripples
 *   .pdot   — tiny graphite solid dot (eye, nose, door knob)
 * Note: For the video-style engine, keep shapes as clean <path>/<line>/<circle>/<ellipse>/<rect>/<polygon>/<polyline>
 * so every single stroke draws smoothly with a moving graphite pencil tip.
 */

window.ALIVE_LESSONS = [
  // ── DAY 1 · ANIMAL · NUMBER 2 ─────────────────────────────────────────
  {
    day: 1,
    category: "Animal",
    symbol: "2",
    title: "Graceful Swan from Number 2",
    recipe: ["Number 2", "Tear wing", "Water S-lines"],
    goal: "Turn a simple flowing number 2 into a gliding swan with calm lake ripples.",
    tip: "Keep your wrist loose when drawing the number 2—the neck curve sets the swan's grace.",
    steps: [
      {
        label: "Write a soft 2",
        weight: "2H Light",
        text: "Lightly write a tall, slightly leaning number 2 in the center of your paper with a wide bottom curve.",
        svg: `<path class="p2h" d="M 106 86 C 110 42, 168 40, 166 80 C 164 114, 108 136, 102 164 L 222 164" />`
      },
      {
        label: "Thicken neck & head",
        weight: "HB Outline",
        text: "Echo the curve of the 2 right beside it to turn the thin number into a soft round head and tapering neck.",
        svg: `<path class="phb" d="M 114 82 C 118 54, 152 52, 150 82 C 148 112, 118 132, 118 156" />
              <path class="p4b" d="M 106 86 C 110 42, 168 40, 166 80 C 164 114, 108 136, 102 164 L 222 164" />
              <path class="p4b" d="M 106 80 L 82 88 L 106 94" />
              <circle class="pdot" cx="122" cy="70" r="3" />`
      },
      {
        label: "Sweep body & folded wing",
        weight: "4B Crisp",
        text: "Turn the flat tail of the 2 upward into a pointed feather tail, then tuck a curved leaf-shaped wing inside.",
        svg: `<path class="p4b" d="M 118 154 C 122 126, 168 112, 224 128 L 246 116 L 236 144 C 232 156, 226 162, 220 164" />
              <path class="phb" d="M 142 150 C 154 126, 194 124, 218 140 C 194 156, 162 158, 142 150 Z" />
              <path class="phb" d="M 156 146 Q 180 138 202 144" />`
      },
      {
        label: "Shade & lake ripples",
        weight: "Graphite Shade",
        text: "Add light diagonal pencil shading under the belly and delicate horizontal ripples trailing behind the swan.",
        svg: `<path class="pshade" d="M 124 158 L 138 158 M 148 158 L 172 158 M 184 158 L 208 158" />
              <path class="pshade" d="M 68 172 Q 112 166 156 172 T 254 170" />
              <path class="pshade" d="M 96 184 Q 150 180 212 184" />
              <path class="pshade" d="M 146 196 Q 178 192 224 196" />`
      }
    ]
  },

  // ── DAY 2 · TREE · LETTER Y ───────────────────────────────────────────
  {
    day: 2,
    category: "Tree",
    symbol: "Y",
    title: "Wind-Bent Oak from Y",
    recipe: ["Bent Y", "Root flare", "Cloud bumps", "Hatching"],
    goal: "Build a lively leaning oak tree straight out of a simple slanted letter Y.",
    tip: "Never draw trunk sides parallel like a pipe—widen gently at the roots so the tree feels planted.",
    steps: [
      {
        label: "Draw a leaning Y",
        weight: "2H Light",
        text: "Sketch a slightly tilted letter Y rising from a loose ground line, leaning gently right as if in a breeze.",
        svg: `<line class="pshade" x1="42" y1="196" x2="278" y2="196" />
              <path class="p2h" d="M 150 196 Q 152 152 166 112" />
              <path class="p2h" d="M 162 126 Q 190 100 218 92" />
              <path class="p2h" d="M 160 124 Q 134 102 108 98" />`
      },
      {
        label: "Flesh out trunk & roots",
        weight: "HB Outline",
        text: "Trace outside both sides of the Y, widening smoothly into little curving roots along the ground.",
        svg: `<path class="p4b" d="M 120 196 Q 142 182 146 134 Q 132 114 106 104" />
              <path class="p4b" d="M 180 196 Q 162 182 164 138 Q 186 114 218 100" />
              <path class="phb" d="M 148 122 Q 162 108 176 118" />
              <path class="phb" d="M 148 196 Q 154 176 158 156" />`
      },
      {
        label: "Cluster cloud foliage",
        weight: "4B Crisp",
        text: "Wrap bumpy, varied cloud arcs around the branch tips—keep the right side slightly fuller to show wind.",
        svg: `<path class="p4b" d="M 92 108 C 68 90, 82 58, 114 58 C 122 32, 168 28, 186 50 C 218 38, 250 66, 238 98 C 232 120, 198 128, 174 116 C 148 130, 112 124, 92 108 Z" />
              <path class="phb" d="M 106 94 Q 124 80 144 92" />
              <path class="phb" d="M 176 80 Q 198 68 218 82" />`
      },
      {
        label: "Shade & falling leaves",
        weight: "Graphite Shade",
        text: "Add light curved hatching along the lower canopy edge, bark lines on the trunk, and two drifting leaves.",
        svg: `<path class="pshade" d="M 100 106 L 110 116 M 116 108 L 126 118 M 132 110 L 140 120 M 192 110 L 200 120 M 208 104 L 216 114" />
              <path class="pshade" d="M 150 148 L 148 164 M 156 168 L 154 184" />
              <path class="phb" d="M 250 122 Q 260 116 264 126 Q 256 128 250 122 Z" />
              <path class="phb" d="M 244 152 Q 254 148 256 158 Q 248 158 244 152 Z" />
              <path class="pshade" d="M 226 112 Q 242 108 252 118" />`
      }
    ]
  },

  // ── DAY 3 · HOUSE · TRIANGLE + BOX ────────────────────────────────────
  {
    day: 3,
    category: "House",
    symbol: "△□",
    title: "Cozy Village Cottage",
    recipe: ["Triangle", "Rectangle", "S-path", "Smoke"],
    goal: "Draw a warm storybook cottage with depth, curving stones, and soft pencil chimney smoke.",
    tip: "Give the roof a slight overhang past the walls—it instantly adds realistic shadow underneath.",
    steps: [
      {
        label: "Triangle & soft box",
        weight: "2H Light",
        text: "Lightly draw a cozy box resting on the horizon and balance a wide triangle roof on top.",
        svg: `<line class="pshade" x1="34" y1="186" x2="286" y2="186" />
              <rect class="p2h" x="92" y="108" width="128" height="78" />
              <polygon class="p2h" points="74,108 156,52 238,108" />`
      },
      {
        label: "Crisp walls & overhanging roof",
        weight: "HB Outline",
        text: "Firm up the roof eave overhanging the walls, then add an arched door, paned window, and small chimney.",
        svg: `<path class="p4b" d="M 72 110 L 156 50 L 240 110 L 222 110 L 220 186 L 92 186 L 90 110 Z" />
              <path class="p4b" d="M 118 186 L 118 148 C 118 134, 146 134, 146 148 L 146 186" />
              <circle class="pdot" cx="140" cy="166" r="2.4" />
              <rect class="p4b" x="166" y="128" width="30" height="28" rx="1" />
              <line class="phb" x1="181" y1="128" x2="181" y2="156" />
              <line class="phb" x1="166" y1="142" x2="196" y2="142" />
              <polyline class="p4b" points="186,72 186,44 208,44 208,87" />`
      },
      {
        label: "Curving stone path & bushes",
        weight: "4B Crisp",
        text: "Sweep an inviting S-curved path widening toward the bottom and tuck leafy bushes along both corners.",
        svg: `<path class="p4b" d="M 120 186 Q 102 204 72 218" />
              <path class="p4b" d="M 144 186 Q 134 204 128 218" />
              <ellipse class="phb" cx="120" cy="198" rx="8" ry="2.6" />
              <ellipse class="phb" cx="106" cy="209" rx="10" ry="3" />
              <path class="p4b" d="M 52 186 C 54 162, 82 158, 92 186" />
              <path class="p4b" d="M 220 186 C 228 166, 256 164, 260 186" />`
      },
      {
        label: "Roof shading & rising smoke",
        weight: "Graphite Shade",
        text: "Hatch light roof shingles, tuck a shadow line under the eaves, and curl gentle S-curve smoke upward.",
        svg: `<path class="pshade" d="M 96 116 L 216 116 M 102 121 L 160 121" />
              <path class="pshade" d="M 106 86 L 198 86 M 124 72 L 180 72 M 162 100 L 220 100" />
              <path class="pshade" d="M 196 38 Q 212 24 198 16 Q 216 8 238 12" />
              <path class="pshade" d="M 198 34 Q 204 28 202 22" />`
      }
    ]
  },

  // ── DAY 4 · PERSON · O + SLANTED 1 ────────────────────────────────────
  {
    day: 4,
    category: "Person",
    symbol: "O /",
    title: "Lively Walking Person",
    recipe: ["Circle O", "Tilted 1", "Stride V", "Counter-arms"],
    goal: "Draw a natural walking person from a circle and a single leaning line—zero stiff stick figures.",
    tip: "Lean the spine slightly forward and swing the opposite arm forward with the front leg.",
    steps: [
      {
        label: "Circle O & tilted line",
        weight: "2H Light",
        text: "Sketch a forward-leaning line of action like a slanted number 1, and balance a light oval head on top.",
        svg: `<path class="p2h" d="M 172 38 Q 162 114 134 198" />
              <ellipse class="p2h" cx="172" cy="52" rx="14" ry="16" />`
      },
      {
        label: "Head & bean torso",
        weight: "HB Outline",
        text: "Outline a crisp head with a tiny nose profile and wrap a relaxed bean-shaped torso along the tilted line.",
        svg: `<path class="p4b" d="M 160 44 C 166 32, 186 38, 184 54 C 188 58, 184 62, 180 64 C 170 72, 156 64, 158 50 Z" />
              <path class="phb" d="M 162 42 Q 170 32 182 40" />
              <path class="p4b" d="M 162 72 C 148 84, 144 108, 152 128 C 164 128, 174 112, 172 78 Z" />`
      },
      {
        label: "Wide walking legs",
        weight: "4B Crisp",
        text: "Swing the front leg forward landing on the heel, and push the back leg behind lifting off the toes.",
        svg: `<path class="p4b" d="M 160 128 L 190 162 L 198 196 L 212 196" />
              <path class="p4b" d="M 150 128 L 126 164 L 108 192 L 98 188" />
              <path class="phb" d="M 150 126 Q 160 132 168 124" />`
      },
      {
        label: "Swinging arms & shadow",
        weight: "Graphite Shade",
        text: "Add relaxed swinging arms moving opposite to the legs, plus a soft oval ground shadow beneath the stride.",
        svg: `<path class="p4b" d="M 166 84 L 198 108 L 210 130" />
              <path class="p4b" d="M 152 86 L 124 114 L 112 134" />
              <line class="pshade" x1="56" y1="199" x2="264" y2="199" />
              <path class="pshade" d="M 104 202 L 208 202 M 120 206 L 192 206" />`
      }
    ]
  },

  // ── DAY 5 · ANIMAL · NUMBER 3 ─────────────────────────────────────────
  {
    day: 5,
    category: "Animal",
    symbol: "3",
    title: "Songbird from Number 3",
    recipe: ["Number 3", "Chest arc", "Tail V", "Twig perch"],
    goal: "Transform a curving handwritten number 3 into a plump, cheerful little bird on a twig.",
    tip: "Tilt the 3 slightly backward so the bird looks up inquisitively as if about to chirp.",
    steps: [
      {
        label: "Draw a soft 3",
        weight: "2H Light",
        text: "Lightly draw a round, bouncy number 3 tilted slightly backward—top bump small, bottom bump full.",
        svg: `<path class="p2h" d="M 148 64 C 186 48, 206 78, 174 96 C 208 106, 202 152, 146 150" />`
      },
      {
        label: "Close head & belly",
        weight: "HB Outline",
        text: "Connect the top of the 3 down into a smooth plump chest curve and add a bright eye plus pointed beak.",
        svg: `<path class="p4b" d="M 148 64 C 186 48, 206 78, 174 96 C 208 106, 202 152, 146 150" />
              <path class="p4b" d="M 148 64 C 118 76, 108 118, 146 150" />
              <path class="p4b" d="M 192 66 L 214 60 L 194 78" />
              <circle class="pdot" cx="176" cy="70" r="3" />`
      },
      {
        label: "Wing, tail & twig",
        weight: "4B Crisp",
        text: "Tuck a curved teardrop wing on the back, flick a cheerful tail left, and rest the bird on a bowing twig.",
        svg: `<path class="p4b" d="M 122 128 L 76 118 L 82 136 L 128 140" />
              <path class="phb" d="M 124 108 C 144 96, 168 104, 170 120 C 150 132, 128 126, 124 108 Z" />
              <path class="p4b" d="M 38 168 Q 146 146 278 158" />
              <path class="phb" d="M 152 148 L 150 162 M 168 148 L 166 160" />`
      },
      {
        label: "Feather shade & chirp",
        weight: "Graphite Shade",
        text: "Add soft hatching under the belly and wing, two twig leaves, and quiet curved chirp lines by the beak.",
        svg: `<path class="pshade" d="M 134 114 L 152 114 M 136 120 L 158 120 M 142 142 L 178 142" />
              <path class="phb" d="M 226 152 Q 240 132 256 138 Q 244 156 226 152 Z" />
              <path class="pshade" d="M 222 46 Q 236 38 248 46 M 228 58 Q 242 52 252 60" />`
      }
    ]
  },

  // ── DAY 6 · TREE · STACKED TRIANGLES ──────────────────────────────────
  {
    day: 6,
    category: "Tree",
    symbol: "△△",
    title: "Whispering Pine Tree",
    recipe: ["Center axis", "3 Triangles", "Scallop dips", "Shadow"],
    goal: "Draw a lively alpine pine using three overlapping triangles with gently drooping branch tips.",
    tip: "Curve the bottom edge of each triangle inward like tiny smiles—straight lines look stiff like cones.",
    steps: [
      {
        label: "Axis & 3 triangles",
        weight: "2H Light",
        text: "Draw a light vertical guideline and stack three widening triangles from small top to broad bottom.",
        svg: `<line class="p2h" x1="160" y1="30" x2="160" y2="200" />
              <polygon class="p2h" points="160,36 128,88 192,88" />
              <polygon class="p2h" points="160,72 110,132 210,132" />
              <polygon class="p2h" points="160,110 88,176 232,176" />`
      },
      {
        label: "Curved drooping boughs",
        weight: "HB Outline",
        text: "Replace the rigid straight triangle sides with graceful sweeping concave branch curves.",
        svg: `<path class="p4b" d="M 160 36 Q 146 66 124 88 Q 142 94 160 88 Q 178 94 196 88 Q 174 66 160 36 Z" />
              <path class="p4b" d="M 134 90 Q 124 114 104 132 Q 132 140 160 132 Q 188 140 216 132 Q 196 114 186 90" />
              <path class="p4b" d="M 118 134 Q 106 156 84 176 Q 122 186 160 174 Q 198 186 236 176 Q 214 156 202 134" />`
      },
      {
        label: "Trunk & snow/hill line",
        weight: "4B Crisp",
        text: "Add a stout short trunk tucked underneath and a gently curving mountain ridge line behind.",
        svg: `<path class="p4b" d="M 148 176 L 146 204 M 172 176 L 174 204" />
              <path class="phb" d="M 42 204 Q 160 190 278 204" />
              <path class="pshade" d="M 160 56 Q 154 72 146 84 M 160 98 Q 148 118 136 128" />`
      },
      {
        label: "Graphite side shading",
        weight: "Graphite Shade",
        text: "Shade the right side of each tier with diagonal pencil strokes so the pine feels round and sunlit.",
        svg: `<path class="pshade" d="M 166 54 L 182 84 M 172 68 L 190 84" />
              <path class="pshade" d="M 168 100 L 196 128 M 178 106 L 206 128 M 164 118 L 182 128" />
              <path class="pshade" d="M 170 144 L 208 172 M 184 148 L 222 172 M 166 162 L 190 172" />
              <path class="pshade" d="M 176 202 L 228 202" />`
      }
    ]
  },

  // ── DAY 7 · HOUSE · TRAPEZOID + O ─────────────────────────────────────
  {
    day: 7,
    category: "House",
    symbol: "⏢ O",
    title: "Coastal Lighthouse",
    recipe: ["Trapezoid", "Circle lamp", "Wave curves", "Hatch"],
    goal: "Draw a proud seaside lighthouse anchored on rocky curves with sweeping pencil light beams.",
    tip: "Taper the tower walls inward as they rise—that tiny angle makes it look tall and heroic.",
    steps: [
      {
        label: "Tapered tower & rock",
        weight: "2H Light",
        text: "Sketch a gentle rocky mound and a tall narrow trapezoid leaning subtly upward to a lamp box.",
        svg: `<path class="p2h" d="M 52 198 Q 158 164 268 198" />
              <polygon class="p2h" points="128,176 142,68 178,68 192,176" />
              <rect class="p2h" x="138" y="48" width="44" height="20" />`
      },
      {
        label: "Roof cap, balcony & stripes",
        weight: "HB Outline",
        text: "Crown the lantern with a little curved dome, draw the railed balcony, and add bold classic stripes.",
        svg: `<path class="p4b" d="M 128 176 L 142 68 L 178 68 L 192 176" />
              <path class="p4b" d="M 134 68 L 186 68" />
              <rect class="p4b" x="140" y="48" width="40" height="20" />
              <path class="p4b" d="M 134 48 Q 160 22 186 48 Z" />
              <circle class="phb" cx="160" cy="58" r="5" />
              <line class="p4b" x1="138" y1="98" x2="182" y2="98" />
              <line class="p4b" x1="133" y1="132" x2="187" y2="132" />`
      },
      {
        label: "Door, cliffs & sea waves",
        weight: "4B Crisp",
        text: "Set a tiny arched door at the base, firm up the rocky outcrop, and add lively curling ocean waves.",
        svg: `<path class="p4b" d="M 152 176 L 152 158 C 152 152, 168 152, 168 158 L 168 176" />
              <path class="p4b" d="M 48 198 Q 112 168 148 176 Q 190 166 268 196" />
              <path class="phb" d="M 32 204 Q 72 192 110 204 T 192 204 T 284 202" />
              <path class="phb" d="M 56 216 Q 108 208 164 216 T 264 214" />`
      },
      {
        label: "Striped shade & beams",
        weight: "Graphite Shade",
        text: "Shade the middle tower band with soft diagonal pencil lines and sweep faint beam lines into the sky.",
        svg: `<path class="pshade" d="M 138 104 L 180 104 M 136 112 L 182 112 M 134 120 L 184 120 M 134 126 L 184 126" />
              <path class="pshade" d="M 184 54 L 268 32 M 184 62 L 274 74" />
              <path class="pshade" d="M 136 54 L 54 34 M 136 62 L 46 72" />
              <path class="pshade" d="M 78 60 Q 86 52 94 60 Q 102 52 110 60" />`
      }
    ]
  },

  // ── DAY 8 · PERSON · 45° SLASH ────────────────────────────────────────
  {
    day: 8,
    category: "Person",
    symbol: "∠ O",
    title: "Leaning Sprinter",
    recipe: ["45° slash", "Head O", "Bent elbows", "Speed lines"],
    goal: "Show explosive running speed by leaning the entire figure sharply along a 45° line.",
    tip: "Fast runners lean forward until they look like they're about to fall—the front knee catches them.",
    steps: [
      {
        label: "45° diagonal slash",
        weight: "2H Light",
        text: "Draw a bold diagonal line shooting upward right, plus a crisp ground track beneath.",
        svg: `<line class="pshade" x1="36" y1="196" x2="284" y2="196" />
              <path class="p2h" d="M 68 188 Q 144 128 214 54" />`
      },
      {
        label: "Forward head & torso",
        weight: "HB Outline",
        text: "Place a determined head high along the diagonal and lean a compact bean torso directly behind it.",
        svg: `<circle class="p4b" cx="206" cy="58" r="14" />
              <path class="p4b" d="M 192 70 C 176 78, 154 98, 142 120 C 154 128, 174 114, 194 84 Z" />
              <path class="phb" d="M 192 48 Q 204 38 218 46" />`
      },
      {
        label: "Scissor legs",
        weight: "4B Crisp",
        text: "Drive the front knee high near the chest and extend the trailing leg far back off the ground.",
        svg: `<path class="p4b" d="M 148 122 L 204 132 L 190 182 L 204 186" />
              <path class="p4b" d="M 142 122 L 96 154 L 62 184 L 54 176" />`
      },
      {
        label: "Pumping arms & breeze",
        weight: "Graphite Shade",
        text: "Bend both elbows tight like pistons and trail clean horizontal graphite speed lines behind.",
        svg: `<path class="p4b" d="M 182 86 L 206 108 L 234 94" />
              <path class="p4b" d="M 176 88 L 132 104 L 108 82" />
              <path class="pshade" d="M 38 92 L 98 92 M 28 124 L 84 124 M 46 152 L 80 152" />
              <path class="pshade" d="M 134 198 L 218 198" />`
      }
    ]
  },

  // ── DAY 9 · ANIMAL · NUMBER 6 ─────────────────────────────────────────
  {
    day: 9,
    category: "Animal",
    symbol: "6",
    title: "Sleepy Curled Cat from 6",
    recipe: ["Flat 6", "Oval head", "Ear V's", "Whiskers"],
    goal: "Draw a cozy sleeping cat curled into a warm ball starting from a sideways number 6.",
    tip: "Tuck the nose near the curled tail—closed curved lines naturally communicate comfort and sleep.",
    steps: [
      {
        label: "Draw a lying-down 6",
        weight: "2H Light",
        text: "Lightly draw a wide, plump number 6 curling comfortably along a soft pillow or rug line.",
        svg: `<path class="p2h" d="M 164 68 C 96 68, 72 130, 102 172 C 138 202, 224 192, 232 146 C 238 106, 178 96, 146 128" />`
      },
      {
        label: "Head & triangle ears",
        weight: "HB Outline",
        text: "Turn the inner loop of the 6 into a sweet round resting head and pop two neat triangle ears on top.",
        svg: `<path class="p4b" d="M 164 68 C 96 68, 72 130, 102 172 C 138 202, 224 192, 232 146 C 238 106, 178 96, 146 128" />
              <path class="p4b" d="M 146 128 C 128 144, 134 176, 166 176 C 194 176, 206 156, 198 136" />
              <path class="p4b" d="M 146 128 L 146 108 L 160 120" />
              <path class="p4b" d="M 176 118 L 188 104 L 194 124" />`
      },
      {
        label: "Sleepy face & tail",
        weight: "4B Crisp",
        text: "Add two calm downward U-eyes, a tiny nose dot, delicate whiskers, and a wrapping tail tip resting over the paws.",
        svg: `<path class="phb" d="M 152 148 Q 158 154 164 148 M 176 146 Q 182 152 188 146" />
              <circle class="pdot" cx="170" cy="158" r="2.2" />
              <path class="phb" d="M 152 162 L 136 164 M 188 160 L 204 162" />
              <path class="p4b" d="M 102 172 C 118 184, 146 190, 168 182" />`
      },
      {
        label: "Tabby stripes & shade",
        weight: "Graphite Shade",
        text: "Stroke soft curving tabby marks across the back and light horizontal shadow lines under the rug.",
        svg: `<path class="pshade" d="M 116 86 L 122 102 M 136 74 L 140 90 M 156 72 L 158 88 M 96 114 L 112 118" />
              <path class="pshade" d="M 88 192 L 236 192 M 112 198 L 214 198" />
              <path class="pshade" d="M 224 88 L 232 82 L 224 82 L 232 76" />`
      }
    ]
  },

  // ── DAY 10 · TREE · 11 + O ────────────────────────────────────────────
  {
    day: 10,
    category: "Tree",
    symbol: "11 O",
    title: "Orchard Apple Tree",
    recipe: ["Number 11", "Soft O", "Bumpy rim", "Tiny apples"],
    goal: "Build a friendly round orchard tree using two curved 1s and a textured leafy crown.",
    tip: "Give your apples uneven spacing and tuck one or two near the grass below for natural storytelling.",
    steps: [
      {
        label: "Write 11 & circle O",
        weight: "2H Light",
        text: "Lightly draw two gently spreading lines like the number 11, capped by a generous round circle O.",
        svg: `<line class="pshade" x1="42" y1="198" x2="278" y2="198" />
              <path class="p2h" d="M 148 198 Q 152 154 148 122" />
              <path class="p2h" d="M 174 198 Q 170 154 174 122" />
              <circle class="p2h" cx="160" cy="92" r="56" />`
      },
      {
        label: "Textured canopy & trunk",
        weight: "HB Outline",
        text: "Trace bumpy scalloped arcs around the circle O and add small spreading root toes at the bottom of the 11.",
        svg: `<path class="p4b" d="M 122 198 Q 146 186 148 140 M 198 198 Q 174 186 172 140" />
              <path class="p4b" d="M 118 126 C 92 122, 92 84, 114 70 C 118 38, 166 28, 186 48 C 218 42, 232 76, 218 100 C 228 126, 198 146, 174 136 C 154 146, 130 140, 118 126 Z" />`
      },
      {
        label: "Round apples & stems",
        weight: "4B Crisp",
        text: "Dot 5 uneven little round apples inside the foliage with tiny curved stems—plus one resting on the grass.",
        svg: `<circle class="phb" cx="128" cy="86" r="7" />
              <circle class="phb" cx="168" cy="64" r="6.5" />
              <circle class="phb" cx="196" cy="96" r="7" />
              <circle class="phb" cx="152" cy="112" r="6.5" />
              <circle class="phb" cx="212" cy="192" r="6" />
              <path class="phb" d="M 128 79 L 130 75 M 168 57 L 170 53 M 196 89 L 198 85 M 212 186 L 214 182" />`
      },
      {
        label: "Bark texture & shade",
        weight: "Graphite Shade",
        text: "Stroke soft hatching along the right belly of the crown and tiny vertical bark marks down the trunk.",
        svg: `<path class="pshade" d="M 190 120 L 208 130 M 176 126 L 192 134 M 204 108 L 216 116" />
              <path class="pshade" d="M 156 154 L 156 168 M 166 172 L 166 186" />
              <path class="pshade" d="M 110 202 L 222 202" />`
      }
    ]
  },

  // ── DAY 11 · HOUSE · DOME + 11 ────────────────────────────────────────
  {
    day: 11,
    category: "House",
    symbol: "◠ 11",
    title: "Mushroom Fairy House",
    recipe: ["Half-dome", "Curved 11", "Spot ovals", "Door"],
    goal: "Turn a simple forest mushroom dome and stem into a charming woodland dwelling.",
    tip: "Curve the cap spots slightly smaller near the rim so the dome feels convincingly round.",
    steps: [
      {
        label: "Half-dome & soft 11",
        weight: "2H Light",
        text: "Draw a plump half-circle dome hovering over a short, rounded letter-11 stem.",
        svg: `<path class="p2h" d="M 74 128 C 74 44, 246 44, 246 128 Q 160 144 74 128 Z" />
              <path class="p2h" d="M 122 132 Q 112 172 108 198 L 212 198 Q 208 172 198 132" />`
      },
      {
        label: "Crisp cap & gill underside",
        weight: "HB Outline",
        text: "Boldly outline the rounded cap, draw its soft underside rim, and add fine radiating gill lines.",
        svg: `<path class="p4b" d="M 74 128 C 74 44, 246 44, 246 128 Q 160 146 74 128 Z" />
              <path class="p4b" d="M 122 134 Q 112 172 108 198 L 212 198 Q 208 172 198 134" />
              <path class="pshade" d="M 96 130 L 116 124 M 116 133 L 128 124 M 224 130 L 204 124 M 204 133 L 192 124" />`
      },
      {
        label: "Door, round window & spots",
        weight: "4B Crisp",
        text: "Place a cozy arched wooden door, a tiny circular attic window, and oval mushroom spots across the cap.",
        svg: `<path class="p4b" d="M 140 198 L 140 162 C 140 146, 178 146, 178 162 L 178 198" />
              <circle class="pdot" cx="170" cy="178" r="2.2" />
              <circle class="p4b" cx="160" cy="112" r="10" />
              <ellipse class="phb" cx="122" cy="86" rx="14" ry="10" />
              <ellipse class="phb" cx="184" cy="76" rx="16" ry="11" />
              <ellipse class="phb" cx="216" cy="108" rx="9" ry="7" />
              <ellipse class="phb" cx="102" cy="114" rx="7" ry="5" />`
      },
      {
        label: "Grass tufts & chimney",
        weight: "Graphite Shade",
        text: "Add a crooked tiny chimney with curled smoke, grass blades hugging the base, and soft stem shading.",
        svg: `<polyline class="p4b" points="204,76 204,52 218,52 218,86" />
              <path class="pshade" d="M 211 46 Q 222 34 214 26 Q 228 18 242 22" />
              <path class="p4b" d="M 76 198 Q 84 180 94 198 M 216 198 Q 224 182 234 198" />
              <path class="pshade" d="M 188 146 L 198 146 M 186 158 L 200 158 M 186 172 L 202 172" />`
      }
    ]
  },

  // ── DAY 12 · PERSON · DOME + 1 ────────────────────────────────────────
  {
    day: 12,
    category: "Person",
    symbol: "◠ 1",
    title: "Rainy Umbrella Walk",
    recipe: ["Half-circle", "A-coat", "Slanted 1", "Rain lines"],
    goal: "Draw a charming rainy-day walker using an umbrella dome and simple triangular raincoat.",
    tip: "Tilt the umbrella slightly toward the incoming rain streaks so the pose feels purposeful and real.",
    steps: [
      {
        label: "Dome & tilted stick",
        weight: "2H Light",
        text: "Sketch a wide tilted dome near the top and draw a gentle walking guide line descending straight underneath.",
        svg: `<path class="p2h" d="M 86 98 C 102 44, 206 42, 224 94 Z" />
              <line class="p2h" x1="156" y1="44" x2="150" y2="196" />`
      },
      {
        label: "Scalloped umbrella & handle",
        weight: "HB Outline",
        text: "Shape curved scallop waves along the umbrella bottom edge and draw crisp inner rib seams.",
        svg: `<path class="p4b" d="M 86 98 C 102 44, 206 42, 224 94 Q 202 82 182 96 Q 160 82 136 98 Q 112 84 86 98 Z" />
              <line class="p4b" x1="156" y1="44" x2="156" y2="108" />
              <path class="phb" d="M 152 54 Q 124 68 112 90 M 156 54 Q 186 66 200 88" />`
      },
      {
        label: "A-line raincoat & boots",
        weight: "4B Crisp",
        text: "Draw a clean bell-shaped raincoat tucked comfortably beneath the rim and striding rain boots below.",
        svg: `<path class="p4b" d="M 136 104 L 114 162 L 178 162 L 160 104" />
              <path class="p4b" d="M 136 162 L 122 196 L 106 196" />
              <path class="p4b" d="M 156 162 L 170 196 L 186 196" />`
      },
      {
        label: "Rain streaks & puddles",
        weight: "Graphite Shade",
        text: "Slash light parallel rain strokes slanting left across the page and ripple oval puddles around the boots.",
        svg: `<path class="pshade" d="M 52 28 L 36 68 M 82 22 L 66 60 M 244 26 L 228 66 M 272 56 L 256 98 M 56 114 L 40 154 M 248 118 L 232 158" />
              <ellipse class="pshade" cx="84" cy="202" rx="28" ry="5" />
              <ellipse class="pshade" cx="222" cy="202" rx="34" ry="6" />`
      }
    ]
  },

  // ── DAY 13 · ANIMAL · NUMBER 8 ────────────────────────────────────────
  {
    day: 13,
    category: "Animal",
    symbol: "8",
    title: "Sitting Bunny from 8",
    recipe: ["Number 8", "Long ears", "Puff tail", "Front paw"],
    goal: "Draw an adorable attentive bunny straight out of a slightly leaning number 8.",
    tip: "Tilt one ear forward and one back—that simple asymmetry brings instant curiosity to animals.",
    steps: [
      {
        label: "Write a soft 8",
        weight: "2H Light",
        text: "Lightly draw a big plump bottom oval topped by a smaller slightly forward-shifted head circle—a cozy 8.",
        svg: `<ellipse class="p2h" cx="176" cy="90" rx="26" ry="24" />
              <ellipse class="p2h" cx="150" cy="148" rx="44" ry="40" />`
      },
      {
        label: "Long ears & gentle face",
        weight: "HB Outline",
        text: "Sprout two long leaf-shaped ears from the top circle—one upright, one tilting playfully back.",
        svg: `<path class="p4b" d="M 164 68 C 156 26, 134 22, 138 56 L 154 78" />
              <path class="p4b" d="M 178 66 C 186 24, 210 26, 198 62 L 188 76" />
              <path class="p4b" d="M 172 68 C 198 68, 212 94, 192 110 C 176 116, 152 108, 152 90" />
              <circle class="pdot" cx="188" cy="86" r="3" />
              <path class="phb" d="M 204 94 L 208 98 L 202 100" />`
      },
      {
        label: "Back curve, paws & tail",
        weight: "4B Crisp",
        text: "Smooth the curving spine down to a fluffy cotton-ball tail and tuck two neat paws at the front.",
        svg: `<path class="p4b" d="M 152 108 C 110 112, 98 158, 120 186 L 202 186 C 214 186, 212 172, 194 172" />
              <path class="p4b" d="M 184 112 C 196 136, 198 164, 194 172" />
              <path class="p4b" d="M 106 164 C 86 156, 84 180, 108 180" />`
      },
      {
        label: "Whiskers & grass shadow",
        weight: "Graphite Shade",
        text: "Add inner ear shading, wispy nose whiskers, and calm horizontal pencil lines grounding the bunny.",
        svg: `<path class="pshade" d="M 146 42 L 154 66 M 192 38 L 184 62" />
              <path class="pshade" d="M 210 98 L 228 96 M 210 102 L 226 106" />
              <path class="pshade" d="M 114 166 L 138 178 M 82 192 L 234 192" />`
      }
    ]
  },

  // ── DAY 14 · TREE · LETTER J ──────────────────────────────────────────
  {
    day: 14,
    category: "Tree",
    symbol: "J",
    title: "Breezy Palm Tree from J",
    recipe: ["Bent J", "Ring bands", "5 arcs", "Frond ticks"],
    goal: "Draw a graceful coastal palm swaying over sand using a sweeping reversed letter J.",
    tip: "Start every palm frond from one central fountain dot and let each leaf droop softly like water.",
    steps: [
      {
        label: "Sweeping curve & hub",
        weight: "2H Light",
        text: "Draw a gentle curving beach mound and sweep a tall reversed J trunk rising toward the sky.",
        svg: `<path class="p2h" d="M 48 196 Q 160 174 274 196" />
              <path class="p2h" d="M 118 192 Q 142 128 184 74" />`
      },
      {
        label: "Ringed tapering trunk",
        weight: "HB Outline",
        text: "Double the curved trunk narrower near the top and mark rhythm rings climbing all the way up.",
        svg: `<path class="p4b" d="M 104 192 Q 134 128 178 74" />
              <path class="p4b" d="M 128 192 Q 152 130 190 76" />
              <path class="phb" d="M 114 176 L 134 176 M 126 156 L 146 156 M 138 136 L 156 138 M 152 116 L 168 118 M 164 98 L 180 100" />`
      },
      {
        label: "Fountain palm fronds",
        weight: "4B Crisp",
        text: "Arch five long sweeping frond spines curving outward right and left from the single crown dot.",
        svg: `<path class="p4b" d="M 184 72 Q 124 44 74 78" />
              <path class="p4b" d="M 184 72 Q 146 28 106 38" />
              <path class="p4b" d="M 184 72 Q 214 34 256 48" />
              <path class="p4b" d="M 184 72 Q 238 66 270 108" />
              <path class="p4b" d="M 184 72 Q 150 96 122 124" />`
      },
      {
        label: "Leaflets & coconuts",
        weight: "Graphite Shade",
        text: "Flick crisp parallel droplet notches under each curved spine and tuck two little coconuts underneath.",
        svg: `<circle class="phb" cx="176" cy="84" r="6" />
              <circle class="phb" cx="190" cy="84" r="5.5" />
              <path class="pshade" d="M 100 68 L 94 84 M 118 60 L 114 78 M 138 56 L 136 74 M 212 52 L 210 68 M 234 52 L 236 68 M 228 80 L 222 98 M 248 92 L 244 108" />
              <path class="p4b" d="M 48 196 Q 112 184 174 190 Q 228 194 274 196" />`
      }
    ]
  },

  // ── DAY 15 · HOUSE · STACKED BOX ──────────────────────────────────────
  {
    day: 15,
    category: "House",
    symbol: "▭ △",
    title: "Woodland Log Cabin",
    recipe: ["Rectangle", "Log lines", "Notch ends", "Smoke"],
    goal: "Draw a cozy mountain cabin with honest timber ends, a stone chimney, and tall background pines.",
    tip: "Alternating tiny circles along both corners instantly reads as stacked cabin logs!",
    steps: [
      {
        label: "Cabin box & gable",
        weight: "2H Light",
        text: "Sketch a wide low rectangle and balance a low sturdy triangle gable across the top.",
        svg: `<line class="pshade" x1="34" y1="188" x2="286" y2="188" />
              <rect class="p2h" x="84" y="114" width="152" height="74" />
              <polygon class="p2h" points="66,114 160,64 254,114" />`
      },
      {
        label: "Stacked logs & ends",
        weight: "HB Outline",
        text: "Rule horizontal log courses across the walls and pop little round protruding log ends on both sides.",
        svg: `<path class="p4b" d="M 62 116 L 160 62 L 258 116 L 240 116 L 236 188 L 84 188 L 80 116 Z" />
              <path class="phb" d="M 82 130 L 238 130 M 82 146 L 238 146 M 84 162 L 236 162 M 84 176 L 236 176" />
              <path class="p4b" d="M 80 124 L 74 124 M 80 140 L 74 140 M 80 156 L 74 156 M 240 124 L 246 124 M 240 140 L 246 140 M 240 156 L 246 156" />`
      },
      {
        label: "Timber door & chimney",
        weight: "4B Crisp",
        text: "Set a plank doorway, a square window with warm sill, and a thick stone chimney rising on the right.",
        svg: `<rect class="p4b" x="114" y="142" width="34" height="46" />
              <line class="phb" x1="125" y1="142" x2="125" y2="188" />
              <line class="phb" x1="136" y1="142" x2="136" y2="188" />
              <rect class="p4b" x="174" y="134" width="32" height="28" />
              <line class="phb" x1="190" y1="134" x2="190" y2="162" />
              <polyline class="p4b" points="212,86 212,50 236,50 236,99" />`
      },
      {
        label: "Smoke & distant pines",
        weight: "Graphite Shade",
        text: "Add curling chimney smoke and two soft little background pine silhouettes framing the cabin.",
        svg: `<path class="pshade" d="M 224 44 Q 238 28 226 18 Q 244 10 264 14" />
              <path class="pshade" d="M 52 188 L 62 154 L 72 188 M 258 188 L 268 158 L 278 188" />
              <path class="pshade" d="M 102 96 L 214 96 M 126 80 L 194 80" />`
      }
    ]
  },

  // ── DAY 16 · PERSON · LETTER X ────────────────────────────────────────
  {
    day: 16,
    category: "Person",
    symbol: "X O",
    title: "Joyful Leaping Star",
    recipe: ["Wide X", "Circle O", "Arched jump", "Shadow gap"],
    goal: "Show unmistakable joy and hangtime by stretching a figure into a bouncy floating X.",
    tip: "Leave bright empty paper between the shoes and their ground shadow—empty space equals height!",
    steps: [
      {
        label: "Light arc & wide X",
        weight: "2H Light",
        text: "Sketch a low ground line and float a lively wide X shape hovering generously above it.",
        svg: `<line class="pshade" x1="42" y1="204" x2="278" y2="204" />
              <path class="p2h" d="M 86 58 Q 160 116 228 168" />
              <path class="p2h" d="M 232 58 Q 160 114 92 168" />`
      },
      {
        label: "Head & buoyant torso",
        weight: "HB Outline",
        text: "Nestle a tilted happy head right above the crossing point and shape a curved C-torso reaching skyward.",
        svg: `<circle class="p4b" cx="160" cy="54" r="14" />
              <path class="phb" d="M 154 58 Q 160 64 166 58" />
              <path class="p4b" d="M 154 70 C 146 92, 146 112, 152 126 L 170 124 C 174 108, 174 88, 168 70 Z" />`
      },
      {
        label: "Star arms & spread legs",
        weight: "4B Crisp",
        text: "Shoot both arms gladly high overhead and bend the flying knees gently outward mid-air.",
        svg: `<path class="p4b" d="M 154 80 L 116 58 L 94 36" />
              <path class="p4b" d="M 168 80 L 204 58 L 226 36" />
              <path class="p4b" d="M 152 126 L 116 144 L 96 168 L 84 164" />
              <path class="p4b" d="M 168 126 L 204 142 L 224 166 L 236 162" />`
      },
      {
        label: "Burst lines & shadow gap",
        weight: "Graphite Shade",
        text: "Add celebratory graphite ticks by the fingertips and a detached soft oval shadow far below on the floor.",
        svg: `<path class="pshade" d="M 80 34 L 72 28 M 92 24 L 90 16 M 240 34 L 248 28 M 228 24 L 230 16" />
              <ellipse class="pshade" cx="160" cy="206" rx="46" ry="5" />
              <path class="pshade" d="M 122 178 Q 160 190 198 178" />`
      }
    ]
  },

  // ── DAY 17 · ANIMAL · NUMBER 8 ────────────────────────────────────────
  {
    day: 17,
    category: "Animal",
    symbol: "8 V",
    title: "Wise Perched Owl from 8",
    recipe: ["Tall 8", "V ear tufts", "Two big O's", "Feather U's"],
    goal: "Draw a characterful night owl straight out of a tall number 8 and big wide circle eyes.",
    tip: "Repeat rows of tiny U-shaped scales on the chest—they instantly suggest soft layered feathers.",
    steps: [
      {
        label: "Draw a tall soft 8",
        weight: "2H Light",
        text: "Lightly draw a stout upright number 8 resting above a horizontal tree branch.",
        svg: `<path class="p2h" d="M 160 54 A 34 30 0 1 1 159.9 54" />
              <ellipse class="p2h" cx="160" cy="138" rx="40" ry="44" />
              <line class="p2h" x1="54" y1="184" x2="266" y2="184" />`
      },
      {
        label: "Tufts, eyes & beak",
        weight: "HB Outline",
        text: "Crown the top loop with pointed ear tufts, draw two huge staring circle eyes, and place a diamond beak between.",
        svg: `<path class="p4b" d="M 128 66 L 122 44 L 146 58 Q 160 52 174 58 L 198 44 L 192 66" />
              <circle class="p4b" cx="144" cy="80" r="14" />
              <circle class="p4b" cx="176" cy="80" r="14" />
              <circle class="pdot" cx="144" cy="80" r="5" />
              <circle class="pdot" cx="176" cy="80" r="5" />
              <polygon class="p4b" points="160,84 154,96 160,104 166,96" />`
      },
      {
        label: "Wings, claws & branch",
        weight: "4B Crisp",
        text: "Wrap folded leaf wings along both flanks, clasp the branch with curled toes, and drop a neat tail beneath.",
        svg: `<path class="p4b" d="M 126 106 C 110 132, 114 166, 130 176" />
              <path class="p4b" d="M 194 106 C 210 132, 206 166, 190 176" />
              <path class="p4b" d="M 128 106 Q 138 144 128 176 M 192 106 Q 182 144 192 176" />
              <path class="p4b" d="M 52 186 Q 160 178 268 186" />
              <path class="p4b" d="M 146 178 L 146 190 M 152 178 L 152 190 M 168 178 L 168 190 M 174 178 L 174 190" />`
      },
      {
        label: "Belly feather U's & moon",
        weight: "Graphite Shade",
        text: "Layer delicate rows of tiny curved U-feathers down the chest and hang a quiet crescent moon in the corner.",
        svg: `<path class="pshade" d="M 146 122 Q 152 130 158 122 M 162 122 Q 168 130 174 122" />
              <path class="pshade" d="M 138 138 Q 146 146 154 138 M 156 138 Q 164 146 172 138 M 174 138 Q 182 146 186 138" />
              <path class="pshade" d="M 146 154 Q 154 162 162 154 M 162 154 Q 170 162 178 154" />
              <path class="phb" d="M 248 40 C 234 44, 232 62, 246 72 C 232 74, 220 62, 222 48 C 224 36, 236 34, 248 40 Z" />`
      }
    ]
  },

  // ── DAY 18 · TREE · Y + CURTAIN ARCS ──────────────────────────────────
  {
    day: 18,
    category: "Tree",
    symbol: "Y ︵",
    title: "Weeping Willow Cascade",
    recipe: ["Wide Y", "Umbrella dome", "Draping arcs", "Lake line"],
    goal: "Draw a peaceful drooping willow tree using long rhythmic falling curtains of pencil lines.",
    tip: "Draw every hanging strand smoothly top-to-bottom in one relaxed motion—vary lengths slightly.",
    steps: [
      {
        label: "Stout trunk & dome",
        weight: "2H Light",
        text: "Lightly sketch a gently leaning Y trunk beneath a wide soft umbrella arch.",
        svg: `<line class="pshade" x1="38" y1="196" x2="282" y2="196" />
              <path class="p2h" d="M 152 196 Q 158 148 164 98" />
              <path class="p2h" d="M 76 112 C 88 38, 232 38, 244 112" />`
      },
      {
        label: "Gnarled trunk & arch branches",
        weight: "HB Outline",
        text: "Flesh out the tapering trunk with spreading roots and draw two graceful drooping arm branches.",
        svg: `<path class="p4b" d="M 134 196 Q 150 176 152 128 Q 140 100 112 96" />
              <path class="p4b" d="M 180 196 Q 168 176 168 128 Q 186 100 212 96" />
              <path class="p4b" d="M 86 96 C 102 42, 220 42, 236 96" />`
      },
      {
        label: "Cascading willow curtains",
        weight: "4B Crisp",
        text: "Hang sweeping curved strands dropping downward from the crown like calm falling ribbons.",
        svg: `<path class="p4b" d="M 84 98 Q 68 138 66 178" />
              <path class="p4b" d="M 104 88 Q 88 132 88 182" />
              <path class="p4b" d="M 122 80 Q 112 122 110 172" />
              <path class="p4b" d="M 200 80 Q 210 122 212 176" />
              <path class="p4b" d="M 218 88 Q 232 132 232 184" />
              <path class="p4b" d="M 238 98 Q 252 138 250 174" />`
      },
      {
        label: "Wisp layers & water reflections",
        weight: "Graphite Shade",
        text: "Add finer middle wisps and gentle horizontal water ripples underneath the swaying tips.",
        svg: `<path class="pshade" d="M 94 94 Q 78 134 76 168 M 112 86 Q 100 122 100 162 M 210 86 Q 222 122 222 166 M 228 96 Q 242 134 242 162" />
              <path class="pshade" d="M 52 204 Q 106 200 160 204 T 268 202" />
              <path class="pshade" d="M 116 212 Q 160 208 212 212" />`
      }
    ]
  },

  // ── DAY 19 · HOUSE · A + X ────────────────────────────────────────────
  {
    day: 19,
    category: "House",
    symbol: "A X",
    title: "Hilltop Windmill",
    recipe: ["Letter A", "Tilted X", "Lattice sails", "Spin arcs"],
    goal: "Draw a lively spinning windmill standing proudly atop a curved hillside from an A and tilted X.",
    tip: "Tilt the sails like an X instead of an upright + sign so the blades instantly feel caught in the breeze.",
    steps: [
      {
        label: "Hill, tower A & tilted X",
        weight: "2H Light",
        text: "Draw a rolling hill curve, a tall narrow letter A tower on top, and a bold tilted X hub near its cap.",
        svg: `<path class="p2h" d="M 30 198 Q 160 144 290 198" />
              <path class="p2h" d="M 130 172 L 146 82 L 174 82 L 190 172" />
              <line class="p2h" x1="104" y1="36" x2="216" y2="148" />
              <line class="p2h" x1="216" y1="36" x2="104" y2="148" />`
      },
      {
        label: "Tower walls & arched door",
        weight: "HB Outline",
        text: "Outline the tapered windmill body, rounded dome cap, tiny arched door, and centered axle dot.",
        svg: `<path class="p4b" d="M 128 172 L 144 82 Q 160 66 176 82 L 192 172" />
              <path class="p4b" d="M 150 172 L 150 148 C 150 142, 170 142, 170 148 L 170 172" />
              <circle class="pdot" cx="160" cy="92" r="5" />
              <path class="p4b" d="M 28 198 Q 160 146 292 198" />`
      },
      {
        label: "Four wooden lattice sails",
        weight: "4B Crisp",
        text: "Add rectangular wooden paddle frames trailing cleanly behind the same side of each rotating X spoke.",
        svg: `<line class="p4b" x1="160" y1="92" x2="102" y2="38" />
              <line class="p4b" x1="160" y1="92" x2="216" y2="38" />
              <line class="p4b" x1="160" y1="92" x2="214" y2="148" />
              <line class="p4b" x1="160" y1="92" x2="102" y2="146" />
              <path class="phb" d="M 142 74 L 102 38 L 114 26 L 154 62 Z" />
              <path class="phb" d="M 176 74 L 216 38 L 228 50 L 188 86 Z" />
              <path class="phb" d="M 176 110 L 214 148 L 200 160 L 164 122 Z" />
              <path class="phb" d="M 144 110 L 102 146 L 90 134 L 132 98 Z" />`
      },
      {
        label: "Crossbars & spin arcs",
        weight: "Graphite Shade",
        text: "Hatch light lattice grids inside the sails and add curved pencil motion arcs chasing the blade tips.",
        svg: `<path class="pshade" d="M 122 22 A 76 76 0 0 1 198 22" />
              <path class="pshade" d="M 232 68 A 76 76 0 0 1 228 134" />
              <path class="pshade" d="M 116 50 L 128 38 M 130 62 L 142 50 M 190 62 L 202 50 M 184 128 L 196 140 M 118 122 L 106 134" />
              <path class="pshade" d="M 176 116 L 188 168" />`
      }
    ]
  },

  // ── DAY 20 · PERSON · 4 + L ───────────────────────────────────────────
  {
    day: 20,
    category: "Person",
    symbol: "4 L",
    title: "Quiet Reader on a Bench",
    recipe: ["Bent 4", "Bench L", "Open V book", "Ground shade"],
    goal: "Capture calm everyday storytelling by seating a relaxed reading figure on a simple park bench.",
    tip: "Bow the neck softly downward toward the open V-book—the viewer's eye automatically follows their gaze.",
    steps: [
      {
        label: "Bench L & seated 4",
        weight: "2H Light",
        text: "Draw an angled bench backrest and seat like an L, then trace a relaxed seated figure shaped like a curved 4.",
        svg: `<line class="pshade" x1="36" y1="196" x2="284" y2="196" />
              <path class="p2h" d="M 98 112 L 106 154 L 222 154" />
              <path class="p2h" d="M 134 74 Q 124 114 134 144 L 182 146 L 188 194" />`
      },
      {
        label: "Park bench planks",
        weight: "HB Outline",
        text: "Outline the horizontal wooden bench slats and sturdy vertical legs resting firmly on the ground.",
        svg: `<rect class="p4b" x="86" y="114" width="144" height="14" rx="1" />
              <rect class="p4b" x="86" y="132" width="144" height="12" rx="1" />
              <line class="p4b" x1="82" y1="152" x2="236" y2="152" />
              <path class="p4b" d="M 98 152 L 98 196 M 218 152 L 218 196" />`
      },
      {
        label: "Reader & open V book",
        weight: "4B Crisp",
        text: "Place a bowed head looking downward, curve the shoulders forward, and rest an open V-shaped book in both hands.",
        svg: `<circle class="p4b" cx="146" cy="72" r="14" />
              <path class="phb" d="M 132 66 Q 140 54 156 62" />
              <path class="p4b" d="M 138 86 Q 120 118 128 148" />
              <path class="p4b" d="M 128 148 L 180 148 L 186 196 L 200 196" />
              <path class="p4b" d="M 142 104 L 166 118 L 184 114" />
              <path class="p4b" d="M 178 106 L 194 114 L 212 104 L 196 96 Z" />`
      },
      {
        label: "Pages, grass & soft shade",
        weight: "Graphite Shade",
        text: "Add delicate page lines, tiny park grass tufts by the bench legs, and soft horizontal ground shadow.",
        svg: `<line class="phb" x1="194" y1="114" x2="196" y2="96" />
              <path class="pshade" d="M 102 198 L 218 198" />
              <path class="pshade" d="M 62 196 Q 68 182 76 196 M 242 196 Q 248 184 256 196" />
              <path class="pshade" d="M 118 164 L 204 164 M 118 172 L 196 172" />`
      }
    ]
  },

  // ── DAY 21 · ANIMAL · NUMBER 5 ────────────────────────────────────────
  {
    day: 21,
    category: "Animal",
    symbol: "5",
    title: "Fluffy Squirrel from 5",
    recipe: ["Number 5", "Curled S-tail", "Tiny acorn", "Whiskers"],
    goal: "Build a lively sitting squirrel directly from the chunky curves of a rounded number 5.",
    tip: "Make the tail almost as big as the squirrel's whole body—that contrast gives instant storybook charm.",
    steps: [
      {
        label: "Write a curvy 5",
        weight: "2H Light",
        text: "Sketch a plump reversed curve like a tall number 5 standing softly on a branch or ground line.",
        svg: `<line class="pshade" x1="48" y1="194" x2="272" y2="194" />
              <path class="p2h" d="M 148 80 L 184 74 C 152 100, 144 128, 178 136 C 210 144, 206 190, 156 190" />`
      },
      {
        label: "Head, ears & belly",
        weight: "HB Outline",
        text: "Round out a bright little head facing right with tiny perked ears and close the plump sitting belly.",
        svg: `<path class="p4b" d="M 160 80 C 178 72, 206 82, 208 98 C 204 112, 182 114, 176 116" />
              <path class="p4b" d="M 168 78 L 166 58 L 180 72" />
              <circle class="pdot" cx="192" cy="92" r="3" />
              <circle class="pdot" cx="206" cy="96" r="2.2" />
              <path class="p4b" d="M 176 116 C 156 130, 152 162, 156 190 L 198 190 C 214 176, 212 138, 188 122" />`
      },
      {
        label: "Giant fluffy S-tail",
        weight: "4B Crisp",
        text: "Sweep a generous fluffy question-mark tail rising high behind the squirrel's curved back.",
        svg: `<path class="p4b" d="M 156 184 C 98 182, 68 138, 84 94 C 98 54, 144 60, 140 100 C 138 126, 114 126, 120 148 C 126 168, 146 170, 156 170" />
              <path class="p4b" d="M 198 124 L 216 128 L 214 140" />
              <circle class="phb" cx="222" cy="134" r="6" />`
      },
      {
        label: "Fur flicks & acorn hat",
        weight: "Graphite Shade",
        text: "Cross-hatch the tiny acorn cap, flick feathery fur strokes along the big tail, and ground the paws.",
        svg: `<path class="phb" d="M 218 130 Q 222 124 228 130" />
              <path class="pshade" d="M 96 106 L 106 94 M 92 128 L 104 118 M 102 154 L 116 146 M 114 78 L 124 88" />
              <path class="pshade" d="M 164 144 L 178 144 M 164 162 L 184 162" />`
      }
    ]
  },

  // ── DAY 22 · TREE · DOUBLE 11 ─────────────────────────────────────────
  {
    day: 22,
    category: "Tree",
    symbol: "11 11",
    title: "Autumn Birch Pair",
    recipe: ["Two 11's", "Oval leaves", "Bark dashes", "Fall leaf"],
    goal: "Draw two companion silver birch trees showing depth with crisp bark markings and drifting leaves.",
    tip: "Put one tree slightly thinner and higher up the hill to create instant distance without complex perspective.",
    steps: [
      {
        label: "Two vertical pairs",
        weight: "2H Light",
        text: "Sketch a gentle slope line, one sturdy foreground 11 trunk left, and one slender distant 11 right.",
        svg: `<path class="p2h" d="M 32 198 Q 160 182 288 198" />
              <path class="p2h" d="M 116 196 L 120 34 M 142 196 L 138 34" />
              <path class="p2h" d="M 210 188 L 212 52 M 226 188 L 224 52" />`
      },
      {
        label: "Birch trunks & branches",
        weight: "HB Outline",
        text: "Outline both clean vertical trunks with gentle root flares and fine upward-reaching diagonal twigs.",
        svg: `<path class="p4b" d="M 112 196 Q 118 176 120 34 M 146 196 Q 140 176 138 34" />
              <path class="p4b" d="M 206 188 Q 212 172 212 52 M 230 188 Q 224 172 224 52" />
              <path class="phb" d="M 120 112 L 88 86 M 138 96 L 176 68 M 212 120 L 188 96 M 224 102 L 252 80" />`
      },
      {
        label: "Oval leaves & hill",
        weight: "4B Crisp",
        text: "Cluster airy delicate oval leaf shapes along the twigs and firm up the soft sloping grassy ridge.",
        svg: `<path class="p4b" d="M 28 198 Q 160 180 292 198" />
              <ellipse class="phb" cx="84" cy="82" rx="10" ry="6" transform="rotate(-24 84 82)" />
              <ellipse class="phb" cx="176" cy="64" rx="11" ry="6" transform="rotate(18 176 64)" />
              <ellipse class="phb" cx="188" cy="92" rx="9" ry="5" transform="rotate(-30 188 92)" />
              <ellipse class="phb" cx="254" cy="78" rx="10" ry="5.5" transform="rotate(20 254 78)" />
              <ellipse class="phb" cx="164" cy="126" rx="8" ry="4.5" transform="rotate(32 164 126)" />`
      },
      {
        label: "Horizontal birch bark",
        weight: "Graphite Shade",
        text: "Add crisp irregular dark horizontal dashes along the bright white bark—signature silver birch character!",
        svg: `<path class="p4b" d="M 120 64 L 130 64 M 126 84 L 138 84 M 119 104 L 132 104 M 128 128 L 139 128 M 118 152 L 134 152 M 126 174 L 141 174" />
              <path class="phb" d="M 212 74 L 220 74 M 216 98 L 224 98 M 212 126 L 220 126 M 215 154 L 224 154" />
              <path class="pshade" d="M 120 188 Q 134 180 144 190 M 148 196 L 198 196" />`
      }
    ]
  },

  // ── DAY 23 · HOUSE · HILL + O ─────────────────────────────────────────
  {
    day: 23,
    category: "House",
    symbol: "◠ O",
    title: "Hillside Round-Door House",
    recipe: ["Big hill arc", "Circle door", "Round windows", "Path"],
    goal: "Draw a cozy underground burrow house tucked peacefully inside a swelling grassy hill.",
    tip: "Keep almost every line round—the circle door, oval windows, and hill dome create warmth and harmony.",
    steps: [
      {
        label: "Big hill & round O",
        weight: "2H Light",
        text: "Draw one wide comforting dome hill across the page and nestle a clean large circle O in its center.",
        svg: `<path class="p2h" d="M 28 194 C 48 64, 272 64, 292 194" />
              <circle class="p2h" cx="160" cy="152" r="36" />`
      },
      {
        label: "Timber frame & plank door",
        weight: "HB Outline",
        text: "Thicken the circle door with an outer frame ring, add vertical plank lines, and place a centered brass knob.",
        svg: `<circle class="p4b" cx="160" cy="152" r="36" />
              <circle class="phb" cx="160" cy="152" r="29" />
              <line class="phb" x1="148" y1="126" x2="148" y2="178" />
              <line class="phb" x1="172" y1="126" x2="172" y2="178" />
              <circle class="pdot" cx="160" cy="152" r="3.2" />`
      },
      {
        label: "Twin windows, fence & chimney",
        weight: "4B Crisp",
        text: "Add two smaller round side windows, a tiny brick chimney popping out the hill crest, and a winding garden path.",
        svg: `<circle class="p4b" cx="98" cy="150" r="14" />
              <line class="phb" x1="98" y1="136" x2="98" y2="164" />
              <line class="phb" x1="84" y1="150" x2="112" y2="150" />
              <circle class="p4b" cx="222" cy="150" r="14" />
              <line class="phb" x1="222" y1="136" x2="222" y2="164" />
              <line class="phb" x1="208" y1="150" x2="236" y2="150" />
              <path class="p4b" d="M 32 194 C 52 72, 268 72, 288 194" />
              <polyline class="p4b" points="190,104 190,72 210,72 210,112" />`
      },
      {
        label: "Smoke, grass & stone path",
        weight: "Graphite Shade",
        text: "Stroke gentle curling smoke upward, lay flat stepping stones away from the door, and shade the mossy eaves.",
        svg: `<path class="pshade" d="M 200 66 Q 214 50 202 40 Q 218 30 240 34" />
              <path class="p4b" d="M 142 186 Q 126 204 102 216 M 178 186 Q 186 204 194 216" />
              <ellipse class="phb" cx="152" cy="200" rx="14" ry="3.5" />
              <ellipse class="phb" cx="144" cy="212" rx="16" ry="4" />
              <path class="pshade" d="M 118 112 Q 160 98 202 112 M 72 186 Q 82 172 90 186 M 234 186 Q 246 172 256 186" />`
      }
    ]
  },

  // ── DAY 24 · PERSON · C + J ───────────────────────────────────────────
  {
    day: 24,
    category: "Person",
    symbol: "C J",
    title: "Calm Fisherman Casting",
    recipe: ["Curve C", "Bowing rod", "Drip line", "Water O's"],
    goal: "Draw a tranquil lakeside angler with a gracefully flexing fishing rod and expanding ring ripples.",
    tip: "Arch the fishing rod in one uninterrupted curve—even a delicate line communicates real tension.",
    steps: [
      {
        label: "Pier line & soft C",
        weight: "2H Light",
        text: "Sketch a flat wooden dock edge left and a calm curving C-spine seated gracefully near its tip.",
        svg: `<line class="p2h" x1="28" y1="156" x2="146" y2="156" />
              <path class="p2h" d="M 112 72 Q 94 114 114 148" />
              <path class="p2h" d="M 134 128 Q 198 92 252 62" />`
      },
      {
        label: "Dock posts & seated angler",
        weight: "HB Outline",
        text: "Solidify the wooden dock, seat the relaxed angler wearing a brimmed sun hat, and dangle both legs over the edge.",
        svg: `<path class="p4b" d="M 28 156 L 146 156 L 146 168 L 28 168" />
              <line class="p4b" x1="56" y1="168" x2="56" y2="198" />
              <line class="p4b" x1="126" y1="168" x2="126" y2="198" />
              <circle class="p4b" cx="112" cy="76" r="12" />
              <path class="p4b" d="M 92 70 Q 112 64 134 72" />
              <path class="p4b" d="M 106 90 Q 98 122 114 148 L 142 152 L 152 184" />`
      },
      {
        label: "Flexing rod & fishing line",
        weight: "4B Crisp",
        text: "Arc the long slender fishing rod high right and drop a straight delicate pencil line down to the water surface.",
        svg: `<path class="p4b" d="M 116 106 L 144 126" />
              <path class="p4b" d="M 132 132 Q 196 92 254 54" />
              <line class="phb" x1="254" y1="54" x2="254" y2="188" />
              <circle class="pdot" cx="254" cy="188" r="2.6" />`
      },
      {
        label: "Lake ripples & horizon",
        weight: "Graphite Shade",
        text: "Frame the bobber with calm expanding ovals and add faint shimmering horizon lines across the lake.",
        svg: `<ellipse class="pshade" cx="254" cy="190" rx="14" ry="3.5" />
              <ellipse class="pshade" cx="254" cy="192" rx="28" ry="6" />
              <path class="pshade" d="M 148 186 L 214 186 M 34 198 L 118 198" />
              <path class="pshade" d="M 156 176 L 284 176" />`
      }
    ]
  },

  // ── DAY 25 · ANIMAL · NUMBER 2 ────────────────────────────────────────
  {
    day: 25,
    category: "Animal",
    symbol: "2",
    title: "Cheeky Pond Duck from 2",
    recipe: ["Round 2", "Flat bill", "Oval wing", "Ripples"],
    goal: "Compare how shortening and rounding a number 2 turns yesterday's swan into a playful pond duck.",
    tip: "Same number 2, totally different mood! Shorter neck + perked tail = instant bouncy duck.",
    steps: [
      {
        label: "Short chubby 2",
        weight: "2H Light",
        text: "Lightly draw a shorter, rounder number 2 with a snug compact curve and short flat tail.",
        svg: `<path class="p2h" d="M 110 100 C 112 64, 158 62, 158 94 C 158 118, 122 136, 114 160 L 216 160" />`
      },
      {
        label: "Head, flat bill & eye",
        weight: "HB Outline",
        text: "Thicken the short rounded neck, poke a cheerful duck bill forward, and add a bright twinkling dot eye.",
        svg: `<path class="p4b" d="M 110 100 C 112 64, 158 62, 158 94 C 158 118, 122 136, 114 160 L 216 160" />
              <path class="p4b" d="M 110 92 Q 86 96 86 104 Q 100 112 114 106" />
              <circle class="pdot" cx="128" cy="86" r="3" />
              <path class="phb" d="M 150 96 C 148 112, 146 126, 148 136" />`
      },
      {
        label: "Plump body & cheeky tail",
        weight: "4B Crisp",
        text: "Sweep a cozy curved back upward into a perky little upturned duck tail and tuck a compact wing oval inside.",
        svg: `<path class="p4b" d="M 148 132 C 176 122, 212 128, 226 118 L 236 112 L 228 142 C 224 152, 220 158, 216 160" />
              <path class="phb" d="M 150 148 C 162 132, 192 132, 212 146 C 194 156, 166 156, 150 148 Z" />
              <path class="phb" d="M 164 146 Q 182 140 198 146" />`
      },
      {
        label: "Tuft & pond ripples",
        weight: "Graphite Shade",
        text: "Add two cheeky little feathers atop the head, light belly shading, and gentle oval pond wakes behind.",
        svg: `<path class="p4b" d="M 134 68 Q 140 54 148 64 M 142 68 Q 150 58 156 68" />
              <path class="pshade" d="M 88 172 Q 158 164 244 170" />
              <path class="pshade" d="M 122 184 Q 178 180 236 184" />
              <path class="pshade" d="M 156 154 L 196 154" />`
      }
    ]
  },

  // ── DAY 26 · TREE · LETTER S ──────────────────────────────────────────
  {
    day: 26,
    category: "Tree",
    symbol: "S",
    title: "Twisted Hilltop Bonsai",
    recipe: ["Bold S", "Wide roots", "3 flat pads", "Wind grass"],
    goal: "Draw an expressive windswept pine bonsai perched dramatically on a rock ridge from a curved S.",
    tip: "Keep canopy pads flat along the bottom and puffy on top—just like resting little clouds.",
    steps: [
      {
        label: "Sweeping S trunk",
        weight: "2H Light",
        text: "Sketch a low rugged cliff curve and wind a bold S-shaped spine climbing gracefully upward across it.",
        svg: `<path class="p2h" d="M 38 194 Q 140 162 284 196" />
              <path class="p2h" d="M 148 186 C 102 152, 206 116, 152 64" />`
      },
      {
        label: "Gnarled trunk & root claws",
        weight: "HB Outline",
        text: "Trace tapering sinuous curves along both sides of the S and grip the cliff face with branching roots.",
        svg: `<path class="p4b" d="M 128 184 C 102 150, 174 118, 146 68" />
              <path class="p4b" d="M 164 184 C 132 152, 212 122, 160 66" />
              <path class="p4b" d="M 134 128 Q 98 118 82 114" />
              <path class="p4b" d="M 164 110 Q 198 100 220 98" />`
      },
      {
        label: "Three calm cloud pads",
        weight: "4B Crisp",
        text: "Crown each branch tip with a graceful flattened leaf pad—low left, mid right, and soaring peak.",
        svg: `<path class="p4b" d="M 52 114 C 52 94, 96 86, 114 106 L 114 114 Z" />
              <path class="p4b" d="M 186 98 C 192 78, 240 72, 254 92 L 254 98 Z" />
              <path class="p4b" d="M 118 66 C 122 38, 186 32, 198 58 L 198 66 Z" />`
      },
      {
        label: "Cliff ridge & hatching",
        weight: "Graphite Shade",
        text: "Shade the underside of each leaf pad, etch crisp cliff cracks, and add breezy tufts of ridge grass.",
        svg: `<path class="p4b" d="M 38 194 Q 140 164 286 196" />
              <path class="pshade" d="M 60 112 L 106 112 M 196 96 L 246 96 M 126 64 L 190 64" />
              <path class="pshade" d="M 122 142 L 132 148 M 164 134 L 174 138 M 84 186 Q 90 174 96 186 M 208 188 Q 214 176 220 188" />`
      }
    ]
  },

  // ── DAY 27 · HOUSE · TRIANGLE + WAVES ─────────────────────────────────
  {
    day: 27,
    category: "House",
    symbol: "△ ≈",
    title: "Stilt River Boathouse",
    recipe: ["Triangle", "Stilt legs", "Ripples", "Small boat"],
    goal: "Draw a tranquil waterfront boathouse elevated on timber stilts with mirrored pencil water reflections.",
    tip: "Echo every vertical stilt straight down into wiggly horizontal lines—instant believable water reflection!",
    steps: [
      {
        label: "Water line & stilt box",
        weight: "2H Light",
        text: "Lay a calm horizontal shoreline and lift a simple gable house on vertical wooden stilts above the water.",
        svg: `<line class="p2h" x1="28" y1="168" x2="292" y2="168" />
              <rect class="p2h" x="98" y="96" width="124" height="54" />
              <polygon class="p2h" points="82,96 160,48 238,96" />`
      },
      {
        label: "Boathouse & timber stilts",
        weight: "HB Outline",
        text: "Outline the gabled roof, wide open boat bay doorway, cozy side window, and four solid wooden piers.",
        svg: `<path class="p4b" d="M 78 98 L 160 46 L 242 98 L 222 98 L 222 150 L 98 150 L 98 98 Z" />
              <path class="p4b" d="M 116 150 L 116 116 L 164 116 L 164 150" />
              <rect class="p4b" x="180" y="114" width="24" height="22" />
              <line class="p4b" x1="106" y1="150" x2="106" y2="178" />
              <line class="p4b" x1="160" y1="150" x2="160" y2="178" />
              <line class="p4b" x1="214" y1="150" x2="214" y2="178" />`
      },
      {
        label: "Floating rowboat",
        weight: "4B Crisp",
        text: "Moored softly right in front, sketch a simple curved wooden rowboat bobbing calmly on the lake.",
        svg: `<path class="p4b" d="M 188 184 L 266 178 L 252 198 Q 218 202 196 196 Z" />
              <line class="phb" x1="176" y1="174" x2="192" y2="184" />
              <line class="p4b" x1="28" y1="168" x2="292" y2="168" />`
      },
      {
        label: "Water reflections & reeds",
        weight: "Graphite Shade",
        text: "Wiggle faint reflection lines directly beneath the stilts and boat, and add slender reeds left.",
        svg: `<path class="pshade" d="M 98 186 L 114 186 M 102 196 L 112 196 M 152 188 L 168 188 M 204 206 L 248 206" />
              <path class="pshade" d="M 48 168 L 42 138 M 54 168 L 56 144 M 62 168 L 68 148" />
              <path class="pshade" d="M 122 126 L 158 126 M 122 134 L 158 134" />`
      }
    ]
  },

  // ── DAY 28 · PERSON · S + TRIANGLE ────────────────────────────────────
  {
    day: 28,
    category: "Person",
    symbol: "S △",
    title: "Twirling Dancer from S",
    recipe: ["Flowing S", "Swirl △ skirt", "Graceful arms", "Arcs"],
    goal: "Show music and grace in pure pencil by curving a whole dancer along one rhythmic letter S.",
    tip: "Flare the skirt wide to one side so even a completely still drawing looks caught mid-twirl.",
    steps: [
      {
        label: "Sweeping S curve",
        weight: "2H Light",
        text: "Draw a lively tall letter S from raised fingertips curving down through head, torso, and poised toe.",
        svg: `<path class="p2h" d="M 124 38 C 166 56, 178 100, 148 142 C 132 166, 152 188, 162 204" />`
      },
      {
        label: "Tilted head & torso",
        weight: "HB Outline",
        text: "Nestle a serenely tilted oval head along the upper curve and outline a slim curving waist.",
        svg: `<circle class="p4b" cx="164" cy="54" r="13" />
              <path class="phb" d="M 152 46 Q 140 50 134 64" />
              <path class="p4b" d="M 160 68 Q 148 92 152 114 L 168 114 Q 174 92 168 70" />`
      },
      {
        label: "Flared triangle skirt",
        weight: "4B Crisp",
        text: "Sweep a flowing, wavy triangle skirt twirling outward right and add graceful poised dancing legs.",
        svg: `<path class="p4b" d="M 150 114 L 106 154 Q 134 148 158 160 Q 186 146 218 152 L 170 114" />
              <path class="p4b" d="M 152 156 L 154 202 L 164 204" />
              <path class="p4b" d="M 168 156 L 194 176 L 184 198" />`
      },
      {
        label: "Ribbon arms & swirl ticks",
        weight: "Graphite Shade",
        text: "Extend fluid curving arms outward and circle light dashed motion arcs around the spinning hem.",
        svg: `<path class="p4b" d="M 158 78 Q 124 62 96 42" />
              <path class="p4b" d="M 170 78 Q 204 82 232 62" />
              <path class="pshade" d="M 94 166 Q 160 182 224 164" />
              <path class="pshade" d="M 122 142 Q 132 128 142 146 M 184 144 Q 182 128 172 132" />`
      }
    ]
  },

  // ── DAY 29 · ANIMAL · NUMBER 6 ────────────────────────────────────────
  {
    day: 29,
    category: "Animal",
    symbol: "6 O",
    title: "Happy Sitting Dog from 6",
    recipe: ["Plump 6", "Oval snout", "Floppy ear", "Wag tail"],
    goal: "Draw a loyal smiling dog waiting patiently beside you from a rounded number 6 and oval snout.",
    tip: "Add two tiny motion ticks beside a raised tail—even in plain pencil the tail instantly wags!",
    steps: [
      {
        label: "Standing soft 6",
        weight: "2H Light",
        text: "Sketch a plump upright number 6 sitting solidly on a flat ground line, leaving room above for the head.",
        svg: `<line class="pshade" x1="42" y1="196" x2="278" y2="196" />
              <path class="p2h" d="M 162 88 C 102 108, 92 184, 152 194 C 204 198, 212 144, 168 138" />`
      },
      {
        label: "Head, snout & floppy ear",
        weight: "HB Outline",
        text: "Place a friendly round head topped by a smooth oval snout, shiny dot nose, and drooping curved ear.",
        svg: `<path class="p4b" d="M 156 60 C 178 48, 206 58, 216 74 L 228 82 C 228 96, 208 100, 192 98" />
              <circle class="pdot" cx="226" cy="80" r="3.4" />
              <circle class="pdot" cx="196" cy="72" r="2.8" />
              <path class="p4b" d="M 166 64 C 150 70, 146 98, 160 106 C 176 108, 180 84, 174 68" />`
      },
      {
        label: "Chest, front leg & wagging tail",
        weight: "4B Crisp",
        text: "Draw a proud upright chest dropping straight into neat front paws, round seated haunch, and a cheerful raised tail.",
        svg: `<path class="p4b" d="M 192 98 C 194 134, 196 164, 194 194 L 210 194" />
              <path class="p4b" d="M 156 104 C 118 118, 108 164, 128 194 L 182 194" />
              <path class="p4b" d="M 134 156 C 152 146, 174 162, 166 194" />
              <path class="p4b" d="M 116 172 Q 86 154 78 126" />`
      },
      {
        label: "Smile, collar & wag ticks",
        weight: "Graphite Shade",
        text: "Add a gentle collar band, warm smile curve, light back shading, and brisk curved wag lines by the tail!",
        svg: `<path class="phb" d="M 156 104 Q 178 110 194 102" />
              <path class="phb" d="M 204 92 Q 214 94 220 88" />
              <path class="pshade" d="M 68 124 Q 70 112 78 106 M 88 122 Q 94 112 96 104" />
              <path class="pshade" d="M 122 142 L 136 144 M 118 160 L 132 162 M 108 198 L 222 198" />`
      }
    ]
  },

  // ── DAY 30 · HOUSE + TREE · Y + □ ─────────────────────────────────────
  {
    day: 30,
    category: "House",
    symbol: "Y □",
    title: "Oak Branch Treehouse",
    recipe: ["Sturdy Y", "Box perch", "Rope ladder", "Canopy"],
    goal: "Celebrate Day 30 by uniting a mighty tree, a cozy wooden hideout, and a swaying rope ladder!",
    tip: "Draw the tree's strong fork first—let the little cabin rest honestly right between the branches.",
    steps: [
      {
        label: "Mighty Y & box guide",
        weight: "2H Light",
        text: "Sketch a bold solid Y tree trunk rising from soft ground and tuck a cozy square perch right inside its fork.",
        svg: `<line class="pshade" x1="36" y1="202" x2="284" y2="202" />
              <path class="p2h" d="M 142 202 L 146 132 L 98 92 M 178 202 L 174 132 L 224 92" />
              <rect class="p2h" x="118" y="82" width="84" height="52" />`
      },
      {
        label: "Treehouse cabin & ladder",
        weight: "HB Outline",
        text: "Outline the planked hideout with a sloped triangle roof, tiny lookout window, and swaying rope ladder reaching down.",
        svg: `<path class="p4b" d="M 104 86 L 160 48 L 216 86 L 200 86 L 200 134 L 120 134 L 120 86 Z" />
              <rect class="p4b" x="148" y="96" width="24" height="24" />
              <line class="phb" x1="160" y1="96" x2="160" y2="120" />
              <line class="p4b" x1="114" y1="134" x2="206" y2="134" />
              <path class="phb" d="M 134 134 Q 126 168 128 200 M 154 134 Q 146 168 148 200" />
              <path class="phb" d="M 131 148 L 151 148 M 128 164 L 148 164 M 128 180 L 148 180 M 128 194 L 148 194" />`
      },
      {
        label: "Thick branches & canopy",
        weight: "4B Crisp",
        text: "Solidify the massive gripping tree trunk underneath and wrap billowing oak clouds generously around the roof.",
        svg: `<path class="p4b" d="M 118 202 Q 138 182 140 134 M 202 202 Q 182 182 180 134" />
              <path class="p4b" d="M 120 116 Q 94 114 78 100 C 56 80, 74 44, 110 48 C 122 22, 198 20, 212 46 C 248 40, 266 78, 240 100 C 228 112, 214 114, 200 114" />`
      },
      {
        label: "Tire swing & pencil shade",
        weight: "Graphite Shade",
        text: "Finish your 30-day sketchbook journey with a hanging tire swing on the right limb and gentle bark shading.",
        svg: `<line class="phb" x1="226" y1="112" x2="226" y2="162" />
              <ellipse class="p4b" cx="226" cy="172" rx="10" ry="12" />
              <ellipse class="phb" cx="226" cy="172" rx="4.5" ry="6" />
              <path class="pshade" d="M 164 148 L 164 166 M 172 170 L 172 190 M 126 106 L 142 106 M 180 106 L 194 106" />
              <path class="pshade" d="M 88 204 L 246 204 M 248 50 Q 260 40 272 48" />`
      }
    ]
  }
];
