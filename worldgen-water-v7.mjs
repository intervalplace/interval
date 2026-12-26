// THE INLAND WATERS OF TALLYHOLM, drawn by hand.
//
// The island had exactly one piece of water that was not the sea or the Great
// River: Stillwater, a single ellipse in the north-east. Everything else was
// coast, and all of the coast was on the outer edge of the map where nobody
// walks. Compare the map this island is measured against, where an enormous
// share of the interest comes from water INSIDE the landmass -- a central sea
// with three islands in it, the lakes at Hemenster and Baxtorian, the swamp
// south of Lumbridge. Coast is where things happen. A country whose only
// shoreline faces outward has hidden all of it behind a two-minute walk to the
// edge of the world.
//
// So: MERES, TARNS, POOLS and BECKS, each placed by hand on the frozen island
// and each answering to its own country.
//
// A tarn is not a lake with a smaller number. A tarn is high, cold, round and
// steep-sided and sits in a corrie in the Crags. A mere is low, wide, shallow
// and reed-fringed and sits in the Fens. A moss pool is peat-black and lies in
// a hollow on the Moor. The shapes below say which is which.
//
// TWO RULES, both learned the hard way elsewhere in this founding:
//
//   Water must not cut the island in half. Every one of these is STANDING
//   water -- a closed shape -- except the becks, which are short and run into
//   water that already exists. A beck that crosses a road leaves a FORD, which
//   is drawn as a gap in the beck rather than as a new mechanism.
//
//   And the founding checks. `frozen.mjs` and the connectivity audits run
//   after these are laid, because a lake in the wrong place does not look
//   wrong, it just quietly makes a town unreachable.

// A water is { x, y, rx, ry, kind, name }, and it is NOT an ellipse.
//
// The first cut was: perfect ellipses with a per-tile hash jitter on the edge.
// Two things were wrong with it and both are visible from across the room. A
// lake is not round -- a real one has lobes, a bay, a headland, an outflow
// corner -- and per-TILE noise does not fix that, because it varies at the
// wrong frequency: it makes a fuzzy, speckled rim on a shape that is still
// obviously a circle. Compare the water on the map this island is measured
// against: every piece of it is irregular at a scale of tens of tiles.
//
// So the radius varies with the ANGLE, smoothly, from three harmonics whose
// phases are hashed off the water's own name. That gives lobes at the scale a
// lake has lobes, and a shoreline that is still smooth tile to tile.
//
// `k` scales how strongly a water is deformed. A tarn sits in a rock basin and
// is nearly round; a fen mere is shapeless and sprawls. The number is the
// geology, not a style setting.
export const SHAPE_K = { tarn: 0.10, pond: 0.20, moss: 0.26, mere: 0.34 }
export const WATERS = [
  // ---- THE HEARTLANDS: old flooded workings and a millpond ----
  // NOT 496,300: that put 245 of its 323 tiles ON THE BARROW -- a lake on top
  // of a burial mound, which is exactly the kind of thing that looks fine in a
  // table and absurd on a chart. It sits below the mound's southern flank now,
  // which is where water off a hill would actually gather.
  { x: 337, y: 229, rx: 10, ry: 6, kind: 'mere', name: 'the Barrow Mere' },
  { x: 304, y: 174, rx: 5, ry: 4, kind: 'pond', name: 'the Millpond' },
  { x: 263, y: 185, rx: 7, ry: 5, kind: 'mere', name: 'Oxenmere' },
  { x: 382, y: 189, rx: 3, ry: 2, kind: 'pond', name: null },

  // ---- THE GREENWOOD: dark water under the trees ----
  { x: 337, y: 65, rx: 14, ry: 8, kind: 'mere', name: 'the Blackwater' },
  { x: 400, y: 92, rx: 4, ry: 3, kind: 'pond', name: null },
  { x: 416, y: 62, rx: 5, ry: 4, kind: 'pond', name: "the Sawyer's Pool" },   // clear of ridge and oak

  // ---- THE CRAGS: tarns, high and cold ----
  { x: 495, y: 124, rx: 6, ry: 5, kind: 'tarn', name: 'the Black Tarn' },
  { x: 529, y: 151, rx: 5, ry: 4, kind: 'tarn', name: 'Sentinel Tarn' },
  { x: 470, y: 167, rx: 3, ry: 3, kind: 'tarn', name: null },

  // ---- THE MOOR: peat-black hollows ----
  { x: 212, y: 76, rx: 7, ry: 5, kind: 'moss', name: 'the Bleak Water' },
  { x: 177, y: 100, rx: 3, ry: 3, kind: 'moss', name: null },
  { x: 241, y: 62, rx: 3, ry: 2, kind: 'moss', name: null },

  // ---- THE FENS: broad shallow meres, which is what a fen IS ----
  // THE GREAT MERE, and it is now great. Nineteen waters that were all much
  // the same size (a 9:1 spread, nothing under sixty tiles) read as a scatter
  // of blobs however good each outline is -- variety of SCALE is doing most of
  // the work on the map this island is compared with, where one enormous body
  // with islands in it sits among a dozen little ones.
  { x: 249, y: 280, rx: 26, ry: 11, kind: 'mere', name: 'the Great Mere' },
  { x: 190, y: 266, rx: 13, ry: 6, kind: 'mere', name: 'the West Mere' },
  { x: 378, y: 277, rx: 9, ry: 5, kind: 'mere', name: 'Eelmere' },
  { x: 300, y: 297, rx: 4, ry: 3, kind: 'pond', name: null },       // a fen pool

  // ---- THE DOWNS: chalk holds no water, so there is almost none ----
  // (the dew ponds in worldgen-country-v7 are man-made, and that is the point)
  { x: 488, y: 212, rx: 4, ry: 3, kind: 'pond', name: 'the Sheep Wash' },

  // ---- THE WILDS: one, and it is not a nice one ----
  { x: 106, y: 189, rx: 11, ry: 7, kind: 'moss', name: 'the Drowning Pool' },
]

// BECKS. Short watercourses that run from somewhere to somewhere -- out of a
// tarn, down off the chalk, into the river or the sea. Each is a polyline,
// joined tile to tile, one tile wide. `fords` names the points where a road
// crosses and the water is left out, so a beck never severs a route.
export const BECKS = [
  // A BECK THAT STOPS IN A FIELD IS A CANAL SOMEBODY ABANDONED.
  //
  // The first five rose properly out of a mere and then simply ENDED -- four
  // of the five in open grass, measured. Water does not stop; it reaches other
  // water or it reaches the sea. And they ran on two or three bends across
  // sixty tiles, which reads as surveyed: a straight watercourse looks dug.
  //
  // Each of these now runs from a named body to the Great River, the sea or
  // another water, in eight to twelve reaches, and each was checked against
  // every town, place and holding on the island. The first cut of THESE ran
  // straight through Eastmere and through Oxenford.
  { name: 'the Black Beck', path: [[495,129],[493,135],[490,139],[487,145],[483,148],[479,151],[476,156],[473,161],[471,165]] },          // into the tarn below

  // off the chalk, round the east of Eastmere, to the sea
  { name: 'the Sheep Beck', path: [[488,215],[492,218],[499,219],[504,223],[506,230],[505,238],[505,245],[505,253],[505,261],[503,269],[500,276],[495,282],[490,287],[483,291]] },                                   // to the southern sea

  // out of Oxenmere, EAST of Oxenford, down to the march at Watersmeet
  { name: 'the Oxenbeck', path: [[266,189],[270,196],[271,203],[273,210],[275,217],[277,223],[280,228],[286,230],[292,230],[299,230],[304,229],[307,228]] },      // into the Great River (it runs x430-435 here)

  // out of the Blackwater, threading the Greenwood, into the Great River
  { name: 'the Blackbeck', path: [[338,73],[338,80],[335,86],[333,93],[331,99],[331,105],[332,110],[331,115],[328,119],[325,121]] },  // the river runs x458-459 here

  // off the Moor, south-east, into the Great River above Millbrook
  { name: 'the Bleak Beck', path: [[214,82],[217,89],[221,96],[226,103],[231,109],[237,113],[245,117],[253,121],[262,124],[271,127],[280,126],[289,126],[298,125],[306,125],[312,125],[318,126]] },   // the river above Millbrook, x448-450 -- NOT down onto the town

  // THE WILDS HAD ORPHAN WATER. The Drowning Pool sat alone in the west with
  // no inlet and no outlet -- a closed shape in wet green country, which is the
  // one thing every other water on this island is not.
  //
  // The fix is a beck, and the beck runs OUT of the pool, not into it. This is
  // the whole of why the west reads right. A pool in a hollow, up in the Wilds,
  // is the HIGH point of its own little basin; its overflow runs DOWNHILL to
  // the nearest lower water, which is the Marchwater draining toward Watersmeet.
  // So: pool -> beck -> the Marchwater -> the Great River -> the sea. Small into
  // bigger into biggest, converging the whole way down, the way water does.
  //
  // Run it the other way -- the march sending a branch UP to fill the pool --
  // and you get a distributary, a river SPLITTING to feed two places at once,
  // which happens in flat deltas and nowhere in hill country. That is the fork
  // the eye catches. Draining the pool instead makes the junction a confluence:
  // nothing splits, the beck simply JOINS the march and they go on together.
  //
  // The tiles are the same either way (a blue line is the same drawn in either
  // direction); what changed is which end is the source. Path is written
  // source-first, from the pool's south edge down to where it meets the march.
  // This is the one watercourse in the Wilds, and the wild crossing (worldgen
  // SPAN_SITES) sits on it where it runs narrow.
  { name: 'the Drowning Beck', path: [[110,194],[113,196],[116,199],[119,202],[122,206],[125,209],[127,213],[130,216],[133,220],[136,223]] },  // out of the pool, down to the Marchwater
]


// THE FORDS. Where a routed road crosses a beck or the shallow edge of a mere,
// the water is left out and the crossing is a splash rather than a wall.
//
// These are BAKED, not computed, and the reason is the same cycle that
// stopped the first attempt: roads are routed by a router that consults the
// water, so the water cannot consult the roads. So the founding was run once,
// the tiles where a road stood in a beck were written down, and they are a
// literal now -- readable, editable, and unable to recurse.
// WHERE A BECK CROSSES A ROAD, THE ROAD IS PLANKED.
//
// The becks were rerouted to run somewhere and to wander getting there, and a
// wandering beck meets the King's roads: the Bleak Beck alone crosses six
// times on its way off the Moor. A road that walks into a stream and stops is
// the same fault as a toll you can side-step -- so each crossing carries a
// plank, and `onBridge` knows about them, which means blockedAt does.
//
// Baked, for the reason given over BECK_FORDS: the water cannot ask about the
// roads without the router asking about the water.
export const BECK_PLANKS = [
[213,80], [213,81], [213,82], [213,84], [213,85], [213,86], [213,87], [214,80], [214,81], [214,82], [214,84], [214,85], [214,86], [214,87], [215,80], [215,81], [215,82], [215,84], [215,85], [215,86], [215,87], [215,90], [215,91], [215,92], [216,90], [216,91], [216,92], [216,93], [217,90], [217,91], [217,92], [217,93], [217,94], [218,91], [218,92], [218,93], [218,94], [218,95], [219,92], [219,93], [219,94], [219,95], [219,96], [220,92], [220,93], [220,94], [220,95], [220,96], [220,97], [221,93], [221,94], [221,95], [221,96], [221,97], [222,94], [222,95], [222,96], [222,97], [223,95], [223,96], [223,97]
]

export const BECK_FORDS = [
  // EMPTY, AND THAT IS THE ANSWER. The founding was run and the crossings
  // counted: the router avoids every beck on its own, exactly as it avoids the
  // Barrow and finds the passes. Nothing needed a plank. The list stays
  // because the next beck somebody draws may not be so lucky, and because an
  // empty list that was MEASURED is worth more than a rule nobody checked.
]
