// THE WORKING COUNTRY: the Fens, the Downs, and the shore of Stillwater.
//
// Measured, built things per thousand tiles, after the holdings and the
// hand-drawn fields went in:
//
//   heartlands  90.1     downs 49.9     greenwood 23.9     moor  7.3
//   crags       31.4     fens  16.8                        wilds 7.0
//
// The heartlands came out thirteen times more inhabited than the Wilds,
// because everything added went where the roads already were and the effect
// was to make the dense part denser.
//
// Two of those numbers are RIGHT. The Wilds carry no roads at all by design
// and the Moor is meant to be bare: a walk into nothing is the point of both,
// and neither wants a farmhouse.
//
// Two are wrong:
//
//   THE FENS: 51.6 tiles' mean walk to anything, the worst on the island and
//   half again the Wilds -- in a country with a port on it, a causeway across
//   it and an eel trade working it. A country with a road and a harbour should
//   not be emptier than the lawless west.
//
//   THE DOWNS: 49.9 looks healthy and is almost entirely the Sheepfolds and
//   the causeway itself. It is sheep country with one fold on it.
//
// So they are worked on their OWN terms rather than by copying the heartlands.
// A furlong of strip-fields would be wrong in both: you cannot plough a fen and
// the chalk is too thin. What a fen has is peat, eels and boardwalks. What a
// down has is sheep, folds, dew ponds and the drove road they are walked along.
//
//   #  wall     f  fence    ^  hedge    p  plot/peat cutting
//   ,  floor    h  hearth   d  bed      q  barrel   v  drying rack (shelf)
//   o  a pond   T  tree     .  open     ~  nothing

// ---- THE FENS -------------------------------------------------------------
const STILT_HUT = [          // a hut up on staddles, at the causeway's edge
  '~####~',
  '~#,h#~',
  '~#d,#~',
  '~##.#~',
  '~~q.~~',
]
const EEL_TRAPS = [          // traps and drying racks where the water runs
  '~v~~v~',
  '~~qq~~',
  'v~~~~v',
  '~~qq~~',
]
const PEAT_CUTTING = [       // turf cut and stacked to dry
  'p.p.~~',
  'p.p.~~',
  '~p.qq~',
  '~~qq~~',
]
const FOWLER = [             // a wildfowler's hide and his punt
  '~ffff~',
  '~f..f~',
  '~f..f~',
  '~~q~~~',
]

// ---- THE DOWNS ------------------------------------------------------------
const FOLD = [               // a drystone sheepfold on the chalk
  '^^^^^^^^',
  '^......^',
  '^......^',
  '^......^',
  '^^^..^^^',
]
// One pond, which is one node, hedged against the cattle with a gap to come in
// by. It was four wells in a square, which is how a pond two tiles across was
// written down, and every window drew exactly that: four roofed wells with
// buckets, shoulder to shoulder. A well runs dry behind whoever drinks from
// it, so it was four drinks as well.
const DEW_POND = [           // the only water on a chalk down, and man-made
  '^^^^^',
  '^...^',
  '^.o.^',
  '^...^',
  '^^.^^',
]
const SHEPHERD_HUT = [       // one room, a hearth, and a view of everything
  '~###~',
  '~#h#~',
  '~#,#~',
  '~#.#~',
]

// ---- THE LAKE -------------------------------------------------------------
const FISH_CAMP = [          // the one piece of inland shore on the island
  '~####~',
  '~#h,#~',
  '~##,#~',
  '~~v.q~',
  '~~~.~~',
]

export const COUNTRY_WORKS = {
  'stilt-hut': STILT_HUT, 'eel-traps': EEL_TRAPS, 'peat-cutting': PEAT_CUTTING,
  fowler: FOWLER, fold: FOLD, 'dew-pond': DEW_POND, 'shepherd-hut': SHEPHERD_HUT,
  'fish-camp': FISH_CAMP,
}

// Seats, hand-placed on the frozen island. The fen works follow the causeway
// (x 653-690) and the low ground west of Fenmarch; the downs works are spread
// across the chalk between the Barrow and the sea; the camp sits on the one
// walkable shore Stillwater has.
// Seats, hand-placed on the frozen island and then machine-checked: I chose
// where each work belongs, and a pass over the drawings moved fifteen of them
// to the nearest ground that would actually hold one. Ten of my first guesses
// were in the sea, on the Barrow, or standing in the causeway itself -- which
// is the argument for baking rather than typing, in miniature.
//
// The fen works follow the causeway and the low ground west of Fenmarch; a
// stilt hut and an eel trap are allowed to stand IN the water, because that is
// what they are for. The downs works are spread across the chalk between the
// Barrow and the sea. The camps sit on the only inland shore the island has.
export const COUNTRY_SEATS = [
  { kind: 'stilt-hut', x: 450, y: 237, name: 'the Causeway Hut' },
  { kind: 'eel-traps', x: 454, y: 288, name: null },
  { kind: 'peat-cutting', x: 463, y: 288, name: 'the Turf Pits' },
  { kind: 'eel-traps', x: 485, y: 288, name: null },
  { kind: 'fowler', x: 490, y: 283, name: 'the Fowler\'s Hide' },
  { kind: 'stilt-hut', x: 342, y: 270, name: 'Reedhouse' },
  { kind: 'peat-cutting', x: 307, y: 274, name: 'the Fen Turbary' },
  { kind: 'eel-traps', x: 324, y: 275, name: null },
  { kind: 'fowler', x: 297, y: 277, name: null },
  { kind: 'stilt-hut', x: 280, y: 273, name: 'Sallowstead' },
  { kind: 'peat-cutting', x: 261, y: 265, name: null },
  { kind: 'fowler', x: 234, y: 263, name: null },
  { kind: 'stilt-hut', x: 212, y: 259, name: 'Lowhithe' },
  { kind: 'eel-traps', x: 185, y: 256, name: null },
  { kind: 'peat-cutting', x: 166, y: 253, name: 'the West Turbary' },
  { kind: 'fowler', x: 359, y: 290, name: null },
  { kind: 'peat-cutting', x: 368, y: 288, name: null },
  { kind: 'fold', x: 425, y: 240, name: null },
  { kind: 'dew-pond', x: 429, y: 246, name: 'the Upper Dew Pond' },
  { kind: 'shepherd-hut', x: 419, y: 228, name: 'Highfold' },
  { kind: 'fold', x: 466, y: 226, name: null },
  { kind: 'dew-pond', x: 473, y: 226, name: null },
  { kind: 'fold', x: 497, y: 238, name: null },
  { kind: 'shepherd-hut', x: 487, y: 236, name: 'Whitelease' },
  { kind: 'fold', x: 509, y: 212, name: null },
  { kind: 'dew-pond', x: 518, y: 216, name: null },
  { kind: 'fold', x: 396, y: 247, name: null },
  { kind: 'shepherd-hut', x: 388, y: 243, name: 'Barrowlease' },
  { kind: 'fold', x: 428, y: 267, name: null },
  { kind: 'dew-pond', x: 430, y: 274, name: 'the Long Dew Pond' },
  // NO FOLD at 692,406: that corner of the chalk is the Sheep Beck's mouth
  // and four of its sixteen hedge tiles stood in the water. The seat tool
  // could not move it -- its neighbours had already claimed the dry ground
  // round it -- and a ninth fold is not worth a drowned one.
  { kind: 'shepherd-hut', x: 473, y: 246, name: 'Sheepwalk' },
  { kind: 'fold', x: 512, y: 232, name: null },
  { kind: 'dew-pond', x: 517, y: 237, name: null },
  { kind: 'fold', x: 385, y: 197, name: null },
  { kind: 'shepherd-hut', x: 335, y: 212, name: 'Barrowfoot' },
  { kind: 'fish-camp', x: 465, y: 65, name: 'the Stillwater Camp' },
  // Stillwater's traps, on the south-west shore. Four earlier seats for these
  // laid nothing at all -- in open water they were built and then swept (a node
  // with no walkable tile beside it is unreachable and the founding is right to
  // remove it), and on two stretches of shore the ground was spoken for. This
  // one lays all eight. The lesson is not about eels: it is that "the tile
  // looks empty" and "a drawing may stand here" are different questions, and
  // only the founding can answer the second.
  { kind: 'eel-traps', x: 459, y: 86, name: null },
  { kind: 'fish-camp', x: 468, y: 88, name: 'the South Landing' },
]

// THE DROVE ROAD. Sheep are walked to market, and the track they are walked
// along is the oldest thing on a chalk down. It runs from the Sheepfolds along
// the ridge of the chalk to the Eastmere road, going round the folds on the way,
// and it is a lane rather than a road: nobody built it, it wore in.
// THE TRACKS. Polylines added to the lanes, for the same reason
// the drove road is one: nobody built these, they wore in.
//
// Stillwater is the biggest water on the island and the only inland shore, and
// its two camps stood FIFTY TILES from the nearest road with nothing joining
// them to it -- which is why the lake read as empty however much was on it. A
// camp nobody can walk to from a road is a camp nobody finds.
// THE QUAYS OF EASTMERE.
//
// The port's three fishing spots stood on the bare shingle at 664,362-364 with
// nothing built at them: a fishing town whose whole reason to exist was three
// marks on a beach. A port has JETTIES -- decking out over the water, which is
// what you stand on to work the deep.
//
// A quay is decking, so it is laid as PLANKS (see BECK_PLANKS): tiles that are
// water and walkable, which `onBridge` already knows how to say. It is not
// built out of `wall`, because a wall in the sea is a wall.
//
// Two of them, because a port with one jetty is a jetty.
// A JETTY THAT DOES NOT TOUCH THE SHORE IS A RAFT.
//
// The first pair of these started one tile out in the water and both were
// FLOATING: 665,361 had water on three sides and decking on the fourth, and
// 668,366 the same. Nothing on the island could reach either, so the fishing
// spots laid beside them were swept as unreachable and the quays themselves
// were sixteen tiles of boards nobody could stand on. Every path begins on
// land -- the first tile of each is dry ground.
export const QUAYS = [
  // the north jetty: out of the shingle at 664,362, past the fishing marks
  //
  // AND IT RAN BACK ASHORE. The coast here falls away to the south-east and
  // this walked north-west, so it crossed two tiles of sea at 665,361 and
  // 665,360 and then climbed out again: 665,359, 666,358 and 667,357 are all
  // dry downs. Three tiles of decking laid across a grass headland, which is
  // the same complaint the causeway drew and from the air looks the same way.
  //
  // The note above this list says a jetty that does not touch the shore is a
  // raft. This is the other end of that: a jetty that does not leave it.
  // Turned to follow the water out instead, keeping the dry first tile that
  // makes it reachable, and every tile after it is sea.
  { name: 'the North Quay', path: [[468,250],[469,250],[470,249],[471,249],[472,248],[473,248]] },
  // and the working quay, off the bank below the town
  { name: 'the Fish Quay', path: [[472,258],[473,257],[474,256],[475,255],[476,254],[477,253]] },
]

export const TRACKS = [
  // from the Greenhollow-Kingswood road, north-east to the Stillwater camp
  [
    [451,42], [453,42], [453,51], [454,51], [454,58], [452,58], [452,60],
    [450,60], [450,60], [455,60], [455,61], [456,61], [456,63], [461,63],
    [461,68], [465,68],
  ],
  // and down the western shore to the south landing
  [
    [463,69], [461,69], [461,70], [459,70], [459,71], [456,71], [456,80],
    [460,80], [460,81], [461,81], [461,82], [462,82], [462,84], [463,84],
    [463,87], [465,87], [465,89], [466,89],
  ],
  // the road below the lake up to the south landing, so the shore is a THROUGH
  // route rather than a dead end -- a shore you pass is a shore you notice
  [
    [467,122], [467,116], [468,116], [468,108], [467,108], [467,100],
    [468,100], [468,92], [466,92], [466,89],
  ],
]

export const DROVE = [
  [395,250], [395,251], [407,251], [407,249], [409,249], [409,247],
  [410,247], [410,246],
]
