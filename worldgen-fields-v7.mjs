// THE FIELDS OF TALLYHOLM, drawn by hand.
//
// The procedural pass that came before this laid 2,074 plot tiles -- a quarter
// of everything on the island -- as random rectangles thrown at a ring round
// each town. It closed the measured gap against the map we compare ourselves
// to (0.06% ploughed, against their 2.3%) and it looked like exactly what it
// was: slabs. No amount of tuning a placer makes a field look like somebody
// ploughed it, because a field is not a rectangle of brown. It is STRIPS, in a
// furlong, with a headland to turn the plough on and a hedge round the whole
// thing, and a gate where the lane comes in.
//
// So they are drawn. One system per town, each different, each sized and
// shaped to what that town is:
//
//   Hollybarrow is a farm and has the most.  Greenhollow is a clearing in a
//   wood, so its fields are ASSARTS -- irregular patches hacked out, with the
//   stumps still in them. Cragfoot is a mine on thin stony soil and gets one
//   walled garth, because even a mining town eats. The two ports get nothing:
//   they fish.
//
// Offsets are from the town's SEAT, so a field system moves with its town.
// Tiles that fall on water, rock, road or anything already standing are simply
// not ploughed -- which is why these come out ragged at the edges, the way a
// real field goes ragged where it meets a stream.
//
//   p  ploughed strip     .  headland / baulk: open, unploughed
//   ^  hedge              f  fence            g  gate (left open)
//   T  a stump left standing in an assart
//   ~  not part of this field

// EVERY RIDGE MUST TOUCH A FURROW.
//
// These were strips TWO tiles wide with one-tile baulks -- 'pp.pp.' -- and it
// looked right and was unworkable. A plot is a solid node: you stand beside it
// to plant. The inner column of a two-wide strip has plots above and below and
// a hedge or its own pair either side, so it can never be reached. Measured:
// 1,269 of the island's 1,370 field plots could not be stood next to. Seventy
// per cent of the ploughed land was scenery.
//
// One-tile ridges alternating with furrows. Fewer plots, all of them workable,
// and closer to real ridge-and-furrow than the fat strips were.
const FURLONG = [                       // the standard open field: 8 ridges
  '^^^^^^^^^^^^^^^^^^',
  '^p.p.p.p.p.p.p.p.^',
  '^p.p.p.p.p.p.p.p.^',
  '^p.p.p.p.p.p.p.p.^',
  '^p.p.p.p.p.p.p.p.^',
  '^p.p.p.p.p.p.p.p.^',
  '^................^',
  '^p.p.p.p.p.p.p.p.^',
  '^p.p.p.p.p.p.p.p.^',
  '^p.p.p.p.p.p.p.p.^',
  '^p.p.p.p.p.p.p.p.^',
  '^^^^^^^^g^^^^^^^^^',
]
// AND THE ROWS MUST BE THE SAME LENGTH. This one was twelve characters at the
// top and bottom and ELEVEN in the middle, so the eastern hedge sat one tile
// in from the corner and the ring did not close.
const HALF_FURLONG = [
  '^^^^^^^^^^^^',
  '^p.p.p.p.p.^',
  '^p.p.p.p.p.^',
  '^p.p.p.p.p.^',
  '^p.p.p.p.p.^',
  '^..........^',
  '^p.p.p.p.p.^',
  '^p.p.p.p.p.^',
  '^^^^^^g^^^^^',
]
// The bottom row is a headland: without it the furrows either side of the gate
// were shut in by their own ridges and the last ridge could not be reached.
const CLOSE = [                          // a small enclosed close by the walls
  'ffffffff',
  'f.p.p.pf',
  'f.p.p.pf',
  'f.p.p.pf',
  'f......f',
  'fffgffff',
]
const ASSART = [                         // hacked out of the wood, stumps left
  '~~Tp.T~~~',
  '~Tp.p. T~',
  'Tp.p.p.~~',
  '~p.p.p.T~',
  '~T p.p~~~',
  '~~~T~~~T~',
]
const GARTH = [                          // a walled kitchen garden on thin soil
  '^^^^^^',
  '^p.p.^',
  '^p.p.^',
  '^^g^^^',
]

export const FIELDS_V7 = {
  // THE CAPITAL. Two furlongs west of the walls, between the town and the
  // river, and a close hard against the south gate.
  anchor: [
    { dx: -57, dy: -15, rows: FURLONG },
    { dx: -52, dy: 5, rows: FURLONG },
    // NOT -12,+20: a third of it was inside the capital's own rect.
    { dx: 2, dy: 21, rows: CLOSE },
    { dx: -24, dy: -35, rows: HALF_FURLONG },
    { dx: 20, dy: 42, rows: FURLONG },
    { dx: -41, dy: 25, rows: HALF_FURLONG },
  ],
  // THE MARKET. It buys more than it grows, but the mill has to be fed.
  millbrook: [
    // NOT -8,-23 either. This one never tripped the founding's own warning --
    // it laid 25 of 67, which is 37% and the warning fires under 35 -- so for
    // every run of this world Millbrook's largest field has been two thirds
    // inside its own town, and what stood outside was the ragged third. That
    // is the field that gets reported as "a couple of plots, it looks
    // unfinished", and the warning was never going to find it. The check that
    // did is cheap and does not need a world built: see the note in
    // worldgen-expanse7.mjs over the refusal tally.
    { dx: 29, dy: 0, rows: HALF_FURLONG },
    // NOT +22,+14: that is INSIDE the town. Millbrook's rect is 52 by 36 about
    // its centre, so a close at +22 starts at x+22 and runs to x+30 -- the far
    // half of its own market square. The founding said so every time it ran
    // ("only laid 5 of 30 tiles") and did not say why until the generator was
    // taught to name the refusal: town 24, road 1. Due south clears the wall
    // by two tiles and lays all thirty, which is what a close is for -- a
    // small enclosed field hard against the town rather than a furlong out.
    { dx: 5, dy: 21, rows: CLOSE },
    { dx: 30, dy: -22, rows: FURLONG },
    // NOT -30,+6: that is the Millbrook Bridge road and the river bank.
    // Millbrook's west side is river, road and bridge; its second furlong
    // goes east into the open ground behind the market instead.
    { dx: 42, dy: -9, rows: HALF_FURLONG },
  ],
  // THE CROSSING. Fields along the water, where the ground is good.
  oxenford: [
    // NOT -30,-6: the Oxenlea Mill and its lane take most of that ground.
    { dx: -38, dy: -26, rows: FURLONG },
    { dx: 21, dy: 3, rows: HALF_FURLONG },
    { dx: 0, dy: 24, rows: CLOSE },
    { dx: -33, dy: 13, rows: HALF_FURLONG },
  ],
  // THE FORGE. Scrub and charcoal country; two closes and no more.
  thornbury: [
    { dx: -27, dy: 2, rows: CLOSE },
    // NOT +24,-10: the Thornvale Maze stands there and refused all 85 tiles.
    { dx: 21, dy: -24, rows: HALF_FURLONG },
  ],
  // THE FARM. This is what Hollybarrow IS.
  hollybarrow: [
    { dx: -44, dy: -16, rows: FURLONG },
    { dx: -38, dy: 7, rows: FURLONG },
    { dx: 24, dy: -21, rows: FURLONG },
    { dx: 23, dy: 5, rows: HALF_FURLONG },
    { dx: -6, dy: 18, rows: CLOSE },
    { dx: 8, dy: -24, rows: CLOSE },
  ],
  // THE TIMBER TOWN. Assarts: ground taken from the wood a year at a time,
  // and the stumps are still in it because pulling them is a winter's work.
  greenhollow: [
    { dx: -26, dy: 4, rows: ASSART },
    { dx: 20, dy: 2, rows: ASSART },
    { dx: -2, dy: 14, rows: ASSART },
  ],
  // NORWICK HAS NO FIELDS, and that is the point of Norwick.
  //
  // It had two, and they were landing in the WILDS -- ploughed strips in the
  // lawless west, a hundred tiles past the Brandline, which is nonsense twice
  // over. A garrison on the edge of the Wilds does not farm. It is supplied,
  // which is why the road from Hollybarrow exists and why a hauler has a
  // reason to walk it. An empty margin round Norwick says that; a furlong
  // says the opposite.
  // CRAGFOOT HAS NO FIELDS EITHER. It was given one walled garth on the
  // reasoning that even a mining town eats -- and every tile of it scored
  // zero, because the ploughing rule refuses crags, moor, wilds and fen, and
  // Cragfoot stands in the crags. The rule was right and the garth was
  // sentiment. A mine on bare rock is VICTUALLED, the way the garrison is,
  // and the road from Thornbury is how.
  // the ports fish: eastmere and fenmarch are deliberately absent
}
