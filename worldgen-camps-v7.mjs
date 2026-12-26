// THE CAMPS AND LAIRS OF TALLYHOLM.
//
// Seven hundred beasts scattered by rule is not a population, it is weather.
// The resource seams on this island were designed as SCHELLING POINTS -- a few
// remembered places a crowd converges on, rather than a smear of trees over
// every wood -- and the beasts were the one thing still smeared.
//
// So they are camps. A camp is a KIND, a MIDDLE, a COUNT and a SPREAD: "eight
// goblins round the burnt croft", not eight coordinates. That is the unit a
// person actually places, it is the unit that can be moved and thinned by
// hand, and it is the unit a citizen remembers -- nobody says "there is a wolf
// at 412,208", they say "the wolves are on the Hollybarrow road".
//
// Baked once off the scatter and edited from there, the way the holdings were.
// Capped on the way in, because the scatter put nineteen wolves in one clump
// and a lair is six: the numbers here start at something a person would have
// written rather than at something an accumulator produced.
//
// The hand-placed spawns are NOT in this table and never were -- the beasts in
// the eighteen places, the goblin pound, the scree-imps in the South Pass, and
// the four named things (the dragon, the siren, the spider, the Gibbet King)
// each have their own reason to be where they are.
//
//   kind   what stands there
//   x, y   the middle of the camp
//   n      how many
//   r      how far they spread from the middle
// §7ah: A COUNTRY WANTS A CREATURE OF ITS OWN, AND THE HEARTLANDS WANT PEACE.
//
// Four species did all the work across seven countries and overlapped so
// completely that none of them belonged anywhere: skeleton-knights in the Wilds
// AND in the meadow outside Anchor, trolls in the Crags AND the Wilds, goblins
// in the Fens AND the heartlands. Meanwhile the Moor held the Gibbet King and
// two sheep.
//
// Seventeen camps moved home -- goblins to the Fens, skeletons to the Wilds,
// wolves to the Greenwood, trolls to the Crags -- so the peaceful country is
// peaceful, which is what a starting country is for and what the training yard
// standing in it already implied.
//
// And five creatures that belong somewhere: the BOAR charging in the Greenwood,
// the MOUNTAIN-GOAT on the Crags (harmless, and the island had exactly two
// things a pure could train on, both at sea level), the CARRION-CROW and the
// BARROW-WIGHT over the Moor's graves, the FEN-ADDER in the wet. None of them
// drops anything new. A creature that exists so the Fens do not feel like the
// Downs is doing a job.
export const CAMPS = [
  { kind: 'bear', x: 219, y: 30, n: 4, r: 5 },
  { kind: 'bear', x: 259, y: 58, n: 2, r: 2 },
  { kind: 'bear', x: 260, y: 28, n: 4, r: 6 },
  { kind: 'bear', x: 285, y: 66, n: 4, r: 6 },
  { kind: 'bear', x: 316, y: 71, n: 4, r: 6 },
  { kind: 'bear', x: 411, y: 58, n: 4, r: 6 },
  { kind: 'bear', x: 417, y: 129, n: 2, r: 2 },
  { kind: 'goblin', x: 144, y: 265, n: 2, r: 6 },
  { kind: 'goblin', x: 154, y: 243, n: 8, r: 6 },
  { kind: 'goblin', x: 161, y: 275, n: 8, r: 6 },
  { kind: 'goblin', x: 181, y: 255, n: 8, r: 6 },
  { kind: 'goblin', x: 190, y: 287, n: 8, r: 6 },
  { kind: 'goblin', x: 186, y: 236, n: 5, r: 6 },
  { kind: 'goblin', x: 200, y: 274, n: 3, r: 3 },
  { kind: 'goblin', x: 207, y: 255, n: 2, r: 2 },
  { kind: 'goblin', x: 209, y: 298, n: 4, r: 6 },
  { kind: 'goblin', x: 223, y: 272, n: 8, r: 6 },
  { kind: 'goblin', x: 224, y: 244, n: 1, r: 2 },
  { kind: 'goblin', x: 241, y: 254, n: 8, r: 6 },
  { kind: 'goblin', x: 248, y: 298, n: 4, r: 6 },
  { kind: 'goblin', x: 270, y: 296, n: 5, r: 6 },
  { kind: 'goblin', x: 271, y: 263, n: 8, r: 6 },
  { kind: 'goblin', x: 306, y: 268, n: 4, r: 6 },
  { kind: 'goblin', x: 343, y: 268, n: 4, r: 6 },
  { kind: 'goblin', x: 282, y: 279, n: 1, r: 2 },
  { kind: 'goblin', x: 367, y: 285, n: 1, r: 2 },
  { kind: 'goblin', x: 276, y: 284, n: 1, r: 2 },
  { kind: 'goblin', x: 281, y: 277, n: 8, r: 6 },
  { kind: 'goblin', x: 357, y: 291, n: 1, r: 2 },
  { kind: 'goblin', x: 299, y: 254, n: 4, r: 6 },
  { kind: 'goblin', x: 326, y: 268, n: 5, r: 6 },
  { kind: 'goblin', x: 307, y: 268, n: 5, r: 6 },
  { kind: 'goblin', x: 225, y: 296, n: 1, r: 2 },
  { kind: 'goblin', x: 172, y: 288, n: 4, r: 6 },
  { kind: 'goblin', x: 172, y: 239, n: 2, r: 6 },
  { kind: 'goblin', x: 250, y: 271, n: 7, r: 6 },
  { kind: 'goblin', x: 330, y: 268, n: 6, r: 6 },
  { kind: 'goblin', x: 260, y: 250, n: 2, r: 3 },
  { kind: 'goblin', x: 299, y: 302, n: 2, r: 2 },
  { kind: 'goblin', x: 364, y: 288, n: 8, r: 6 },
  { kind: 'goblin', x: 183, y: 271, n: 2, r: 6 },
  { kind: 'goblin', x: 380, y: 291, n: 1, r: 2 },
  { kind: 'sheep', x: 374, y: 251, n: 6, r: 2 },
  { kind: 'sheep', x: 401, y: 242, n: 6, r: 2 },
  { kind: 'sheep', x: 417, y: 269, n: 6, r: 2 },
  { kind: 'sheep', x: 448, y: 246, n: 8, r: 6 },
  { kind: 'sheep', x: 461, y: 218, n: 8, r: 3 },
  { kind: 'shore-crab', x: 465, y: 296, n: 5, r: 6 },
  { kind: 'shore-crab', x: 476, y: 246, n: 5, r: 6 },
  { kind: 'shore-crab', x: 488, y: 285, n: 4, r: 6 },
  { kind: 'skeleton-knight', x: 35, y: 170, n: 2, r: 2 },
  { kind: 'skeleton-knight', x: 46, y: 159, n: 6, r: 6 },
  { kind: 'skeleton-knight', x: 52, y: 204, n: 5, r: 3 },
  { kind: 'skeleton-knight', x: 72, y: 160, n: 6, r: 6 },
  { kind: 'skeleton-knight', x: 80, y: 188, n: 5, r: 3 },
  { kind: 'skeleton-knight', x: 98, y: 170, n: 5, r: 3 },
  { kind: 'skeleton-knight', x: 108, y: 205, n: 4, r: 3 },
  { kind: 'skeleton-knight', x: 109, y: 172, n: 6, r: 6 },
  { kind: 'skeleton-knight', x: 122, y: 183, n: 6, r: 6 },
  { kind: 'skeleton-knight', x: 105, y: 151, n: 6, r: 6 },
  { kind: 'skeleton-knight', x: 129, y: 144, n: 3, r: 6 },
  { kind: 'skeleton-knight', x: 55, y: 140, n: 2, r: 2 },
  { kind: 'skeleton-knight', x: 137, y: 129, n: 6, r: 6 },
  { kind: 'troll', x: 65, y: 153, n: 5, r: 2 },
  { kind: 'troll', x: 74, y: 216, n: 5, r: 2 },
  { kind: 'troll', x: 74, y: 184, n: 2, r: 2 },
  { kind: 'troll', x: 450, y: 119, n: 5, r: 6 },
  { kind: 'troll', x: 457, y: 102, n: 5, r: 2 },
  { kind: 'troll', x: 462, y: 176, n: 5, r: 6 },
  { kind: 'troll', x: 479, y: 122, n: 5, r: 2 },
  { kind: 'troll', x: 491, y: 94, n: 5, r: 2 },
  { kind: 'troll', x: 494, y: 189, n: 5, r: 2 },
  { kind: 'troll', x: 504, y: 136, n: 5, r: 2 },
  { kind: 'troll', x: 507, y: 116, n: 5, r: 2 },
  { kind: 'troll', x: 508, y: 72, n: 5, r: 2 },
  { kind: 'troll', x: 536, y: 214, n: 5, r: 2 },
  { kind: 'wolf', x: 145, y: 238, n: 1, r: 2 },
  { kind: 'wolf', x: 157, y: 272, n: 3, r: 6 },
  { kind: 'wolf', x: 159, y: 252, n: 2, r: 2 },
  { kind: 'wolf', x: 185, y: 247, n: 4, r: 6 },
  { kind: 'wolf', x: 198, y: 290, n: 4, r: 6 },
  { kind: 'wolf', x: 201, y: 255, n: 1, r: 2 },
  { kind: 'wolf', x: 221, y: 270, n: 2, r: 5 },
  { kind: 'wolf', x: 224, y: 299, n: 1, r: 2 },
  { kind: 'wolf', x: 229, y: 16, n: 2, r: 4 },
  { kind: 'wolf', x: 245, y: 270, n: 1, r: 2 },
  { kind: 'wolf', x: 244, y: 35, n: 1, r: 2 },
  { kind: 'wolf', x: 257, y: 18, n: 2, r: 6 },
  { kind: 'wolf', x: 254, y: 60, n: 1, r: 2 },
  { kind: 'wolf', x: 267, y: 291, n: 2, r: 3 },
  { kind: 'wolf', x: 279, y: 274, n: 3, r: 6 },
  { kind: 'wolf', x: 281, y: 22, n: 3, r: 6 },
  { kind: 'wolf', x: 284, y: 64, n: 3, r: 6 },
  { kind: 'wolf', x: 284, y: 256, n: 2, r: 6 },
  { kind: 'wolf', x: 289, y: 280, n: 2, r: 3 },
  { kind: 'wolf', x: 297, y: 70, n: 6, r: 6 },
  { kind: 'wolf', x: 298, y: 46, n: 4, r: 6 },
  { kind: 'wolf', x: 316, y: 93, n: 1, r: 2 },
  { kind: 'wolf', x: 321, y: 266, n: 2, r: 6 },
  { kind: 'wolf', x: 321, y: 56, n: 3, r: 5 },
  { kind: 'wolf', x: 321, y: 74, n: 1, r: 2 },
  { kind: 'wolf', x: 323, y: 36, n: 1, r: 2 },
  { kind: 'wolf', x: 333, y: 79, n: 3, r: 6 },
  { kind: 'wolf', x: 339, y: 47, n: 3, r: 6 },
  { kind: 'wolf', x: 361, y: 269, n: 6, r: 6 },
  { kind: 'wolf', x: 361, y: 286, n: 1, r: 2 },
  { kind: 'wolf', x: 364, y: 81, n: 1, r: 2 },
  { kind: 'wolf', x: 377, y: 52, n: 1, r: 2 },
  { kind: 'wolf', x: 393, y: 105, n: 2, r: 4 },
  { kind: 'wolf', x: 392, y: 62, n: 4, r: 6 },
  { kind: 'wolf', x: 413, y: 121, n: 6, r: 6 },
  { kind: 'wolf', x: 414, y: 72, n: 1, r: 2 },
  { kind: 'wolf', x: 422, y: 90, n: 3, r: 6 },
  { kind: 'wolf', x: 435, y: 46, n: 3, r: 6 },
  { kind: 'wolf', x: 448, y: 71, n: 5, r: 6 },
  { kind: 'wolf', x: 447, y: 105, n: 2, r: 6 },
  { kind: 'wolf', x: 465, y: 54, n: 3, r: 6 },
  { kind: 'wolf', x: 506, y: 54, n: 3, r: 6 },
  { kind: 'wolf', x: 513, y: 37, n: 2, r: 6 },
  { kind: 'boar', x: 460, y: 36, n: 4, r: 6 },
  { kind: 'boar', x: 395, y: 80, n: 4, r: 6 },
  { kind: 'boar', x: 487, y: 62, n: 4, r: 6 },
  { kind: 'boar', x: 490, y: 45, n: 4, r: 6 },
  { kind: 'boar', x: 437, y: 87, n: 4, r: 6 },
  { kind: 'mountain-goat', x: 490, y: 151, n: 4, r: 6 },
  { kind: 'mountain-goat', x: 518, y: 174, n: 4, r: 6 },
  { kind: 'mountain-goat', x: 586, y: 175, n: 4, r: 6 },
  { kind: 'mountain-goat', x: 611, y: 186, n: 4, r: 6 },
  { kind: 'mountain-goat', x: 579, y: 193, n: 4, r: 6 },
  { kind: 'carrion-crow', x: 168, y: 105, n: 6, r: 6 },
  { kind: 'carrion-crow', x: 221, y: 91, n: 6, r: 6 },
  { kind: 'carrion-crow', x: 179, y: 80, n: 6, r: 6 },
  { kind: 'carrion-crow', x: 207, y: 101, n: 6, r: 6 },
  { kind: 'carrion-crow', x: 239, y: 99, n: 6, r: 6 },
  { kind: 'carrion-crow', x: 275, y: 94, n: 6, r: 6 },
  { kind: 'fen-adder', x: 269, y: 269, n: 4, r: 6 },
  { kind: 'barrow-wight', x: 225, y: 69, n: 3, r: 6 },
  { kind: 'barrow-wight', x: 190, y: 52, n: 3, r: 6 },
  { kind: 'barrow-wight', x: 161, y: 83, n: 3, r: 6 },
  { kind: 'barrow-wight', x: 289, y: 87, n: 3, r: 6 },

  // §7aj: A FOLDED FLOCK.
  //
  // Sheep were fifty-two head loose across the Downs, and a sheep on an open
  // hillside is wallpaper: you walk past it, you kill one in passing, it means
  // nothing. Penned, it is a PLACE -- you go to the Sheepfolds, you go IN, and
  // the fight is somewhere rather than everywhere.
  //
  // The Sheepfolds have stood since the first week as six empty pens with a
  // shepherd beside them. Six empty pens. This is the same argument as the
  // goblin pound and the training yard: a thing behind a fence is a
  // destination, and a thing roaming loose is scenery.
  //
  // A tight radius, so they stay in the pens they belong to.
  { kind: 'sheep', x: 446, y: 248, n: 10, r: 3 },

]
