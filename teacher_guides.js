/* AliveSketch — ELI5-to-Pro Drawing Teacher Guide Library
 * Breaks every single tree, house, animal, person, and extra into gentle,
 * ultra-clear step-by-step instructions a total beginner (even age 5!) can follow
 * right on real paper — slowly teaching pro artist habits over 90 days.
 */
(function () {
  "use strict";

  const PRESSURE = {
    "2H Light": "Whisper-light (like a feather — easy to erase!)",
    "HB Outline": "Normal pressure (like writing your name)",
    "4B Crisp": "Confident & dark (press a little firmer)",
    "Graphite Shade": "Tilt pencil sideways (soft rub like petting a cat)"
  };

  const EXTRA_TIPS = {
    leaves: "Toss 2 tiny teardrop leaves floating to the right — instant wind!",
    birds: "Draw 2 little flying 'm' shapes high in the sky for instant distance.",
    rocks: "Add smooth potato-shaped stones hugging the bottom so the base feels planted.",
    mushrooms: "Tuck tiny thumb-sized toadstools (a short line + half-circle cap) near the roots.",
    fence: "Draw short vertical sticks connected by 2 rails — keep them slightly uneven so it feels cozy!",
    moon: "Add a sleepy crescent banana moon in the sky corner and 2 tiny dot stars.",
    sun: "Draw a gentle round circle sun with a few tiny ray ticks peeking around it.",
    swing: "Drop 2 straight parallel lines down from a branch and tie a flat plank seat across them.",
    nest: "Draw a little bowl shape inside a branch fork and tuck 2 tiny oval eggs inside.",
    bench: "Add a simple mini bench beside the trunk: flat seat, 2 short legs, and a straight backrest.",
    fruitGround: "Drop 1 or 2 fallen little circles on the ground so the tree tells a story.",
    grass: "Flick a few tiny curved grass blades like quick eyelashes along the ground line.",
    water: "Add soft wavy horizontal lines below like calm sleepy smiles across water.",
    breeze: "Sweep 2 or 3 gentle curved wind ribbons through the empty air.",
    clouds: "Float puffy pillow-shaped clouds lightly with almost no pressure.",
    flowers: "Draw a straight tiny stem and pop a simple daisy circle right on top.",
    lantern: "Hang a tiny string from a branch with a glowing box lantern and one dark dot flame inside.",
    stump: "Set a short wide cylinder stump beside the tree with one flattened oval top.",
    snow: "Leave top curves crisp white paper and dot tiny snowflakes drifting down.",
    petals: "Float 3 tiny tilted ovals drifting diagonally down like confetti.",
    smoke: "Float a gentle wiggle-worm 'S' line rising out of the chimney — instant life inside!",
    path: "Draw 2 curvy lines starting narrow at the door and getting wider near you, like a sliding path!",
    bush: "Add lumpy little cloud bushes hugging both bottom corners so the house doesn't look stuck on.",
    pines: "Peek two tiny sharp pizza-slice pine trees behind the house for depth.",
    waves: "Draw wide bouncy jump-rope waves sweeping across the bottom.",
    wood: "Stack 3 tiny donut circles in a pyramid beside the wall for cozy firewood.",
    well: "Draw a small brick box, 2 tiny posts, and a little triangle hat roof for a wishing well.",
    ripples: "Glide 2 or 3 soft flat lines underneath — instant calm floating water!",
    twig: "Draw one gentle curving stick crossing underneath so your bird has a comfy perch.",
    speed: "Zip 3 short horizontal lines behind the body — instant cartoon speed!",
    hearts: "Float one tiny soft heart shape nearby for extra warmth.",
    rain: "Slash light parallel slanted lines all leaning the same way like falling needles.",
    bubbles: "Float 3 circles going big → medium → tiny upward.",
    stars: "Dot 3 tiny sparkle dots around the empty dark sky.",
    notes: "Draw two short sticks connected on top with tiny dark dots at the bottom — instant music!",
    ground: "Swipe a calm flat line underneath plus soft sideways shading so nothing floats in space."
  };

  // Detailed ELI5 4-step guides per Tree family
  const TREE_GUIDES = {
    oak: (leanWord) => [
      `Start near the bottom center with a flat floor line. Whisper-light, draw a tall letter Y rising up and leaning ${leanWord}. Stretch the top arms wide like someone reaching for a hug!`,
      `Trace just outside BOTH sides of the Y trunk. Make the bottom flare out wide like elephant feet touching the floor, and narrow gently as you go up into the branches.`,
      `Around the top arms of the Y, draw a big bumpy cloud shape — make some bumps big and some small, like fluffy popcorn! Don't make it a boring perfect circle.`,
      `Rub soft sideways pencil shadows along the bottom edge of the popcorn cloud (that's the shady belly!) and add 2 tiny vertical bark scratches on the trunk.`
    ],
    pine: () => [
      `Draw a straight light vertical stick down the middle like a flagpole. Now stack 3 (or 4) party-hat triangles on it — tiny hat on top, medium in the middle, big wide hat on the bottom!`,
      `Trace over each triangle, but gently bend the sides INWARD like a happy slide and make the bottom edge dip down in soft scalloped smiles.`,
      `Tuck a short, sturdy peanut-shaped trunk straight underneath the bottom triangle so the pine stands solidly on a gentle hill line.`,
      `Shade ONLY the right side of each triangle with light diagonal pencil scratches (pretend the sun shines from the left!). Leave the left bright white paper!`
    ],
    roundFruit: () => [
      `Near the bottom middle, draw a flat ground line. Whisper-light, write the number 11 (two slightly curved sticks standing side by side), then float a big round balloon O resting on top.`,
      `Trace the 11 wider at the bottom like cozy tree roots. Now go around the balloon O with gentle wavy bumps so it feels leafy and soft instead of drawn with a compass.`,
      `Scatter 4 to 6 tiny round marbles unevenly inside the leafy crown — never line them up like soldiers! Give each little fruit a tiny curved stem line.`,
      `Tilt your pencil sideways to softly shade the bottom-right curve of the canopy, plus 2 light bark lines down the trunk.`
    ],
    palm: (leanWord) => [
      `Draw a curved sandy hill near the bottom. Now write a long, swoopy letter J (curving ${leanWord}) rising high into the sky like a tall waterslide.`,
      `Trace right beside the J to give it thickness — wider at the sandy bottom, skinny near the top! Add little horizontal smile-rings climbing up the trunk like stacked pancakes.`,
      `Pick one dot at the very top! From that ONE dot, shoot 5 drooping curves outward left and right — like fireworks or water spraying from a fountain.`,
      `Flick tiny quick downward eyelashes (leaflets) under each curved branch, and tuck 2 little bowling-ball coconuts snugly under the hub dot.`
    ],
    weeping: () => [
      `Draw a light ground line. Sketch a thick slightly leaning letter Y trunk, then float a big wide rainbow umbrella curve right over the top.`,
      `Thicken the trunk with wide gentle root feet spreading out along the ground. Darken the big rainbow arch so it forms the drooping tree shoulders.`,
      `From that umbrella top, pull long wavy vertical ribbons falling softly down like sleepy curtains or long hair! Keep every strand slightly different in length.`,
      `Tuck a few lighter whisker-thin strands in between the bold ones, leaving small gaps of white paper so it feels airy and breezy.`
    ],
    birch: () => [
      `Sketch a soft curving hill line. Draw vertical pairs of straight-ish sticks like writing the number 11 (one slightly thicker in front, thinner ones behind for distance!).`,
      `Outline each trunk with a tiny flared foot at the ground. Shoot thin diagonal stick branches reaching UP toward the sky like excited fingers.`,
      `Add cute little football/oval leaves floating along the twig tips — leave lots of open sky around them so the tree looks airy and tall.`,
      `Here's the magic trick: add short, uneven DARK horizontal dashes climbing up the white trunks! Suddenly everyone knows it's a birch tree!`
    ],
    bonsai: (leanWord) => [
      `Sketch a low bumpy rock ledge near the bottom. Right in the middle, draw a chunky wriggly letter S curving ${leanWord} like a little snake standing up.`,
      `Trace both sides of the S — thick at the rock, slowly getting skinnier as it climbs. Push 2 or 3 reaching branch arms smoothly out sideways.`,
      `Rest a flat-bottomed puffy cloud pad on each branch tip — flat like a pancake on the bottom, fluffy like a pillow on the top!`,
      `Add a light pencil line shadowing the flat bottom of every cloud pad, plus 2 tiny curvy bark marks along the twisted S trunk.`
    ],
    baobab: () => [
      `Draw a flat savanna floor. Sketch a big chubby soda-bottle shape (wide fat belly near the bottom, narrower neck at the top) sitting right in the center.`,
      `Firm up the huge bottle trunk with wide grounding roots. From the flat top neck, shoot thick stubby arm branches fanning outward like upside-down roots!`,
      `Top the stubby branches with one wide, low flat cloud strip — keep it thin and wide so the massive bottle trunk looks super heroic.`,
      `Shade the right side of the fat trunk with gentle vertical strokes and tuck one dark oval peephole knot halfway up the belly.`
    ],
    acacia: () => [
      `Draw a calm flat horizon line. Sketch a slender tall trunk rising halfway up, then split it into two wide arms like the letter T or a wide stretched Y.`,
      `Firm up the tapering trunk and add 2 extra skinny support twigs climbing toward the top.`,
      `Cap the wide arms with one super-wide, pancake-flat cloud shelf — stretch it horizontally like a floating umbrella!`,
      `Darken just the flat straight underside of the cloud shelf so it looks lit by a giant savanna sky.`
    ],
    banyan: () => [
      `Draw a flat ground line. Sketch two curved sticks leaning inward slightly like a thick tree waist, and cap them with a giant wide dome cloud.`,
      `Outline the massive sprawling canopy with soft gentle bumps wider than it is tall — like a giant leafy tent.`,
      `Drop 4 or 5 straight vertical string lines hanging down from the wide outer canopy all the way to the floor — those are banyan aerial roots!`,
      `Add light horizontal shadow under the giant dome and short vertical bark strokes down the thick main trunk.`
    ],
    cypress: () => [
      `Draw a low ground line. Sketch one (or a small family of) tall skinny upright ovals — like a long teardrop or candle flame stretching toward the sky!`,
      `Add a tiny short pencil stub trunk underneath each flame, and trace around each oval with soft tiny upward wiggles so it feels leafy.`,
      `Anchor the bottom with one smooth hill curve gently rolling behind the trunks.`,
      `Rub soft diagonal shading strictly down the RIGHT half of each flame — instant bright sunlight on the left!`
    ],
    bareBranch: (leanWord) => [
      `Draw a flat floor line. Whisper-light, sketch a gently leaning Y trunk tilted ${leanWord} — think of a spooky or sleepy winter tree.`,
      `Trace outside the Y wider at the bottom roots. Let both main arms reach high and wide across the paper.`,
      `Now play the "Y-split game"! At the end of every branch, split it into two smaller v forks, and split those into thinner tiny twigs tapering to sharp points.`,
      `Add one small oval owl-hole in the main trunk and a few soft bark lines along the shady side.`
    ]
  };

  // Detailed ELI5 4-step guides per House family
  const HOUSE_GUIDES = {
    cottage: () => [
      `Draw a straight floor line near the bottom. Whisper-light, sit a wide rectangle box (like a brick!) right on it, then top it with a big triangle roof (like a giant slice of pizza).`,
      `Trace the roof boldly, letting both bottom corners poke out slightly past the walls like little eyebrows! Pop a skinny rectangle chimney onto the roof slope.`,
      `Draw a cozy arched doorway (straight up, rainbow top, straight down) with one tiny dot doorknob. Next to it, draw a square window split into 4 panes with a plus sign (+).`,
      `Add light horizontal roof lines for cozy shingles and a soft shadow line right underneath the roof eaves.`
    ],
    lighthouse: () => [
      `Sweep a gentle hill mound curve for the rocky island. Stand a tall narrow cup/trapezoid upside-down right on it (wider bottom, narrower top) and place a small box lantern on top.`,
      `Firm up the sloping tower walls! Add a flat balcony rail line, a tiny dome hat roof on top of the box, and one little circle lamp right inside.`,
      `Draw 2 straight horizontal stripes across the tower, a small arched door at the bottom, and trace the bumpy rocks gripping the water.`,
      `Lightly shade just the middle stripe of the tower with gentle horizontal pencil lines, and shoot 2 faint V-shaped light beams outward from the lamp.`
    ],
    mushroom: () => [
      `Draw a flat forest floor line. Sketch a wide plump half-circle dome hovering in the middle, then drop two curved sticks underneath like a chunky number 11 stem.`,
      `Boldly outline the rounded dome cap and add its slightly curved bottom rim so it looks hollow underneath like a cozy umbrella roof.`,
      `Add a round-top fairy door in the stem, one little circle attic window under the rim, and 3–4 smooth oval spots scattered across the cap (smaller near the edges!).`,
      `Draw short slanted lines tucked under the rim (mushroom gills!) and softly shade one side of the stem for roundness.`
    ],
    logCabin: () => [
      `Draw a flat ground line. Sit a wide low rectangle box on it, then balance a gentle low triangle roof overhanging both sides.`,
      `Draw 4 straight horizontal stripes across the wall — those are your stacked cabin logs! Poke tiny little stubs sticking out past the left & right wall corners.`,
      `Add a planked rectangle door, a square window split down the middle, and a sturdy rectangle chimney climbing straight past the roof slope.`,
      `Add 2 soft horizontal lines across the roof to give it snowy/wood weight and light shadow right under the eaves.`
    ],
    windmill: () => [
      `Sweep a big lazy rainbow hill curve across the bottom. Sit a tall narrow letter A tower on the hill crest (wider base, narrower flat top).`,
      `Round the flat top into a cute little dome cap, add a small arched doorway at the bottom, and dot one dark circle nail right in the middle of the upper face.`,
      `From that center dot, shoot 4 diagonal spokes like a giant tilted letter X (tilted looks breezy and spinning!). Add a long thin rectangle paddle along the same side of each spoke.`,
      `Sweep 2 soft dashed curved arcs chasing the outside tips — instant spinning wind power!`
    ],
    hobbit: () => [
      `Draw ONE giant upside-down soup-bowl dome spanning almost the whole page — that's the grassy hill! Put a big friendly circle O right in its middle.`,
      `Draw a slightly smaller circle inside the O for the thick wood frame, draw 2 straight vertical plank lines inside, and dot one knob right in the center!`,
      `Add 2 smaller circle windows flanking the door (put a '+' inside each!), bold up the mossy hill arch, and poke one little chimney rectangle out of the hill top.`,
      `Flick light curved grass tufts above the round door like cozy eyebrows!`
    ],
    boathouse: () => [
      `Draw a straight calm water horizon across the lower third. Float a wide rectangle box just above it and cap it with a cheerful triangle roof.`,
      `Boldly trace the house, draw a wide tall doorway bay (big enough for a boat!), a square side window, and drop 3 sturdy straight wooden stilts straight down into the water.`,
      `Right beside the stilts, sketch a banana-curved wooden rowboat sitting calmly on the straight waterline.`,
      `Here's the cool reflection trick: wiggle tiny short horizontal lines directly underneath each stilt and the boat — instant shiny lake water!`
    ],
    treehouse: () => [
      `Draw a flat floor line. Sketch a thick strong letter Y tree rising from the bottom, then tuck a neat rectangle box right between its two arms like a bird's nest!`,
      `Trace the cabin walls boldly, give it a wide triangle roof overhanging the walls, add one square lookout window, and hang a wiggly rope ladder (2 curvy lines + tiny rungs!) down to the ground.`,
      `Thicken the sturdy tree trunk hugging underneath the deck, and wrap a huge fluffy popcorn canopy behind and around the hideout roof.`,
      `Add 2 soft bark lines on the trunk and faint horizontal shadow right under the wooden floor deck.`
    ],
    tower: (variant) => variant === 1 ? [
      `Draw a flat floor line. Stack a medium rectangle box on bottom, a smaller box on top, and a tall pointy triangle hat on the peak (like a wedding cake!).`,
      `Trace each roof edge sloping gently downward and curving playfully UP at both tips — like calm upward smiles!`,
      `Add a small arched doorway at ground level, a tiny square window in the middle floor, and a straight antenna needle rising from the very tip.`,
      `Hatch light horizontal lines underneath each overhanging curved roof layer so the tower pops with depth.`
    ] : [
      `Draw a flat floor line. Stand a tall skinny rectangle box right in the middle — like a tall juice carton!`,
      variant === 2
        ? `Cut little square castle teeth (up-over-down-over) straight across the flat roof top like Lego blocks!`
        : `Top the rectangle with a super tall pointy wizard-hat triangle and pop a tiny pennant flag at the very tip!`,
      `Draw a cozy arched castle door at the bottom and one tall rounded-top window halfway up split down the middle.`,
      `Scatter a few tiny short horizontal brick marks along the left and right edges — never draw every single brick!`
    ],
    aframe: () => [
      `Draw a flat floor line. Sketch ONE giant steep triangle touching the ground — like a big camping tent reaching up near the top of your paper!`,
      `Boldly trace the giant triangle roof, letting both slanted beams poke slightly past the bottom corners like strong wooden feet.`,
      `Inside the top half, draw a smaller matching triangle window divided with a crisp '+' cross, then place a neat rectangle doorway centered below.`,
      `Add 2 light horizontal beam lines across the lower wall so the cabin feels solid and cozy.`
    ],
    dome: (variant) => variant === 1 ? [
      `Draw a flat snowy ground line. Sketch a big plump upside-down cereal bowl dome sitting right on the snow.`,
      `Boldly trace the outer dome, then tack a small half-circle tunnel doorway onto the right side so it looks like a cozy snow igloo!`,
      `Draw 3 gently curving horizontal lines across the dome — curve them softly downward so the dome looks round, not flat!`,
      `Add staggered short vertical brick lines between the curved rows like running-bond ice blocks.`
    ] : [
      `Draw a flat floor line. Sit a wide gentle rectangle box on it and crown it with a low rounded umbrella-dome roof.`,
      `Boldly trace the dome walls and place a crisp flattened oval ring right near the top peak (a classic yurt smoke-hole!).`,
      `Add a neat double rectangle door in the center and two tiny round porthole windows on the left and right walls.`,
      `Draw diagonal tent-pole lines fanning lightly from the top ring down to the roof rim!`
    ],
    barn: () => [
      `Draw a flat floor line. Sketch a wide house box whose roof angles up steeply at first, then flattens gently toward the peak (classic barn curve!). Put a tall skinny silo box right beside it.`,
      `Double-trace the roof rim so it hangs out cleanly over the walls, and top the tall round silo with a cute little half-circle hat dome.`,
      `Draw a big square double doorway at the bottom and cross an X right through it! Add a tiny square hayloft window higher up.`,
      `Add light horizontal plank marks beside the doors and curved horizontal metal hoop rings wrapping around the silo.`
    ]
  };

  // Detailed ELI5 4-step guides per Animal / Person archetype
  const LIVING_GUIDES = {
    swan2: () => [
      `Put your pencil in the center of the paper. Whisper-light, write a tall, graceful number 2 — curve the top like a candy cane, slide smoothly down-left, then kick out a flat line on the bottom like a shelf!`,
      `Trace right beside the top curve to thicken the swan's skinny neck into a plump S-bend. Add a tiny sharp pizza-slice beak poking left and tap ONE dark dot for its eye.`,
      `Lift the flat tail end of the 2 upward into a pointed feather tail, curve the back up slightly to close the body, and tuck a smooth teardrop leaf wing right inside.`,
      `Add soft light horizontal water scratches underneath — instant gliding swan from a simple number 2!`
    ],
    duck2: () => [
      `In the middle of your paper, lightly write a short, chubby, round number 2 — imagine a happy sleepy duck floating sideways!`,
      `Thicken the short curved neck with a soft echo line. Poke a rounded pancake duck bill left, and dot one bright twinkling eye right behind it.`,
      `Round the bottom belly plumply, flick a cute perky tail tip upward on the right, and draw a cozy oval wing hugging the duck's side.`,
      `Flick 2 cheeky tiny feather hairs atop the head and add gentle horizontal ripples underneath the belly.`
    ],
    bird3: () => [
      `Lightly write a bouncy number 3 tilted slightly backward — small top bump for the head, big round bottom bump for the plump chest!`,
      `Close the left side of the 3 with one big gentle curved C from top of head down to the bottom tail. Add a tiny triangle beak pointing up-right and one dark dot eye.`,
      `Flick a short flat tail sticking out left, tuck a simple curved leaf wing right inside the chest, and add two tiny stick legs underneath.`,
      `Lightly hatch under the belly and wing so the little bird looks soft, round, and feathery!`
    ],
    butterfly3: () => [
      `Draw one straight light vertical stick down the center. On the right side, write a big fluffy number 3 touching the stick. On the left side, write a BACKWARDS number 3!`,
      `Turn the center stick into a long skinny hot-dog body, pop a tiny dot head on top, and curl 2 gentle antenna whiskers outward like smiley eyebrows.`,
      `Trace over BOTH number 3 wings boldly — keep the top bumps big and airy, and the bottom bumps slightly smaller and rounded.`,
      `Decorate each wing with simple matching circles (big circle up top, tiny circle on bottom) for gorgeous balanced butterfly wings!`
    ],
    squirrel5: () => [
      `Draw a flat ground line. Lightly write a chunky number 5 curving right — flat hat line on top, soft curved neck, big fat round bottom belly!`,
      `Shape the top of the 5 into a cute round head with one tiny pointy leaf ear, one shiny dot eye, and close the plump sitting belly onto the floor.`,
      `Now the fun part! Shoot a HUGE fluffy question-mark tail rising behind the squirrel's back (almost as big as its whole body!), and draw a little circle acorn held in front paws.`,
      `Flick short feathery pencil hairs along the outer curve of the big tail so it looks soft and puffy!`
    ],
    cat6: () => [
      `Imagine a cozy donut! Lightly write a big round sideways number 6 curling comfortably across your paper.`,
      `Turn the inner curled loop of the 6 into a sweet round resting head, then pop two sharp little triangle ears right on top.`,
      `Draw two closed sleepy 'U' eyes (like tiny smiles upside-down!), one tiny dot nose, 2 whiskers on each cheek, and curl the tail smoothly around the front paws.`,
      `Add 3 or 4 short dark tabby stripes curving across the cat's sleepy back — purr-fect!`
    ],
    dog6: () => [
      `Draw a flat ground line. Lightly write a plump upright number 6 sitting firmly on the floor — leave plenty of empty paper above it for the head!`,
      `Above the 6, draw a friendly round head topped by a long smooth snout (like a jellybean sticking right!), a shiny dot nose, one eye dot, and a floppy raindrop ear drooping down.`,
      `Drop the straight proud chest line straight down into neat front paws, round the sitting back leg into the 6 loop, and flick a happy tail UP on the left.`,
      `Draw a gentle collar strap around the neck and add 2 tiny curved motion ticks right beside the tail — suddenly it's wagging!`
    ],
    mouse6: () => [
      `Draw a flat floor line. Lightly sketch a round fat sideways teardrop (or lazy flat 6) sitting low on the ground.`,
      `Boldly trace the humped furry back curving gently down into a tiny pointy nose tip right. Pop TWO big coin-shaped round ears right near the top!`,
      `Add one bright tiny dot eye, one tiny dot nose, and let a super thin wiggly S-curve tail slip playfully out the back.`,
      `Flick 2 delicate hair-thin whiskers forward from the snout — tiny, shy, and adorable!`
    ],
    bunny8: () => [
      `Lightly write a slightly leaning number 8 — a big plump oval egg on the bottom, and a smaller round circle head perched slightly forward on top!`,
      `Sprout TWO tall banana-shaped ears up from the head (tilt one slightly back so it looks curious!). Add one dot eye and a tiny nose line right on the cheek.`,
      `Smooth the outer back curve down to the floor, tuck a neat little flat front paw forward, and pop a fluffy cotton-ball circle tail on the back!`,
      `Add soft inner lines down both ears and 2 hair-thin cheek whiskers.`
    ],
    owl8: () => [
      `Lightly write a tall chunky upright number 8 hovering just above a flat branch line.`,
      `Crown the head with two sharp V ear tufts like tiny eyebrows! Draw two huge owl eyes (big O's with bold dark dots inside) and drop a tiny diamond beak right between them.`,
      `Wrap two curved parenthesis arcs ( ) down both sides for folded wings, and firm up the bowing tree branch straight beneath the owl's tiny grasping feet.`,
      `Repeat rows of tiny gentle 'U' smiles down the belly — instant soft layered owl feathers!`
    ],
    penguin8: () => [
      `Lightly write a snowman-style number 8 — round head on top, tall pear-shaped oval body sitting solidly underneath.`,
      `Trace one smooth outer silhouette connecting head and body cleanly like a bowling pin. Add two tiny dot eyes and a neat upside-down triangle beak.`,
      `Draw a smaller cozy egg oval inside the belly (leave it bright white!), pop two sweeping flipper arms out sideways, and draw two flat triangle feet on the bottom.`,
      `Lightly shade ONLY the outer dark flippers and sides so the crisp white tuxedo belly pops!`
    ],
    turtleO: () => [
      `Draw one bold upside-down soup bowl dome right in the middle of your paper — that's the sturdy turtle shell!`,
      `Poke a friendly curved swan-like neck and oval head out the right side, add one shiny dot eye, and draw a tiny pointy stub tail on the left.`,
      `Stand the heavy shell up on two chubby wide rectangle-rounded legs reaching flat onto the ground.`,
      `Draw one simple stop-sign pentagon right in the center of the shell and connect its corners lightly out to the rim — instant turtle pattern!`
    ],
    fishArc: () => [
      `Draw a calm light rainbow leap arc rising and falling across your paper like a jumping bridge.`,
      `Wrap a smooth curved almond/banana fish body right along the top curve of your rainbow so it bends with its own jump!`,
      `Flare a pretty V-notched tail left, add one tiny sailboat fin on top and one underneath, and tap a bright dot eye near the nose.`,
      `Pop 2 tiny leaping splash curves and floating dot droplets right where the fish burst out of the water!`
    ],
    whaleU: () => [
      `Sketch a huge wide chubby upside-down U (like a giant smiling jellybean!) tapering skinny on the right end.`,
      `Close the wide flat belly smoothly across the bottom, flare a cute twin-heart tail fin at the skinny right end, and tap one tiny calm eye dot near the front left.`,
      `Add a gentle sweeping belly groove line, one simple teardrop flipper fin curving down, and shoot 2 playful curved water-spout fountains straight out the top!`,
      `Lightly shade underneath the curved belly line for giant gentle weight.`
    ],
    giraffe7: () => [
      `Draw a flat ground line near the bottom. Lightly write a tall skinny number 7 (long angled neck climbing high + short top snout line) above a small flat oval body!`,
      `Thicken the neck smoothly, shape a cute small oval head at the top right, add one eye dot, and pop 2 tiny lollipop horns on the crown!`,
      `Connect the small tilted back straight down into 4 long thin stilts legs reaching all the way to the floor — keep them crisp and straight!`,
      `Drop 4 or 5 smooth uneven oval spots across the body and tall neck — leave generous white spaces between them.`
    ],
    elephant6: () => [
      `Draw a flat ground line. Lightly sketch a big round domed hump (like a sideways plump number 6) curving down into a long hanging trunk line in front!`,
      `Curve that front line into a thick curling question-mark trunk, draw a huge floppy C-shaped ear flapping over the shoulder, and tap one sweet eye dot.`,
      `Give the heavy elephant 4 thick sturdy tree-stump legs standing flat on the ground, plus a skinny little tassel tail dangling behind.`,
      `Add 2 tiny toenail curve ticks on each flat foot and light crease lines along the front elbow.`
    ],
    snail6: () => [
      `Draw a flat floor line. Whisper-light, draw a big round coin circle sitting gently on the left-center.`,
      `Starting right at the center dot, swirl a calm loose spiral (like a cinnamon roll or number 6!) winding outward to the circle edge.`,
      `Glide a soft flat wiggly slime-body out the front right, rounding up like a smiling thumb at the front head, then sprout 2 tiny tall antennas.`,
      `Top both little antennas with crisp dark eye dots!`
    ],
    walkerO: () => [
      `Whisper-light, slash one forward-leaning stick line (like a slanted number 1) from head to heel, and float a small egg oval O right on top!`,
      `Boldly trace the oval head, then wrap a cozy tilted bean shape (like a jellybean!) onto the leaning spine for the torso.`,
      `Draw TWO walking legs like a big upside-down V — front leg straight forward landing on heel, back leg pushing off toes behind!`,
      `Swing opposite arms playfully (one forward, one back) with gentle bent elbows — instant natural walk!`
    ],
    sprinterSlash: () => [
      `Draw a flat track line. Whisper-light, slash a steep 45° diagonal line shooting forward like a rocket launch!`,
      `Sit a round determined head high at the tip and tuck a compact angled jellybean torso right along the steep diagonal.`,
      `Draw energetic scissor legs: drive the front knee UP high near the chest, and kick the back leg way out straight behind off the ground!`,
      `Bend BOTH elbows tightly like pumping train pistons and zip forward!`
    ],
    umbrellaDome: () => [
      `Draw a big tilted half-circle dome high near the top (like a floating bowl!) and drop one straight walking stick line right underneath it.`,
      `Add cute wavy scallops along the flat bottom rim of the umbrella dome and bold up the straight wooden handle down the middle.`,
      `Tuck a simple bell-shaped A-line raincoat right underneath the rim, then pop two short boots striding below.`,
      `Keep all rain streaks leaning slightly toward the front of the tilted dome — cozy storytelling!`
    ],
    leaperX: () => [
      `Draw a flat floor line way down near the bottom. High up in the empty air, lightly sketch a big wide joyful letter X!`,
      `Place a happy round head O right above the X's crossing point, and wrap a buoyant slightly curved torso bean down the center.`,
      `Trace both top arms stretching triumphantly skyward, and bend both bottom legs wide mid-jump!`,
      `Add a soft detached oval shadow FAR below on the floor — that empty white gap makes the person look like they're flying!`
    ],
    reader4: () => [
      `Draw a flat ground line. Lightly draw an L shape on its side for a park bench, then sketch a relaxed seated person shaped like a curvy number 4 resting on it!`,
      `Turn the bench L into sturdy wooden horizontal slat rectangles supported by two crisp straight vertical legs.`,
      `Place a bowed round head looking gently down, curve the shoulders comfortably forward, and tuck an open V-shaped book right inside both hands.`,
      `Draw one crisp center crease line inside the open V-book so the pages pop!`
    ],
    fishermanC: () => [
      `Draw a flat wooden dock sticking halfway across the left side. Lightly curve a calm letter C seated at the dock tip, plus a long curving rod line sweeping high right!`,
      `Solidify the wooden dock planks and legs. Place a small head with a gentle sun-hat brim right on top of the C.`,
      `Dangle both legs calmly over the dock edge, trace the gracefully flexing curved fishing rod, and drop one straight whisper-thin pencil line straight down to a tiny bobber dot!`,
      `Circle the bobber dot with 2 expanding calm water ovals — instant quiet lake morning.`
    ],
    dancerS: () => [
      `Whisper-light, draw one tall flowing dancing letter S curving gracefully from high fingertips down through the waist to a poised foot!`,
      `Nestle a tilted serene head oval along the upper curve and wrap a slim curving torso hugging the S.`,
      `Draw a wide flaring triangle skirt swinging dramatically out sideways, plus two poised curving dancing legs beneath.`,
      `Sweep ribbon-like graceful arms outward and curl 2 soft motion arcs trailing the spinning hem!`
    ],
    kiteRunner: () => [
      `Sweep a calm breezy hilltop curve along the bottom. Shoot one long gentle sagging kite-string line climbing from the left hill up to the top right sky!`,
      `Right at the top tip of the string, draw a crisp diamond shape with a '+' wooden cross inside, and trail a playful wiggly S ribbon tail behind it.`,
      `Down on the left ridge, draw a small joyful leaning runner glancing up over their shoulder while holding the string.`,
      `Darken the sagging string slightly so it ties earth and sky together in one story!`
    ],
    yogaTree: () => [
      `Draw one straight calm vertical centerline like a quiet plumb line dividing your page.`,
      `Sit a peaceful round head O centered on the line, then draw a neat upright trapezoid torso right underneath.`,
      `Stand one leg straight down like a strong tree trunk, tuck the other bent leg sideways like a crisp triangle 4, and float both arms gracefully upward meeting overhead!`,
      `Sweep one calm horizontal line underneath the standing foot so the pose feels rooted and serene.`
    ],
    lanternWalk: () => [
      `Lightly sketch a gentle forward-leaning walking spine line with a small calm oval head O sitting right on top.`,
      `Outline the head and wrap a warm sweeping A-line cloak draping comfortably down past the knees.`,
      `Add two neat walking legs stepping forward, stretch one straight arm forward, and hang a tiny square lantern gently from the hand with a dark glowing center dot!`,
      `Draw 2 faint whisper-light circles ringing around the lantern — instant warm twilight glow using plain pencil!`
    ]
  };

  function getLevelSecret(dayNum) {
    if (dayNum <= 15) return "Beginner habit: Hold your pencil FAR back in Step 1 so lines stay feather-light and effortless to fix!";
    if (dayNum <= 30) return "Growing skill: Compare sizes — ask yourself 'Is the roof as tall as the wall?' before pressing dark.";
    if (dayNum <= 45) return "Growing skill: Look at the empty white spaces AROUND the shapes — they tell you if your angles match!";
    if (dayNum <= 60) return "Leveling up: Vary your line weight — lighter on sunny edges, slightly thicker & darker on shadow bottoms!";
    if (dayNum <= 75) return "Almost Pro: Repeat a single diagonal pencil stroke direction for calm, unified shading instead of scribbling.";
    return "Pro Artist Secret: Leave at least 30% clean white paper untouched — contrast between bright white & bold 4B makes drawings glow!";
  }

  function decorateItem(item, dayNum, kind) {
    const leanWord = item.lean < 0 ? "slightly LEFT" : item.lean > 0 ? "slightly RIGHT" : "gently upward";
    let stepTexts = null;
    if (kind === "tree" && TREE_GUIDES[item.type]) {
      stepTexts = TREE_GUIDES[item.type](leanWord);
    } else if (kind === "house" && HOUSE_GUIDES[item.type]) {
      stepTexts = HOUSE_GUIDES[item.type](item.variant || 0);
    } else if (kind === "living" && LIVING_GUIDES[item.type]) {
      stepTexts = LIVING_GUIDES[item.type]();
    }

    if (stepTexts && item.steps && item.steps.length === 4) {
      const extraHint = EXTRA_TIPS[item.extra] || "";
      item.steps[0].text = stepTexts[0];
      item.steps[1].text = stepTexts[1];
      item.steps[2].text = stepTexts[2];
      item.steps[3].text = extraHint ? `${stepTexts[3]} ${extraHint}` : stepTexts[3];

      item.steps.forEach((st) => {
        st.pressure = PRESSURE[st.weight] || "Light & relaxed";
      });
    }
    item.proSecret = getLevelSecret(dayNum);
    return item;
  }

  // Upgrade all 90 trees, 90 houses, and 90 animals/people cleanly!
  window.applyTeacherGuides = function () {
    // Store type/lean/variant/extra metadata on items if not attached directly (inferred from recipe/data)
    (window.ALIVE_TREES || []).forEach((item, i) => {
      const type = (item.recipe[1] || "").replace(" form", "").trim();
      item.type = type;
      item.extra = item.recipe[2] || "";
      decorateItem(item, i + 1, "tree");
    });
    (window.ALIVE_HOUSES || []).forEach((item, i) => {
      item.type = (item.recipe[1] || "").trim();
      item.extra = item.recipe[2] || "";
      item.variant = /pagoda/i.test(item.title) ? 1 : /igloo/i.test(item.title) ? 1 : /castle|watchtower/i.test(item.title) ? 2 : 0;
      decorateItem(item, i + 1, "house");
    });
    (window.ALIVE_LIVING || []).forEach((item, i) => {
      item.extra = item.recipe[2] || "";
      // Map title cleanly to exact archetype guide
      const t = item.title.toLowerCase();
      let type = "walkerO";
      if (t.includes("swan")) type = "swan2";
      else if (t.includes("duck")) type = "duck2";
      else if (t.includes("butterfly") || t.includes("monarch")) type = "butterfly3";
      else if (t.includes("bird") || t.includes("finch")) type = "bird3";
      else if (t.includes("squirrel")) type = "squirrel5";
      else if (t.includes("cat") || t.includes("kitten")) type = "cat6";
      else if (t.includes("dog") || t.includes("pup")) type = "dog6";
      else if (t.includes("mouse")) type = "mouse6";
      else if (t.includes("bunny")) type = "bunny8";
      else if (t.includes("owl")) type = "owl8";
      else if (t.includes("penguin")) type = "penguin8";
      else if (t.includes("turtle")) type = "turtleO";
      else if (t.includes("fish") && !t.includes("fisherman")) type = "fishArc";
      else if (t.includes("whale")) type = "whaleU";
      else if (t.includes("giraffe")) type = "giraffe7";
      else if (t.includes("elephant")) type = "elephant6";
      else if (t.includes("snail")) type = "snail6";
      else if (t.includes("sprint") || t.includes("runner")) type = "sprinterSlash";
      else if (t.includes("umbrella") || t.includes("harbor")) type = "umbrellaDome";
      else if (t.includes("leap")) type = "leaperX";
      else if (t.includes("read")) type = "reader4";
      else if (t.includes("fisherman") || t.includes("angler")) type = "fishermanC";
      else if (t.includes("danc")) type = "dancerS";
      else if (t.includes("kite")) type = "kiteRunner";
      else if (t.includes("yoga") || t.includes("stretch")) type = "yogaTree";
      else if (t.includes("lantern") || t.includes("twilight")) type = "lanternWalk";
      item.type = type;
      decorateItem(item, i + 1, "living");
    });
  };
})();
