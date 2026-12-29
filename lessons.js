/* AliveSketch — Complete 30-Day Motion Drawing Curriculum
 * ViewBox for all SVG lessons: 0 0 300 220
 * Each step adds incremental SVG elements in `svg` so the stroke engine
 * can animate only the new strokes while keeping prior steps visible.
 * Supported classes:
 *   .stroke    — primary charcoal ink line
 *   .thin      — secondary delicate detail / hatch / motion line
 *   .guide     — dashed terracotta construction / action line
 *   .ink-fill  — subtle charcoal solid fill (eyes, dots, silhouette accents)
 *   .soft-fill — delicate translucent warm wash (glows, splashes, clouds)
 */

window.ALIVE_LESSONS = [
  // ───────────────────────── PHASE 1: SHAPES & LIVELINESS ─────────────────────────
  {
    day: 1,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Line of Action",
    title: "Curved Line of Action",
    goal: "Replace a stiff vertical stick figure with one sweeping tilted curve that drives the whole pose.",
    tip: "Draw the curve in one confident wrist motion—if the curve leans, the character already looks alive.",
    steps: [
      {
        label: "Action curve",
        text: "Sketch one sweeping forward-tilted line from head to heel. That single C-curve holds all the energy.",
        svg: `<path class="guide" d="M 164 34 Q 154 112 124 190" />`
      },
      {
        label: "Head & tilt",
        text: "Place a tilted oval head slightly ahead of the curve—nose direction sets where the figure is going.",
        svg: `<circle class="stroke" cx="164" cy="48" r="15" />
              <path class="thin" d="M 176 47 L 180 51 L 175 53" />`
      },
      {
        label: "Torso & stride",
        text: "Wrap a simple bean torso on the curve, then stride the front leg forward and push off the back toe.",
        svg: `<path class="stroke" d="M 157 64 C 142 74, 136 102, 146 122 C 158 122, 166 100, 164 68 Z" />
              <path class="stroke" d="M 153 121 L 178 156 L 188 190 L 198 190" />
              <path class="stroke" d="M 145 122 L 118 156 L 100 186 L 94 182" />`
      },
      {
        label: "Counter-swing arms",
        text: "Swing the opposite arms freely and anchor the stride with a relaxed ground shadow.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 159 76 L 188 100 L 198 124" />
              <path class="stroke" d="M 146 78 L 118 108 L 106 130" />
              <ellipse class="soft-fill" cx="148" cy="195" rx="64" ry="6" />
              <line class="thin" x1="58" y1="194" x2="242" y2="194" />`
      }
    ]
  },
  {
    day: 2,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Organic Curves",
    title: "Swaying Tree Shapes",
    goal: "Turn a rigid lollipop tree into a wind-bent tree with rhythm and tapered branches.",
    tip: "Keep branches curving outward in the same breeze direction so the eye reads wind immediately.",
    steps: [
      {
        label: "Wind spine",
        text: "Start with a gentle S-curve rising upward and bending right with the breeze.",
        svg: `<path class="guide" d="M 138 194 Q 146 126 176 62" />`
      },
      {
        label: "Tapered trunk",
        text: "Echo the curve with two tapering lines that flare wider at the roots for weight.",
        svg: `<path class="stroke" d="M 116 192 Q 138 152 152 86" />
              <path class="stroke" d="M 164 192 Q 154 150 166 86" />
              <path class="thin" d="M 102 194 Q 138 198 182 194" />`
      },
      {
        label: "Sweeping branches",
        text: "Branch outward unevenly—one low sweeping arm leaning right, one shorter counterweight left.",
        svg: `<path class="stroke" d="M 157 128 Q 194 106 226 102" />
              <path class="stroke" d="M 150 108 Q 124 94 98 98" />
              <path class="thin" d="M 140 162 Q 142 138 150 118" />`
      },
      {
        label: "Cloud canopy & leaves",
        text: "Group foliage into breezy layered cloud shapes, then toss two loose leaves into the gust.",
        fadeGuides: true,
        svg: `<path class="soft-fill" d="M 96 96 C 78 58, 134 26, 178 44 C 222 28, 258 68, 232 104 C 216 124, 122 126, 96 96 Z" />
              <path class="stroke" d="M 96 96 C 78 58, 134 26, 178 44 C 222 28, 258 68, 232 104 C 216 124, 122 126, 96 96 Z" />
              <path class="thin" d="M 122 88 Q 146 72 174 84" />
              <path class="guide" d="M 238 62 Q 258 54 274 66" />
              <path class="stroke" d="M 248 70 Q 256 64 260 72 Q 252 75 248 70 Z" />
              <path class="guide" d="M 244 96 Q 264 90 278 98" />
              <path class="stroke" d="M 258 98 Q 265 92 270 100 Q 262 103 258 98 Z" />`
      }
    ]
  },
  {
    day: 3,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Leading Curves",
    title: "A House That Feels Alive",
    goal: "Give a humble cottage warmth using subtle tilts, a curving path, and rising chimney smoke.",
    tip: "A perfectly symmetrical box feels cold; a tiny lean and a winding path invite the viewer inside.",
    steps: [
      {
        label: "Warm silhouette",
        text: "Draw a slightly cozy, relaxed box topped with a generous overhanging triangle roof.",
        svg: `<path class="stroke" d="M 88 106 L 84 184 L 208 184 L 204 106" />
              <path class="stroke" d="M 68 109 L 146 50 L 224 109 Z" />`
      },
      {
        label: "Door, window & chimney",
        text: "Add an arched wooden door, a glowing paned window, and a sturdy chimney breaking the roofline.",
        svg: `<path class="stroke" d="M 114 184 L 114 146 C 114 134, 142 134, 142 146 L 142 184" />
              <circle class="ink-fill" cx="135" cy="164" r="2" />
              <rect class="stroke" x="160" y="128" width="28" height="28" rx="2" />
              <line class="thin" x1="174" y1="128" x2="174" y2="156" />
              <line class="thin" x1="160" y1="142" x2="188" y2="142" />
              <polyline class="stroke" points="178,76 178,48 198,48 198,90" />`
      },
      {
        label: "Curving pathway",
        text: "Guide the eye straight from the front door with an S-curving gravel path widening toward us.",
        svg: `<path class="stroke" d="M 116 184 Q 98 198 70 208" />
              <path class="stroke" d="M 140 184 Q 130 198 122 208" />
              <ellipse class="thin" cx="116" cy="195" rx="6" ry="2.2" />
              <ellipse class="thin" cx="102" cy="203" rx="8" ry="2.5" />`
      },
      {
        label: "Smoke & garden life",
        text: "Crown the chimney with drifting S-curve smoke and nestle soft bushes at both corners.",
        svg: `<path class="guide" d="M 188 42 Q 204 28 192 18 Q 208 10 226 12" />
              <path class="soft-fill" d="M 52 184 C 52 162, 76 158, 84 184 Z" />
              <path class="stroke" d="M 52 184 C 52 162, 76 158, 84 184" />
              <path class="soft-fill" d="M 206 184 C 212 166, 238 164, 244 184 Z" />
              <path class="stroke" d="M 206 184 C 212 166, 238 164, 244 184" />
              <line class="thin" x1="36" y1="184" x2="264" y2="184" />`
      }
    ]
  },
  {
    day: 4,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Squash & Stretch",
    title: "Bouncing Ball Physics",
    goal: "Keep volume constant while stretching into speed and squashing flat on ground impact.",
    tip: "Fastest points stretch longest along the arc; contact points flatten horizontally on the floor.",
    steps: [
      {
        label: "Bounce arc",
        text: "Map two diminishing parabolic arcs over a crisp ground line.",
        svg: `<line class="thin" x1="28" y1="184" x2="272" y2="184" />
              <path class="guide" d="M 48 64 Q 100 62 138 180 Q 174 88 228 112 Q 248 124 256 180" />`
      },
      {
        label: "Top apex ball",
        text: "Draw a clean round circle at the slow starting point where gravity hasn't pulled it thin yet.",
        svg: `<circle class="stroke" cx="48" cy="64" r="18" />
              <circle class="soft-fill" cx="48" cy="64" r="18" />`
      },
      {
        label: "Stretch & impact squash",
        text: "Elongate the ball downward while falling fast, then squash it wide and flat on impact!",
        svg: `<ellipse class="stroke" cx="102" cy="116" rx="13" ry="23" transform="rotate(-24 102 116)" />
              <ellipse class="stroke" cx="138" cy="172" rx="25" ry="12" />
              <ellipse class="soft-fill" cx="138" cy="172" rx="25" ry="12" />`
      },
      {
        label: "Rebound & energy ticks",
        text: "Show the ball recovering its round shape at the second apex and add tiny impact sparks.",
        fadeGuides: true,
        svg: `<ellipse class="stroke" cx="168" cy="126" rx="14" ry="21" transform="rotate(20 168 126)" />
              <circle class="stroke" cx="218" cy="112" r="16" />
              <path class="thin" d="M 106 174 L 96 164 M 170 174 L 180 164" />
              <path class="thin" d="M 88 94 L 82 82 M 182 146 L 188 158" />`
      }
    ]
  },
  {
    day: 5,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "S-Curve Flow",
    title: "Floating Feather Drift",
    goal: "Capture weightless deceleration using a lazy figure-S drift path and curved quill.",
    tip: "Objects that float resist gravity—let the tip curl slightly against the direction of drift.",
    steps: [
      {
        label: "Drift path",
        text: "Trace a wide, unhurried S-curve descending across the page.",
        svg: `<path class="guide" d="M 82 32 C 180 56, 70 118, 214 152 C 254 162, 198 188, 160 194" />`
      },
      {
        label: "Feather spine",
        text: "Near the end of the path, draw one graceful curving quill spine tilted softly.",
        svg: `<path class="stroke" d="M 122 146 C 148 112, 182 88, 224 62" />`
      },
      {
        label: "Outer vane shape",
        text: "Wrap a delicate teardrop leaf shape around the quill with a slight ruffle along the edge.",
        svg: `<path class="soft-fill" d="M 140 124 C 138 88, 178 54, 224 62 C 216 98, 184 128, 140 124 Z" />
              <path class="stroke" d="M 140 124 C 138 88, 178 54, 224 62 C 216 98, 184 128, 140 124 Z" />`
      },
      {
        label: "Notches & ghost trails",
        text: "Carve two gentle notches in the plume and add faint arc strokes to show its swaying descent.",
        fadeGuides: true,
        svg: `<path class="thin" d="M 164 84 L 154 96 M 192 98 L 182 88" />
              <path class="thin" d="M 96 62 Q 112 72 104 82" />
              <path class="thin" d="M 206 138 Q 222 132 232 142" />
              <ellipse class="soft-fill" cx="152" cy="196" rx="46" ry="5" />`
      }
    ]
  },
  {
    day: 6,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Tilt & Attitude",
    title: "Curious Songbird Perch",
    goal: "Communicate alertness in a tiny bird using head tilt, puffed chest, and a lifted tail.",
    tip: "One angle change between head and body gives instant personality—zero complex feathers needed.",
    steps: [
      {
        label: "Perch & body axis",
        text: "Draw a gently bowing twig and mark the bird's diagonal teardrop spine across it.",
        svg: `<path class="stroke" d="M 38 158 Q 148 134 266 144" />
              <path class="guide" d="M 102 126 Q 158 100 184 68" />`
      },
      {
        label: "Teardrop body & head",
        text: "Sit a plump oval torso on the branch and nestle a round head slightly lifted and forward.",
        svg: `<path class="soft-fill" d="M 118 120 C 122 88, 162 72, 188 92 C 194 122, 152 142, 118 120 Z" />
              <path class="stroke" d="M 118 120 C 122 88, 162 72, 188 92 C 194 122, 152 142, 118 120 Z" />
              <circle class="stroke" cx="182" cy="74" r="19" />`
      },
      {
        label: "Tail, beak & eye",
        text: "Flick a snappy tail upward for balance, add a pointed beak looking up, and a bright eye.",
        svg: `<path class="stroke" d="M 122 118 L 76 112 L 84 128 L 128 126" />
              <path class="stroke" d="M 200 68 L 222 64 L 201 79" />
              <circle class="ink-fill" cx="189" cy="69" r="3.2" />`
      },
      {
        label: "Wing, feet & chirp",
        text: "Tuck a curved wing along the body, clasp the twig with fine toes, and add a gentle musical chirp.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 136 106 C 148 92, 174 96, 178 110 C 160 120, 142 118, 136 106 Z" />
              <path class="stroke" d="M 150 134 L 148 150 M 164 132 L 164 148" />
              <path class="thin" d="M 232 48 Q 246 38 258 46" />
              <path class="thin" d="M 236 62 Q 250 56 260 64" />
              <path class="stroke" d="M 226 140 Q 240 122 254 128 Q 242 144 226 140 Z" />`
      }
    ]
  },
  {
    day: 7,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Wave Motion",
    title: "Fluttering Pennant Flag",
    goal: "Draw believable fabric ripples using alternating crests and troughs along a twin wave.",
    tip: "Fabric gets slightly looser and narrower in the breeze away from the sturdy pole.",
    steps: [
      {
        label: "Pole & breeze wave",
        text: "Plant a gently bowed flagpole and sketch the central wave curve streaming right.",
        svg: `<path class="stroke" d="M 68 196 Q 64 114 72 34" />
              <circle class="ink-fill" cx="72" cy="30" r="4" />
              <path class="guide" d="M 72 58 Q 130 34 172 68 T 256 62" />`
      },
      {
        label: "Top & bottom wave",
        text: "Mirror the center wave on top and bottom edges, tapering smoothly toward the pennant tail.",
        svg: `<path class="stroke" d="M 70 40 C 118 22, 146 60, 194 48 C 222 40, 240 48, 258 56" />
              <path class="stroke" d="M 68 92 C 114 72, 148 108, 196 92 C 220 84, 236 86, 258 56" />`
      },
      {
        label: "Fold shadow seams",
        text: "Connect each top peak down to its matching bottom trough with a soft vertical crease.",
        svg: `<path class="thin" d="M 122 40 Q 120 66 124 85" />
              <path class="thin" d="M 184 50 Q 186 72 182 94" />
              <path class="soft-fill" d="M 122 40 C 146 54, 166 56, 184 50 L 182 94 C 164 98, 144 90, 124 85 Z" />`
      },
      {
        label: "Wind lines & ground",
        text: "Finish with two crisp breeze streaks sweeping past the tail and a rooted patch of grass.",
        fadeGuides: true,
        svg: `<path class="guide" d="M 192 26 Q 230 18 264 30" />
              <path class="guide" d="M 218 112 Q 248 106 274 114" />
              <path class="thin" d="M 38 196 Q 68 188 106 196" />`
      }
    ]
  },
  {
    day: 8,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Compression & Coil",
    title: "Pouncing Cat Stretch",
    goal: "Show coiled feline energy before a leap with a low chest, high hips, and rhythmic tail.",
    tip: "Lower the shoulders below the hips to telegraph spring-loaded anticipation!",
    steps: [
      {
        label: "Coiled S-spine",
        text: "Sketch a sloping S-curve: head tucked low, belly dipping near the ground, hips raised high.",
        svg: `<path class="guide" d="M 206 130 Q 178 156 134 112 Q 96 74 58 108" />`
      },
      {
        label: "Head & attentive ears",
        text: "Place a round head looking forward along the ground with sharp forward-tilted ears.",
        svg: `<circle class="stroke" cx="206" cy="128" r="18" />
              <path class="stroke" d="M 196 112 L 200 96 L 212 110" />
              <path class="stroke" d="M 212 112 L 222 98 L 224 118" />`
      },
      {
        label: "Back & crouching legs",
        text: "Shape the curved back from neck to high rump, stretch the front paws out, and tuck hind legs tight.",
        svg: `<path class="stroke" d="M 190 132 C 166 146, 146 108, 114 110 C 96 112, 88 134, 98 152" />
              <path class="stroke" d="M 196 144 L 220 172 L 246 174" />
              <path class="stroke" d="M 118 150 L 96 174 L 118 176" />`
      },
      {
        label: "Whip tail & whiskers",
        text: "Add a curled question-mark tail, whiskers, focused eyes, and a coiled shadow underneath.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 102 118 C 72 90, 56 112, 46 88" />
              <circle class="ink-fill" cx="216" cy="126" r="2.8" />
              <path class="thin" d="M 224 134 L 240 130 M 224 138 L 240 142" />
              <line class="thin" x1="42" y1="180" x2="262" y2="180" />
              <path class="thin" d="M 78 148 Q 66 140 62 128" />`
      }
    ]
  },
  {
    day: 9,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Arc Trajectory",
    title: "Jumping Fish Arc",
    goal: "Celebrate a clean curved leap with water ripples, flying droplets, and trailing tail fins.",
    tip: "Bend the fish's body right along the same curve as its jump trajectory.",
    steps: [
      {
        label: "Leap parabola",
        text: "Sweep a crisp water horizon and an arched jump curve soaring above it.",
        svg: `<path class="thin" d="M 28 158 Q 92 152 150 158 T 272 158" />
              <path class="guide" d="M 72 162 Q 150 28 228 162" />`
      },
      {
        label: "Curved fish body",
        text: "Wrap a smooth arched almond body right around the top peak of the jump curve.",
        svg: `<path class="soft-fill" d="M 110 100 C 132 58, 178 58, 198 100 C 176 88, 134 88, 110 100 Z" />
              <path class="stroke" d="M 110 100 C 132 58, 178 58, 198 100 C 176 88, 134 88, 110 100 Z" />`
      },
      {
        label: "Fins, tail & eye",
        text: "Flare the forked tail into the launch direction and add a sweeping dorsal fin and bright eye.",
        svg: `<path class="stroke" d="M 112 99 L 88 94 L 96 112 L 82 122 L 112 106" />
              <path class="stroke" d="M 142 68 Q 148 48 162 66" />
              <path class="stroke" d="M 164 88 Q 158 102 148 98" />
              <circle class="ink-fill" cx="182" cy="84" r="3" />`
      },
      {
        label: "Splash & ripples",
        text: "Crown the launch point with bursting droplets and wide expanding oval rings.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 56 158 Q 64 138 58 126" />
              <path class="stroke" d="M 76 158 Q 88 142 96 134" />
              <circle class="ink-fill" cx="54" cy="118" r="2.6" />
              <circle class="ink-fill" cx="102" cy="128" r="2.4" />
              <ellipse class="thin" cx="72" cy="168" rx="24" ry="5" />
              <ellipse class="thin" cx="72" cy="176" rx="40" ry="6.5" />`
      }
    ]
  },
  {
    day: 10,
    phase: 1,
    phaseLabel: "Phase 1: Shapes & Liveliness",
    principle: "Secondary Drift",
    title: "Blowing Dandelion Seeds",
    goal: "Tell a quiet story of wind by showing intact puff fading into scattering airborne seeds.",
    tip: "Vary the size and spacing of drifting seeds—clump close near the stem, scatter wide downwind.",
    steps: [
      {
        label: "Bent stem & gust",
        text: "Curve a slender stem gently right and add a sweeping wind ribbon across the top.",
        svg: `<path class="stroke" d="M 88 194 Q 78 138 112 88" />
              <path class="guide" d="M 122 86 Q 190 58 264 68" />`
      },
      {
        label: "Core & remaining puff",
        text: "Draw the small oval seed head and radiate tiny starburst stems mostly on the sheltered left side.",
        svg: `<circle class="ink-fill" cx="112" cy="86" r="7" />
              <path class="stroke" d="M 106 86 L 82 86 M 107 80 L 86 64 M 112 78 L 106 54 M 107 92 L 88 106 M 118 80 L 128 58" />
              <circle class="soft-fill" cx="100" cy="80" r="28" />`
      },
      {
        label: "Delicate umbrellas",
        text: "Tip each radial stem with a soft tiny V-parachute tuft.",
        svg: `<path class="thin" d="M 76 80 L 82 86 L 76 92" />
              <path class="thin" d="M 78 64 L 86 64 L 86 56" />
              <path class="thin" d="M 98 50 L 106 54 L 112 46" />
              <path class="thin" d="M 82 108 L 88 106 L 90 114" />
              <path class="thin" d="M 124 52 L 128 58 L 136 54" />`
      },
      {
        label: "Airborne seed trail",
        text: "Release four tilted seeds along the gust, getting smaller as they ride deeper into the distance.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 148 78 L 164 66" />
              <path class="thin" d="M 158 62 L 164 66 L 164 74" />
              <path class="stroke" d="M 186 84 L 200 72" />
              <path class="thin" d="M 194 68 L 200 72 L 202 80" />
              <path class="stroke" d="M 218 62 L 232 52" />
              <path class="thin" d="M 226 48 L 232 52 L 234 58" />
              <path class="stroke" d="M 248 78 L 258 70" />
              <path class="thin" d="M 254 66 L 258 70 L 260 76" />
              <path class="thin" d="M 60 194 Q 90 184 118 194" />`
      }
    ]
  },

  // ───────────────────────── PHASE 2: MOVEMENT & WEIGHT ─────────────────────────
  {
    day: 11,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Contact vs Passing",
    title: "Two-Pose Walk Cycle",
    goal: "Contrast a high passing pose against a wide stretched contact pose to feel rhythm and bounce.",
    tip: "Walks bob up and down! The head rises highest on the passing frame and dips lowest on contact.",
    steps: [
      {
        label: "Wave head height",
        text: "Draw a ground line and a rhythmic height wave showing the head bobbing between two poses.",
        svg: `<line class="thin" x1="28" y1="188" x2="272" y2="188" />
              <path class="guide" d="M 74 68 Q 148 42 214 68" />`
      },
      {
        label: "Contact stride (left)",
        text: "Draw the wider, slightly lower contact pose with straight forward heel hitting the ground.",
        svg: `<circle class="stroke" cx="88" cy="68" r="12" />
              <path class="stroke" d="M 88 80 L 82 126" />
              <path class="stroke" d="M 82 126 L 114 156 L 126 186" />
              <path class="stroke" d="M 82 126 L 56 156 L 44 184" />`
      },
      {
        label: "Passing pose (right)",
        text: "Raise the passing figure slightly higher on a straight standing leg with the other knee lifting past.",
        svg: `<circle class="stroke" cx="204" cy="54" r="12" />
              <path class="stroke" d="M 204 66 L 204 114" />
              <path class="stroke" d="M 204 114 L 204 152 L 204 188" />
              <path class="stroke" d="M 204 114 L 228 140 L 216 164" />`
      },
      {
        label: "Swinging arms & flow",
        text: "Add opposing arms on the contact pose and tucked arms on the passing pose to complete the cycle.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 86 90 L 58 112 L 50 132" />
              <path class="stroke" d="M 86 90 L 112 112 L 124 128" />
              <path class="stroke" d="M 204 78 L 214 106 L 222 122" />
              <path class="guide" d="M 134 122 L 166 122 M 158 114 L 166 122 L 158 130" />`
      }
    ]
  },
  {
    day: 12,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Forward Momentum",
    title: "Leaning Sprint",
    goal: "Push speed to the edge by tilting the whole body near 45° with driving knees and elbows.",
    tip: "Falling forward feels fast—the sprinter stays upright only because the front leg catches them.",
    steps: [
      {
        label: "Aggressive diagonal",
        text: "Slash a bold forward diagonal line straight from the back heel through the head.",
        svg: `<path class="guide" d="M 62 184 Q 134 128 202 52" />`
      },
      {
        label: "Torso & driving head",
        text: "Place a forward-lunging head and compact angled bean torso hugging the diagonal.",
        svg: `<circle class="stroke" cx="196" cy="56" r="15" />
              <path class="stroke" d="M 184 70 L 138 118" />`
      },
      {
        label: "Explosive scissor legs",
        text: "Drive the front knee high near the chest while kicking the rear leg almost flat behind.",
        svg: `<path class="stroke" d="M 138 118 L 194 128 L 182 174 L 194 178" />
              <path class="stroke" d="M 138 118 L 94 148 L 58 178" />`
      },
      {
        label: "Pumping arms & speed",
        text: "Bend both elbows tightly like pistons and trail clean horizontal speed lines behind.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 172 82 L 194 102 L 222 92" />
              <path class="stroke" d="M 172 82 L 128 96 L 106 78" />
              <path class="thin" d="M 32 94 L 96 94 M 24 126 L 82 126 M 44 156 L 78 156" />
              <line class="thin" x1="36" y1="190" x2="262" y2="190" />`
      }
    ]
  },
  {
    day: 13,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Airborne Stretch",
    title: "Leaping Over a Puddle",
    goal: "Stretch arms and legs wide mid-air above a reflective oval puddle for joyful hangtime.",
    tip: "Put clear air space between feet and shadow so the viewer instantaneously feels height.",
    steps: [
      {
        label: "Puddle & leap arc",
        text: "Sketch a broad flat puddle and a high confident leap arc clearing right across it.",
        svg: `<ellipse class="soft-fill" cx="152" cy="184" rx="76" ry="12" />
              <ellipse class="stroke" cx="152" cy="184" rx="76" ry="12" />
              <path class="guide" d="M 68 172 Q 148 34 236 172" />`
      },
      {
        label: "Airborne head & spine",
        text: "Center a buoyant C-curved spine right at the crest of the arc.",
        svg: `<circle class="stroke" cx="156" cy="54" r="14" />
              <path class="stroke" d="M 152 68 Q 142 96 138 114" />`
      },
      {
        label: "Split stride legs",
        text: "Extend the lead leg forward ready to land and sweep the trailing leg long behind.",
        svg: `<path class="stroke" d="M 138 114 L 184 124 L 204 152 L 218 148" />
              <path class="stroke" d="M 138 114 L 106 132 L 78 148 L 72 138" />`
      },
      {
        label: "Arms & shadow gap",
        text: "Throw arms out for joyful balance and drop a tiny detached shadow inside the puddle.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 150 78 L 194 64 L 214 48" />
              <path class="stroke" d="M 150 78 L 114 82 L 96 66" />
              <ellipse class="soft-fill" cx="146" cy="184" rx="28" ry="5" />
              <path class="thin" d="M 122 184 Q 152 189 180 184" />`
      }
    ]
  },
  {
    day: 14,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Weight & Counterbalance",
    title: "Lifting a Heavy Crate",
    goal: "Make a simple square feel heavy by planting wide knees and counter-leaning away from the load.",
    tip: "Heavy objects push back! Lean the hips away from the weight and drop the center of gravity low.",
    steps: [
      {
        label: "Weight arrows",
        text: "Draw the ground line, a bold square crate, and heavy downward gravity arrows.",
        svg: `<line class="thin" x1="28" y1="188" x2="272" y2="188" />
              <rect class="soft-fill" x="152" y="106" width="66" height="58" rx="3" />
              <rect class="stroke" x="152" y="106" width="66" height="58" rx="3" />
              <path class="guide" d="M 185 116 L 185 152 M 176 144 L 185 152 L 194 144" />`
      },
      {
        label: "Counter-leaning spine",
        text: "Curve the lifter's back strongly left so the hips pull backward against the crate's weight.",
        svg: `<circle class="stroke" cx="122" cy="64" r="14" />
              <path class="stroke" d="M 118 78 Q 92 104 98 134" />`
      },
      {
        label: "Braced wide stance",
        text: "Bend both knees deeply and plant wide flat feet firmly on the floor for leverage.",
        svg: `<path class="stroke" d="M 98 134 L 128 156 L 128 188 L 142 188" />
              <path class="stroke" d="M 98 134 L 78 158 L 70 188 L 86 188" />`
      },
      {
        label: "Straining grip & slat",
        text: "Lock tight arms under the crate edges, add wooden slats, and tiny effort ticks by the head.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 110 92 L 138 118 L 154 128" />
              <path class="stroke" d="M 114 96 L 146 138 L 156 154" />
              <line class="thin" x1="152" y1="135" x2="218" y2="135" />
              <path class="thin" d="M 140 50 L 148 44 M 144 60 L 154 58" />`
      }
    ]
  },
  {
    day: 15,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Pendulum Arc",
    title: "Swinging on a Rope",
    goal: "Show taut tension above and relaxed trailing legs below as a figure soars past the bottom of an arc.",
    tip: "Gravity pulls the rope ruler-straight while loose legs lag behind along the curve.",
    steps: [
      {
        label: "Pivot & pendulum arc",
        text: "Place a branch pivot high left and draw the wide sweeping pendulum arc beneath it.",
        svg: `<path class="stroke" d="M 40 36 Q 112 22 186 28" />
              <path class="guide" d="M 54 128 Q 142 198 242 118" />`
      },
      {
        label: "Taut rope & hands",
        text: "Pull a crisp straight rope angling up right from the branch directly to the swinger's grip.",
        svg: `<line class="stroke" x1="120" y1="26" x2="188" y2="112" />
              <circle class="ink-fill" cx="188" cy="112" r="4.5" />`
      },
      {
        label: "Flying body & trailing legs",
        text: "Tuck the head near the hands and drag the torso and curved legs backward along the arc.",
        svg: `<circle class="stroke" cx="186" cy="96" r="13" />
              <path class="stroke" d="M 182 110 Q 170 132 152 146" />
              <path class="stroke" d="M 152 146 L 122 154 L 106 138" />
              <path class="stroke" d="M 152 146 L 130 164 L 116 154" />`
      },
      {
        label: "Motion whoosh lines",
        text: "Echo the lower pendulum swing with two brisk curved air lines behind the heels.",
        fadeGuides: true,
        svg: `<path class="thin" d="M 74 136 Q 108 160 138 162" />
              <path class="thin" d="M 88 156 Q 118 176 152 178" />
              <path class="stroke" d="M 180 112 L 188 112" />`
      }
    ]
  },
  {
    day: 16,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Follow-Through",
    title: "Billowing Scarf & Cape",
    goal: "Multiply a walking figure's drama with a soft cloth ribbon trailing far behind in S-waves.",
    tip: "Fabric arrives late—wave it cleanly opposite to the character's forward movement.",
    steps: [
      {
        label: "Motion & scarf ribbon",
        text: "Draw a forward leaning figure spine plus a long horizontal S-wave extending back.",
        svg: `<path class="guide" d="M 206 42 Q 194 114 166 190" />
              <path class="guide" d="M 192 78 C 148 92, 118 52, 46 82" />`
      },
      {
        label: "Striding hero silhouette",
        text: "Sketch a quick forward stride with head leaning into the wind and cloak collar tucked.",
        svg: `<circle class="stroke" cx="204" cy="54" r="14" />
              <path class="stroke" d="M 196 68 L 182 122" />
              <path class="stroke" d="M 182 122 L 214 156 L 222 190" />
              <path class="stroke" d="M 182 122 L 154 154 L 142 186" />`
      },
      {
        label: "Layered scarf waves",
        text: "Double the S-wave into a billowing cloth band tapering into twin fluttering tails.",
        svg: `<path class="soft-fill" d="M 194 70 C 154 84, 122 44, 48 76 C 72 86, 56 100, 42 106 C 110 74, 148 110, 196 84 Z" />
              <path class="stroke" d="M 194 70 C 154 84, 122 44, 48 76 C 72 86, 56 100, 42 106 C 110 74, 148 110, 196 84 Z" />`
      },
      {
        label: "Fold lines & breeze",
        text: "Trace internal crease strokes along the cloth folds and anchor the feet on the ground.",
        fadeGuides: true,
        svg: `<path class="thin" d="M 148 76 Q 134 86 118 82" />
              <path class="thin" d="M 96 68 Q 82 78 66 80" />
              <path class="stroke" d="M 190 84 L 214 108" />
              <line class="thin" x1="88" y1="192" x2="256" y2="192" />`
      }
    ]
  },
  {
    day: 17,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Banking Balance",
    title: "Soaring Seabird Glide",
    goal: "Draw effortless flight by tilting twin sweeping gull-wings across a curved ocean horizon.",
    tip: "Tilt the whole wing span diagonally so the bird banks gracefully through the air instead of hovering flat.",
    steps: [
      {
        label: "Bank axis & horizon",
        text: "Lay a low sweeping sea curve and a steeply banked diagonal guide line high across the sky.",
        svg: `<path class="thin" d="M 24 176 Q 150 164 276 176" />
              <path class="guide" d="M 48 134 Q 154 96 248 44" />`
      },
      {
        label: "Streamlined body",
        text: "Sketch a sleek torpedo body angled forward with a tiny pointed beak and fanned tail.",
        svg: `<path class="soft-fill" d="M 102 108 Q 148 78 190 92 Q 152 122 102 108 Z" />
              <path class="stroke" d="M 102 108 Q 148 78 190 92 Q 152 122 102 108 Z" />
              <path class="stroke" d="M 188 92 L 204 90 L 188 98" />
              <path class="stroke" d="M 104 108 L 80 118 L 88 102 Z" />`
      },
      {
        label: "Swept gull wings",
        text: "Arc one bold curved wing soaring up toward the sky and the nearer wing dipping below.",
        svg: `<path class="stroke" d="M 148 88 C 176 54, 212 40, 246 42 C 216 64, 192 78, 168 88" />
              <path class="stroke" d="M 144 108 C 118 136, 86 146, 52 134 C 82 114, 108 108, 134 106" />`
      },
      {
        label: "Wingtips & air drafts",
        text: "Feather the outer wing tips and sweep two delicate breeze arcs below the belly.",
        fadeGuides: true,
        svg: `<path class="thin" d="M 232 46 L 244 48 M 224 54 L 236 56" />
              <path class="thin" d="M 62 128 L 72 134" />
              <path class="thin" d="M 118 148 Q 168 140 218 122" />
              <path class="thin" d="M 188 144 Q 214 140 236 132" />`
      }
    ]
  },
  {
    day: 18,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Stretch Extension",
    title: "Galloping Dog Leap",
    goal: "Capture exuberant speed by flattening the torso, flying the ears back, and lifting all four paws.",
    tip: "When all four legs stretch outward from a horizontal spine, even a tiny doodle feels unstoppable.",
    steps: [
      {
        label: "Horizontal arc",
        text: "Sweep a stretched horizontal arch across the middle—leaving clear air above the ground.",
        svg: `<line class="thin" x1="28" y1="184" x2="272" y2="184" />
              <path class="guide" d="M 52 124 Q 148 80 238 96" />`
      },
      {
        label: "Happy head & ears",
        text: "Sketch a joyful oval snout reaching forward with long floppy ears streaming horizontally behind.",
        svg: `<path class="stroke" d="M 218 82 C 234 78, 250 86, 254 96 C 244 106, 224 104, 214 98 Z" />
              <path class="stroke" d="M 218 84 C 198 76, 178 84, 168 96 C 184 96, 202 92, 212 92" />
              <circle class="ink-fill" cx="236" cy="88" r="2.6" />
              <circle class="ink-fill" cx="252" cy="94" r="3" />`
      },
      {
        label: "Elongated torso & legs",
        text: "Stretch a sleek bean body along the arc and launch front and back legs sharply outward.",
        svg: `<path class="stroke" d="M 214 100 C 178 94, 134 94, 100 108 C 110 128, 166 132, 208 118" />
              <path class="stroke" d="M 200 116 L 234 142 L 248 136" />
              <path class="stroke" d="M 192 120 L 218 156 L 232 152" />
              <path class="stroke" d="M 110 118 L 76 144 L 60 138" />
              <path class="stroke" d="M 104 114 L 78 158 L 62 154" />`
      },
      {
        label: "Streaming tail & shadow",
        text: "Shoot the tail straight back like a flag and drop a soft wide shadow underneath the leap.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 102 108 Q 74 96 48 106" />
              <ellipse class="soft-fill" cx="152" cy="184" rx="68" ry="6" />
              <path class="thin" d="M 42 126 L 64 126 M 34 152 L 54 152" />`
      }
    ]
  },
  {
    day: 19,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Resistance & Lean",
    title: "Sailing Boat Heel",
    goal: "Show strong coastal breeze by heeling the boat sideways and filling the sails into taut arcs.",
    tip: "Tilt the hull, tilt the mast, and billow the sails the same way—everything responds to the wind!",
    steps: [
      {
        label: "Tilted mast & waves",
        text: "Roll a wavy sea curve and pitch a bold mast leaning 15° rightward with the wind.",
        svg: `<path class="thin" d="M 24 166 Q 74 154 122 166 T 218 166 T 278 162" />
              <path class="guide" d="M 134 152 L 176 34" />`
      },
      {
        label: "Heeling hull",
        text: "Draw the low boat hull tilted smoothly into the wave crest on the right side.",
        svg: `<path class="soft-fill" d="M 88 148 L 210 132 L 194 162 Q 140 168 96 164 Z" />
              <path class="stroke" d="M 88 148 L 210 132 L 194 162 Q 140 168 96 164 Z" />
              <line class="stroke" x1="142" y1="140" x2="176" y2="34" />`
      },
      {
        label: "Billowing wind sails",
        text: "Inflate the mainsail and smaller jib forward with big confident curves trapping the breeze.",
        svg: `<path class="stroke" d="M 176 36 C 218 68, 224 102, 206 122 L 148 130" />
              <path class="stroke" d="M 174 44 C 154 78, 134 108, 114 134 L 146 130" />`
      },
      {
        label: "Pennant & wake spray",
        text: "Fly a tiny masthead pennant right, curl foam spray off the bow, and stretch trailing wakes.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 176 34 Q 194 26 208 32 Q 194 40 176 34" />
              <path class="stroke" d="M 210 144 Q 226 134 236 144" />
              <path class="thin" d="M 38 176 Q 74 172 104 178" />
              <path class="thin" d="M 136 180 Q 178 176 226 182" />`
      }
    ]
  },
  {
    day: 20,
    phase: 2,
    phaseLabel: "Phase 2: Movement & Weight",
    principle: "Opposing Force",
    title: "Pushing Against the Wind",
    goal: "Show invisible gale force by leaning a traveler sharply into diagonal rain streaks.",
    tip: "Clothes, hair, rain, and scarf all follow the exact same wind diagonal—instant atmosphere!",
    steps: [
      {
        label: "Wind wall & lean",
        text: "Lay sharp diagonal storm streaks blowing left, then tilt the traveler's action line right into them.",
        svg: `<line class="thin" x1="28" y1="190" x2="272" y2="190" />
              <path class="guide" d="M 128 188 Q 146 112 192 58" />`
      },
      {
        label: "Braced head & coat",
        text: "Drop the head down against the wind and wrap a sturdy coat sweeping backward left.",
        svg: `<circle class="stroke" cx="188" cy="64" r="14" />
              <path class="stroke" d="M 178 76 L 194 98 L 122 146 L 94 134 Z" />
              <path class="soft-fill" d="M 178 76 L 194 98 L 122 146 L 94 134 Z" />`
      },
      {
        label: "Fighting stance legs",
        text: "Plant one foot firmly forward pushing against the gale and brace the back leg far behind.",
        svg: `<path class="stroke" d="M 152 134 L 188 158 L 194 190" />
              <path class="stroke" d="M 132 138 L 96 164 L 84 190" />
              <path class="stroke" d="M 184 82 L 210 72 L 198 62" />`
      },
      {
        label: "Whipped scarf & storm",
        text: "Blow the scarf horizontally left and slash crisp slanting rain streaks across the frame.",
        fadeGuides: true,
        svg: `<path class="stroke" d="M 176 74 Q 134 62 72 80" />
              <path class="stroke" d="M 174 82 Q 128 74 62 94" />
              <path class="thin" d="M 244 26 L 204 68 M 266 56 L 222 100 M 112 24 L 68 68 M 248 118 L 214 152 M 72 108 L 36 144" />`
      }
    ]
  },

  // ───────────────────────── PHASE 3: LIVING SCENES ─────────────────────────
  {
    day: 21,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Unified Environment",
    title: "Cottage in a Breeze",
    goal: "Combine a grounded cozy house with a bending tree and drifting chimney smoke in one shared wind.",
    tip: "When smoke and branches lean the same way, separate drawings lock together into one believable world.",
    steps: [
      {
        label: "Hill & wind cue",
        text: "Sweep a calm rolling hill line and one subtle wind arrow arcing right across the sky.",
        svg: `<path class="stroke" d="M 24 176 Q 112 150 186 168 T 278 164" />
              <path class="guide" d="M 48 44 Q 148 24 252 44" />`
      },
      {
        label: "Cozy hillside cottage",
        text: "Nestle a warm little cottage on the left crest with an angled roof, glowing window, and chimney.",
        svg: `<rect class="stroke" x="62" y="114" width="76" height="54" />
              <path class="stroke" d="M 52 116 L 100 76 L 148 116 Z" />
              <rect class="stroke" x="80" y="138" width="18" height="30" />
              <rect class="soft-fill" x="108" y="128" width="18" height="18" />
              <rect class="stroke" x="108" y="128" width="18" height="18" />
              <polyline class="stroke" points="118,90 118,70 132,70 132,102" />`
      },
      {
        label: "Companion swaying tree",
        text: "Balance the right side with a breezy tree leaning along the exact same rightward gust.",
        svg: `<path class="stroke" d="M 206 166 Q 214 128 224 102" />
              <path class="stroke" d="M 220 166 Q 222 132 232 104" />
              <path class="soft-fill" d="M 190 98 C 184 70, 218 50, 242 66 C 266 58, 278 90, 254 110 C 234 118, 200 116, 190 98 Z" />
              <path class="stroke" d="M 190 98 C 184 70, 218 50, 242 66 C 266 58, 278 90, 254 110 C 234 118, 200 116, 190 98 Z" />`
      },
      {
        label: "Smoke & curving path",
        text: "Trail chimney smoke rightward toward the tree canopy and wind a gentle path down the slope.",
        fadeGuides: true,
        svg: `<path class="guide" d="M 126 64 Q 146 46 166 52 Q 186 58 206 42" />
              <path class="stroke" d="M 82 168 Q 76 184 56 198" />
              <path class="stroke" d="M 98 168 Q 98 184 86 198" />
              <path class="thin" d="M 258 84 L 266 80 M 262 98 L 272 96" />`
      }
    ]
  },
  {
    day: 22,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Mood & Atmosphere",
    title: "Rainy Street Walk",
    goal: "Build a cozy cinematic mood with a tilted umbrella dome, slanting rain, and splash puddles.",
    tip: "One dark silhouette under a warm curved umbrella reads clearly from across a room.",
    steps: [
      {
        label: "Wet ground & action line",
        text: "Set a glossy street horizon and a slight forward walking curve beneath the future umbrella.",
        svg: `<line class="thin" x1="24" y1="186" x2="276" y2="186" />
              <path class="guide" d="M 156 84 Q 148 134 132 184" />`
      },
      {
        label: "Tilted umbrella dome",
        text: "Arch a wide welcoming canopy tilted slightly right into the approaching drizzle.",
        svg: `<path class="soft-fill" d="M 88 94 C 102 44, 192 40, 212 90 Q 190 80 172 92 Q 150 80 130 94 Q 110 82 88 94 Z" />
              <path class="stroke" d="M 88 94 C 102 44, 192 40, 212 90 Q 190 80 172 92 Q 150 80 130 94 Q 110 82 88 94 Z" />
              <line class="stroke" x1="149" y1="50" x2="152" y2="108" />`
      },
      {
        label: "Walking raincoat figure",
        text: "Nestle a cozy triangular raincoat silhouette and brisk boots striding across the wet sidewalk.",
        svg: `<path class="stroke" d="M 136 96 L 118 152 L 170 152 L 154 96" />
              <path class="stroke" d="M 134 152 L 122 184 L 110 184" />
              <path class="stroke" d="M 152 152 L 164 184 L 176 184" />`
      },
      {
        label: "Slanting rain & puddles",
        text: "Frame the scene with crisp diagonal rain streaks and bouncy ripple rings on the road.",
        fadeGuides: true,
        svg: `<path class="thin" d="M 48 24 L 30 66 M 86 20 L 68 58 M 228 24 L 210 66 M 262 56 L 244 98 M 62 108 L 44 150 M 234 114 L 218 156" />
              <ellipse class="thin" cx="76" cy="190" rx="28" ry="5" />
              <ellipse class="thin" cx="216" cy="190" rx="34" ry="6" />
              <path class="thin" d="M 140 42 L 146 32" />`
      }
    ]
  },
  {
    day: 23,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Focal Glow",
    title: "Lantern Path at Dusk",
    goal: "Pull the viewer deep into the drawing with a winding cobblestone path and softly swaying lantern.",
    tip: "Concentric soft rings around a swinging light source draw attention faster than any heavy outline.",
    steps: [
      {
        label: "Winding path & post",
        text: "Sweep two narrowing S-curves disappearing into the distance and stand a rustic wooden post on the right.",
        svg: `<path class="stroke" d="M 62 200 Q 112 156 118 124 Q 124 100 134 86" />
              <path class="stroke" d="M 184 200 Q 152 156 144 126 Q 140 104 144 86" />
              <path class="stroke" d="M 212 184 Q 208 118 216 54 L 166 64" />`
      },
      {
        label: "Swinging lantern",
        text: "Hang a small diamond-topped lantern slightly tilted on a tiny breeze from the crossbar.",
        svg: `<line class="thin" x1="174" y1="62" x2="168" y2="82" />
              <path class="stroke" d="M 158 84 L 178 82 L 182 108 L 154 110 Z" />
              <path class="stroke" d="M 156 84 L 168 74 L 180 82" />`
      },
      {
        label: "Radiant glow halos",
        text: "Circle the warm flame with nested soft light rings so dusk comes alive right on the paper.",
        svg: `<circle class="ink-fill" cx="168" cy="96" r="4" />
              <circle class="soft-fill" cx="168" cy="96" r="24" />
              <circle class="soft-fill" cx="168" cy="96" r="42" />
              <path class="guide" d="M 140 116 Q 168 124 196 112" />`
      },
      {
        label: "Stepping stones & moon",
        text: "Drop progressively smaller ovals along the path for depth and tuck a delicate crescent in the sky.",
        fadeGuides: true,
        svg: `<ellipse class="thin" cx="128" cy="184" rx="22" ry="6" />
              <ellipse class="thin" cx="132" cy="158" rx="14" ry="4" />
              <ellipse class="thin" cx="133" cy="134" rx="8" ry="2.6" />
              <path class="stroke" d="M 76 42 C 62 46, 58 64, 70 76 C 58 76, 46 66, 48 52 C 50 40, 64 36, 76 42 Z" />
              <path class="thin" d="M 24 112 Q 72 98 118 106" />`
      }
    ]
  },
  {
    day: 24,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Radial Motion",
    title: "Windmill Hilltop",
    goal: "Show spinning mechanical rotation using curved sweep trails connecting four angled wooden sails.",
    tip: "Don't draw sails strictly like a `+` sign—tilt them like an `×` for instant energy and balance.",
    steps: [
      {
        label: "Hill & tapered tower",
        text: "Lay a sweeping ridge curve and center a stout, gently tapering windmill tower right on top.",
        svg: `<path class="stroke" d="M 24 188 Q 150 132 276 188" />
              <path class="stroke" d="M 122 158 L 136 82 Q 150 66 164 82 L 178 158" />
              <rect class="stroke" x="142" y="138" width="16" height="22" />`
      },
      {
        label: "Hub & tilted sails",
        text: "Anchor a hub dot and shoot four crisp diagonal spokes radiating outward like a lively X.",
        svg: `<circle class="ink-fill" cx="150" cy="86" r="5" />
              <line class="stroke" x1="150" y1="86" x2="94" y2="34" />
              <line class="stroke" x1="150" y1="86" x2="206" y2="38" />
              <line class="stroke" x1="150" y1="86" x2="202" y2="142" />
              <line class="stroke" x1="150" y1="86" x2="96" y2="138" />`
      },
      {
        label: "Sailcloth lattices",
        text: "Attach angled canvas paddles along the trailing edge of each arm so the rotation direction is obvious.",
        svg: `<path class="soft-fill" d="M 136 72 L 94 34 L 106 24 L 146 62 Z" />
              <path class="stroke" d="M 136 72 L 94 34 L 106 24 L 146 62 Z" />
              <path class="soft-fill" d="M 164 72 L 206 38 L 218 50 L 174 82 Z" />
              <path class="stroke" d="M 164 72 L 206 38 L 218 50 L 174 82 Z" />
              <path class="soft-fill" d="M 164 100 L 202 142 L 188 152 L 154 110 Z" />
              <path class="stroke" d="M 164 100 L 202 142 L 188 152 L 154 110 Z" />
              <path class="soft-fill" d="M 136 100 L 96 138 L 86 126 L 126 90 Z" />
              <path class="stroke" d="M 136 100 L 96 138 L 86 126 L 126 90 Z" />`
      },
      {
        label: "Spin arcs & cloud",
        text: "Add dashed circular motion arcs hugging the outer tips and one drifting hilltop cloud.",
        svg: `<path class="guide" d="M 118 22 A 76 76 0 0 1 182 22" />
              <path class="guide" d="M 222 66 A 76 76 0 0 1 218 122" />
              <path class="thin" d="M 38 68 Q 52 54 68 62 Q 82 56 88 68 Z" />`
      }
    ]
  },
  {
    day: 25,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Upward Flicker",
    title: "Campfire Storytelling",
    goal: "Draw lively curling fire with dancing S-tongues, rising embers, and a listener leaning warmly in.",
    tip: "Layer flames big-to-small in overlapping teardrop S-curves so the fire feels bright and breathing.",
    steps: [
      {
        label: "Crossed logs & heat rise",
        text: "Cross two relaxed log shapes over a flat ground line and point a wiggly upward heat line.",
        svg: `<line class="thin" x1="28" y1="184" x2="272" y2="184" />
              <path class="stroke" d="M 96 184 L 156 168 L 160 176 L 100 192 Z" />
              <path class="stroke" d="M 164 184 L 102 168 L 98 176 L 160 192 Z" />
              <path class="guide" d="M 130 166 Q 118 120 134 74 Q 146 46 130 28" />`
      },
      {
        label: "Dancing outer flame",
        text: "Wrap two curling, asymmetric flame tongues leaning gently like fluttering ribbons.",
        svg: `<path class="soft-fill" d="M 102 168 C 94 136, 118 124, 128 96 C 144 120, 166 132, 158 168 Z" />
              <path class="stroke" d="M 102 168 C 94 136, 118 124, 128 96 C 144 120, 166 132, 158 168" />
              <path class="stroke" d="M 118 166 C 118 148, 128 142, 130 128 C 138 142, 146 148, 142 166" />`
      },
      {
        label: "Seated camper leaning in",
        text: "Seat a curved silhouette on a low stump leaning toward the warmth with outstretched hands.",
        svg: `<path class="stroke" d="M 222 184 L 222 156 L 248 156 L 248 184" />
              <circle class="stroke" cx="218" cy="108" r="14" />
              <path class="stroke" d="M 226 122 Q 240 138 232 156" />
              <path class="stroke" d="M 232 156 L 198 156 L 188 184" />
              <path class="stroke" d="M 218 128 L 190 136 L 178 130" />`
      },
      {
        label: "Drifting sparks & glow",
        text: "Scatter rising dots and curling heat wisps climbing into the night air above the flame.",
        fadeGuides: true,
        svg: `<circle class="ink-fill" cx="116" cy="82" r="2.5" />
              <circle class="ink-fill" cx="144" cy="64" r="2.2" />
              <circle class="ink-fill" cx="128" cy="46" r="1.8" />
              <circle class="soft-fill" cx="130" cy="144" r="46" />
              <path class="thin" d="M 102 104 Q 96 92 106 80" />`
      }
    ]
  },
  {
    day: 26,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Tension Line",
    title: "Kite on a Ridge",
    goal: "Connect earth and sky with one long sweeping tension line tying a running kid to a dancing kite.",
    tip: "Curve the string slightly downward—gravity gives it believable length and real sky height.",
    steps: [
      {
        label: "Ridge & sky string",
        text: "Sweep a brisk windy hilltop and arc a long taut kite string rising from left to top right.",
        svg: `<path class="stroke" d="M 24 192 Q 112 162 276 196" />
              <path class="guide" d="M 96 130 Q 152 104 206 54" />`
      },
      {
        label: "Diamond kite & frame",
        text: "Tilt a cheerful diamond kite proudly upward toward the breeze with crossed wooden spars.",
        svg: `<polygon class="soft-fill" points="212,24 238,54 206,82 184,52" />
              <polygon class="stroke" points="212,24 238,54 206,82 184,52" />
              <line class="thin" x1="212" y1="24" x2="206" y2="82" />
              <line class="thin" x1="184" y1="52" x2="238" y2="54" />`
      },
      {
        label: "Trailing bow tail",
        text: "Float a playful S-curving kite tail fluttering with little bowtie knots behind the diamond.",
        svg: `<path class="stroke" d="M 206 82 Q 232 94 222 114 Q 214 130 246 136" />
              <path class="thin" d="M 218 92 L 228 98 M 216 116 L 226 118" />
              <path class="stroke" d="M 96 130 Q 152 104 206 54" />`
      },
      {
        label: "Running flyer silhouette",
        text: "Anchor the left ridge with a joyful leaning runner glancing up over their shoulder toward the kite.",
        fadeGuides: true,
        svg: `<circle class="stroke" cx="84" cy="108" r="12" />
              <path class="stroke" d="M 80 120 Q 72 138 66 152" />
              <path class="stroke" d="M 66 152 L 94 166 L 106 184" />
              <path class="stroke" d="M 66 152 L 46 168 L 36 180" />
              <path class="stroke" d="M 78 128 L 96 130" />
              <path class="stroke" d="M 78 128 L 54 138" />`
      }
    ]
  },
  {
    day: 27,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Rhythmic Stroke",
    title: "Rowing Across a Lake",
    goal: "Show calm forward gliding through a widening V-wake and leaning oarsman pulling backward.",
    tip: "Long horizontal lines make water peaceful; tight angled oar dips supply the gentle pulse.",
    steps: [
      {
        label: "Lake horizon & wake",
        text: "Lay a serene horizon and fan two calm widening wake lines sweeping left behind the stern.",
        svg: `<line class="thin" x1="24" y1="86" x2="276" y2="86" />
              <path class="guide" d="M 108 164 Q 72 178 34 186" />
              <path class="guide" d="M 122 176 Q 92 192 52 202" />`
      },
      {
        label: "Slender wooden rowboat",
        text: "Shape a sleek double-ended boat slicing steadily across the calm right side of the lake.",
        svg: `<path class="soft-fill" d="M 86 146 L 236 138 L 214 168 Q 148 176 96 164 Z" />
              <path class="stroke" d="M 86 146 L 236 138 L 214 168 Q 148 176 96 164 Z" />`
      },
      {
        label: "Leaning rower silhouette",
        text: "Sit the rower leaning slightly backward right in mid-pull with outstretched straight arms.",
        svg: `<circle class="stroke" cx="136" cy="96" r="13" />
              <path class="stroke" d="M 138 110 Q 152 126 160 142" />
              <path class="stroke" d="M 146 118 L 176 122" />`
      },
      {
        label: "Sweeping oar & ripples",
        text: "Dip the angled oar blade into the water with tiny circular rings and widening wake reflections.",
        fadeGuides: true,
        svg: `<line class="stroke" x1="178" y1="122" x2="128" y2="178" />
              <ellipse class="stroke" cx="122" cy="182" rx="10" ry="4" transform="rotate(-35 122 182)" />
              <ellipse class="thin" cx="122" cy="186" rx="22" ry="5" />
              <path class="thin" d="M 38 176 Q 68 170 96 166" />
              <path class="thin" d="M 62 194 Q 88 188 106 184" />`
      }
    ]
  },
  {
    day: 28,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Swirling Motion",
    title: "Falling Autumn Park",
    goal: "Draw a swirling gust vortex curling around a peaceful park bench and an outstretched catching hand.",
    tip: "A single spiral ribbon visually catches dozens of leaves—you only need to draw 5 or 6 actual shapes!",
    steps: [
      {
        label: "Swirling leaf vortex",
        text: "Sweep a playful looping spiral ribbon twisting upward across the right side of the park.",
        svg: `<line class="thin" x1="24" y1="186" x2="276" y2="186" />
              <path class="guide" d="M 38 88 C 102 60, 140 128, 178 96 C 216 64, 240 126, 200 156 C 174 176, 152 146, 166 126" />`
      },
      {
        label: "Slatted park bench",
        text: "Anchor the left foreground with a welcoming wooden park bench resting cleanly on the grass.",
        svg: `<rect class="stroke" x="48" y="128" width="84" height="22" rx="2" />
              <line class="thin" x1="48" y1="139" x2="132" y2="139" />
              <path class="stroke" d="M 46 154 L 136 154" />
              <path class="stroke" d="M 56 154 L 56 186 M 126 154 L 126 186" />`
      },
      {
        label: "Reaching figure",
        text: "Place a joyful passerby reaching gracefully skyward trying to catch one dancing leaf.",
        svg: `<circle class="stroke" cx="228" cy="112" r="13" />
              <path class="stroke" d="M 224 126 Q 214 146 218 156" />
              <path class="stroke" d="M 218 156 L 234 186 M 218 156 L 200 186" />
              <path class="stroke" d="M 220 132 L 194 112 L 182 96" />`
      },
      {
        label: "Drifting autumn leaves",
        text: "Pin five tilted leaf silhouettes neatly along the spiral loop—plus two settled near the bench legs.",
        fadeGuides: true,
        svg: `<path class="soft-fill" d="M 172 90 Q 180 82 186 92 Q 178 96 172 90 Z" />
              <path class="stroke" d="M 172 90 Q 180 82 186 92 Q 178 96 172 90 Z" />
              <path class="stroke" d="M 102 82 Q 112 76 114 86 Q 106 90 102 82 Z" />
              <path class="stroke" d="M 142 110 Q 150 104 154 114 Q 146 116 142 110 Z" />
              <path class="stroke" d="M 206 146 Q 214 138 220 148 Q 210 152 206 146 Z" />
              <path class="stroke" d="M 68 184 Q 76 178 82 186" />
              <path class="stroke" d="M 142 184 Q 150 178 156 186" />`
      }
    ]
  },
  {
    day: 29,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Silhouette Clarity",
    title: "Rooftop Cat & Moon",
    goal: "Craft quiet nighttime poise by contrasting a sleek curved cat silhouette against a glowing full moon.",
    tip: "Test any pose as a flat dark silhouette—if the mood reads immediately, your proportions already sing!",
    steps: [
      {
        label: "Full moon & roof pitch",
        text: "Frame a generous serene circle moon behind a bold sloped rooftop cutting cleanly across the bottom.",
        svg: `<circle class="soft-fill" cx="152" cy="86" r="56" />
              <circle class="stroke" cx="152" cy="86" r="56" />
              <path class="stroke" d="M 24 186 L 146 132 L 276 178" />`
      },
      {
        label: "Poised cat silhouette",
        text: "Sit a slender cat right along the roof ridge facing toward the open night sky.",
        svg: `<path class="ink-fill" d="M 142 134 C 134 116, 136 96, 150 96 C 160 96, 166 112, 164 132 Z" />
              <circle class="ink-fill" cx="150" cy="86" r="12" />
              <polygon class="ink-fill" points="140,80 142,66 150,76" />
              <polygon class="ink-fill" points="152,76 159,66 160,82" />`
      },
      {
        label: "Curving expressive tail",
        text: "Sweep an effortless S-curve tail draping softly downward along the right shingle slope.",
        svg: `<path class="stroke" d="M 160 128 C 188 124, 186 154, 212 152" />`
      },
      {
        label: "Drifting cloud & stars",
        text: "Slice one delicate horizontal cloud ribbon across the lower moon and dot tiny quiet stars.",
        svg: `<path class="guide" d="M 64 102 Q 112 94 140 104 Q 168 96 206 106" />
              <circle class="ink-fill" cx="56" cy="48" r="2.2" />
              <circle class="ink-fill" cx="242" cy="54" r="2.5" />
              <circle class="ink-fill" cx="226" cy="94" r="1.8" />
              <path class="thin" d="M 52 186 L 146 144 L 246 182" />`
      }
    ]
  },
  {
    day: 30,
    phase: 3,
    phaseLabel: "Phase 3: Living Scenes",
    principle: "Complete Storytelling",
    title: "Morning Journey Finale",
    goal: "Unite every lesson—tilted traveler, swaying tree, glowing cottage, curving path, and rising dawn.",
    tip: "Don't rush details: place big calm shapes first, then tie everything together with shared wind and light!",
    steps: [
      {
        label: "Hills & dawn rays",
        text: "Layer two serene rolling hills with a rising sun cresting the gap and gentle morning rays.",
        svg: `<path class="stroke" d="M 24 146 Q 94 114 166 138 T 278 126" />
              <path class="soft-fill" d="M 128 126 A 26 26 0 0 1 180 126 Z" />
              <path class="stroke" d="M 128 126 A 26 26 0 0 1 180 126" />
              <path class="guide" d="M 154 90 L 154 74 M 130 98 L 120 86 M 178 98 L 188 86" />`
      },
      {
        label: "Distant home & smoke",
        text: "Place a tiny warm cottage tucked peacefully on the ridge with drifting S-curve smoke rising right.",
        svg: `<rect class="stroke" x="206" y="114" width="32" height="22" />
              <path class="stroke" d="M 200 116 L 222 98 L 244 116 Z" />
              <path class="thin" d="M 218 136 L 218 126 C 218 123, 226 123, 226 126 L 226 136" />
              <path class="guide" d="M 234 98 Q 246 84 238 72 Q 250 62 264 60" />`
      },
      {
        label: "Winding path & tree",
        text: "Sweep an inviting road right up to the cottage and frame the left crest with a gently swaying tree.",
        svg: `<path class="stroke" d="M 88 202 Q 112 168 172 156 Q 202 150 218 136" />
              <path class="stroke" d="M 128 202 Q 144 172 184 162 Q 210 156 226 136" />
              <path class="stroke" d="M 48 140 Q 52 110 60 88" />
              <path class="soft-fill" d="M 30 88 C 28 60, 62 46, 80 62 C 98 60, 102 88, 78 98 C 60 104, 38 102, 30 88 Z" />
              <path class="stroke" d="M 30 88 C 28 60, 62 46, 80 62 C 98 60, 102 88, 78 98 C 60 104, 38 102, 30 88 Z" />`
      },
      {
        label: "Traveler on the road",
        text: "Finish your 30-day journey with a joyful forward-tilted traveler carrying a tiny scarf toward the sunrise!",
        fadeGuides: true,
        svg: `<circle class="stroke" cx="128" cy="126" r="10" />
              <path class="stroke" d="M 126 136 Q 120 152 114 166" />
              <path class="stroke" d="M 114 166 L 136 184 L 142 198" />
              <path class="stroke" d="M 114 166 L 98 182 L 90 194" />
              <path class="stroke" d="M 122 142 Q 100 134 78 144" />
              <path class="thin" d="M 100 62 Q 108 56 116 62 M 120 52 Q 126 48 132 52" />`
      }
    ]
  }
];
