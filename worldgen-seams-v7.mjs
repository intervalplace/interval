// THE SEAMS OF TALLYHOLM.
//
// Ninety-two gatherable nodes on an island of 458,752 tiles, and that ratio is
// the design rather than an oversight. A seam here is a SCHELLING POINT: a few
// remembered places a crowd converges on, so that "I am going to Cragfoot to
// mine" is a sentence with a destination in it. A wood with a tree on every
// third tile has no Greenhollow in it, and a citizen who can gather anywhere
// never goes anywhere.
//
// These were already placed that way. What changes here is that they are
// WRITTEN DOWN: six seeding routines that had to be re-derived to be
// understood are now a list somebody can read, move a line in, and re-found.
// The numbers are unchanged from the founding that produced them.
//
// A place's own seam is NOT in this table -- the coal at the High Delving and
// the heartwood at the King's Oak belong to those drawings and move with them.
// §7aa: ONE SCHELLING POINT PER TIER.
//
// The seams were made few and findable on purpose -- 94 nodes where the old
// scatter had 653 -- and the reason was that scarcity only makes a MEETING
// PLACE if there is one place. Three tiers had drifted into two and three
// clusters apiece: iron in three, quick-rock in two, the plain tree in three.
// That is not scarcity, it is the same scarcity divided, and it buys nothing.
//
// Nineteen nodes moved into their tier's main cluster. The plain tree keeps
// its Hollybarrow pair, which is not drift: a starter tier beside the first
// town a newcomer reaches is a second point somebody chose.
// A CLUSTER IS A CLUMP, NOT A BLOCK. The consolidation packed the
// moved seams onto the tiles round each centre, so the iron came out as a
// solid three by four with five seams boxed in on every side (one could not be
// reached at all), and the quick-rock the same. Iron, quick-rock, the ironbark
// stand and the Greenhollow trees were spread again round the same centres,
// in the same country and the same count: none side by side, now and then two
// at a corner, each with open ground on three sides. Still one place to go.
//
// AND A SHOAL HAS TO TOUCH THE SHORE. A line is cast square, not across a
// corner, and three of the four gibbet shoals and two of the four deep-fish
// spots lay a tile out from any land, with one ironbark shut in by the sea and
// its own stand. They are drawn in to the nearest water or ground a citizen
// can stand beside. test/spots.test.mjs asks it of every spot on the island.
export const SEAMS = [
  { type: 'brimstone-vent', x: 485, y: 184 },
  { type: 'brimstone-vent', x: 485, y: 186 },
  { type: 'brimstone-vent', x: 486, y: 185 },
  { type: 'brimstone-vent', x: 487, y: 184 },
  { type: 'coal-rock', x: 520, y: 176 },
  { type: 'coal-rock', x: 521, y: 177 },
  { type: 'coal-rock', x: 521, y: 179 },
  { type: 'coal-rock', x: 522, y: 178 },
  { type: 'coal-rock', x: 523, y: 177 },
  { type: 'coal-rock', x: 523, y: 179 },
  { type: 'eel-spot', x: 281, y: 300 },
  { type: 'eel-spot', x: 282, y: 300 },
  { type: 'eel-spot', x: 283, y: 300 },
  { type: 'eel-spot', x: 284, y: 300 },
  { type: 'eel-spot', x: 285, y: 300 },
  { type: 'fishing-spot', x: 474, y: 254 },
  { type: 'fishing-spot', x: 475, y: 254 },
  { type: 'fishing-spot', x: 470, y: 255 },
  // not 476,254 and 477,254: those are the Fish Quay, and a shoal on each shut it
  { type: 'fishing-spot', x: 478, y: 254 },
  { type: 'fishing-spot', x: 479, y: 254 },
  { type: 'fishing-spot', x: 471, y: 255 },
  { type: 'fishing-spot', x: 480, y: 253 },
  { type: 'fishing-spot', x: 481, y: 253 },
  { type: 'gallows-oak', x: 113, y: 150 },
  { type: 'gallows-oak', x: 113, y: 152 },
  { type: 'gallows-oak', x: 114, y: 151 },
  { type: 'gallows-oak', x: 115, y: 150 },
  { type: 'gallows-oak', x: 115, y: 152 },
  { type: 'gibbet-shoal', x: 29, y: 179 },
  { type: 'gibbet-shoal', x: 29, y: 180 },
  { type: 'gibbet-shoal', x: 30, y: 177 },
  { type: 'gibbet-shoal', x: 29, y: 178 },
  { type: 'gold-rock', x: 503, y: 77 },
  { type: 'gold-rock', x: 503, y: 79 },
  { type: 'gold-rock', x: 504, y: 78 },
  { type: 'gold-rock', x: 505, y: 77 },
  { type: 'heartwood-tree', x: 485, y: 66 },
  { type: 'heartwood-tree', x: 486, y: 67 },
  { type: 'heartwood-tree', x: 486, y: 69 },
  { type: 'heartwood-tree', x: 487, y: 68 },
  { type: 'heartwood-tree', x: 488, y: 67 },
  { type: 'heartwood-tree', x: 488, y: 69 },
  { type: 'iron-rock', x: 524, y: 168 },
  { type: 'iron-rock', x: 525, y: 171 },
  { type: 'iron-rock', x: 527, y: 170 },
  { type: 'iron-rock', x: 525, y: 166 },
  { type: 'iron-rock', x: 521, y: 168 },
  { type: 'iron-rock', x: 524, y: 170 },
  { type: 'iron-rock', x: 521, y: 167 },
  { type: 'iron-rock', x: 523, y: 168 },
  // THE DELVER'S OWN OUTCROP. The pickaxe is sold at Millbrook and the nearest
  // iron was Cragfoot's, 161 steps from the stall. Two of Cragfoot's ten stand
  // here in the meadow below the axe man's trees, the first rung a short walk
  // from the tool, the way the trees are. Two rocks hold one miner at a time;
  // the seam, the coal and the furnace are still at Cragfoot.
  { type: 'iron-rock', x: 387, y: 153 },   // apart, the way stone breaks the turf
  { type: 'iron-rock', x: 390, y: 151 },
  { type: 'ironbark-tree', x: 433, y: 43 },
  { type: 'ironbark-tree', x: 428, y: 42 },
  { type: 'ironbark-tree', x: 435, y: 41 },
  { type: 'ironbark-tree', x: 429, y: 42 },
  { type: 'ironbark-tree', x: 427, y: 43 },
  { type: 'ironbark-tree', x: 421, y: 43 },
  { type: 'quick-rock', x: 95, y: 234 },
  { type: 'quick-rock', x: 96, y: 236 },
  { type: 'quick-rock', x: 94, y: 231 },
  { type: 'quick-rock', x: 94, y: 236 },
  { type: 'quick-rock', x: 97, y: 236 },
  { type: 'quick-rock', x: 96, y: 231 },
  { type: 'quick-rock', x: 98, y: 234 },
  { type: 'quick-rock', x: 93, y: 233 },
  { type: 'quick-rock', x: 100, y: 235 },
  { type: 'quick-rock', x: 91, y: 231 },
  { type: 'quick-rock', x: 95, y: 229 },
  { type: 'quick-rock', x: 97, y: 232 },
  { type: 'quick-rock', x: 100, y: 233 },
  { type: 'quick-rock', x: 90, y: 233 },
  { type: 'mother-lode', x: 117, y: 176 },
  { type: 'mother-lode', x: 117, y: 178 },
  { type: 'mother-lode', x: 118, y: 177 },
  { type: 'mother-lode', x: 119, y: 176 },
  { type: 'mother-lode', x: 119, y: 178 },
  { type: 'oak-tree', x: 244, y: 18 },
  { type: 'oak-tree', x: 245, y: 19 },
  { type: 'oak-tree', x: 245, y: 21 },
  { type: 'oak-tree', x: 246, y: 20 },
  { type: 'oak-tree', x: 247, y: 19 },
  { type: 'oak-tree', x: 247, y: 21 },
  { type: 'tree', x: 254, y: 55 },
  { type: 'tree', x: 253, y: 55 },
  { type: 'tree', x: 258, y: 57 },
  { type: 'tree', x: 253, y: 58 },
  { type: 'tree', x: 254, y: 53 },
  { type: 'tree', x: 256, y: 59 },
  { type: 'tree', x: 259, y: 55 },
  // THE AXE MAN'S OWN STAND. These two stood across the river at 280,140,
  // which in a straight line is the nearest felling to Anchor and on foot is
  // the furthest: 343 steps from where a newcomer arrives and 283 from the
  // stall that sells the hatchet, round the north end of the river. Played
  // as a stranger, buying a hatchet and walking to a tree was six minutes.
  // On the east bank below Millbrook they are 51 steps from the fountain and
  // 24 from the axe man, and the island still has nine felling trees in two
  // stands: the seven in the north-west are the place a woodcutter goes.
  // Set a few paces apart, as two trees grow, not side by side like posts.
  { type: 'tree', x: 380, y: 149 },
  { type: 'tree', x: 383, y: 147 },

  // ---- THE MUCK HEAPS ----
  //
  // §7i. Nitre is scraped off a dung heap, and a dung heap stands where beasts
  // are kept: the Sheepfolds on the chalk, the goblin pound on the
  // Anchor-Oxenford road, and the yards behind Hollybarrow. Worked with
  // FARMING -- the only gatherable on this island that pays a farmer.
  //
  // RESTORED. §7aa's consolidation rewrote this whole table from the built
  // world and dropped every kind it had no cluster rule for, so the seven muck
  // heaps simply vanished -- and with them saltpetre, and with that gunpowder,
  // and with that every shot the handgonne fires. A table rewritten from a
  // derived list loses whatever the derivation did not know to look for.
  { type: 'muck-heap', x: 447, y: 247 },   // the Sheepfolds
  { type: 'muck-heap', x: 447, y: 248 },
  { type: 'muck-heap', x: 444, y: 250 },
  { type: 'muck-heap', x: 248, y: 181 },   // behind the goblin pound
  { type: 'muck-heap', x: 248, y: 183 },
  { type: 'muck-heap', x: 266, y: 128 },   // the Hollybarrow yards
  { type: 'muck-heap', x: 265, y: 130 },


  // §7bu: THE DEEP FISHING MOVED TO WHITING ISLE.
  //
  // It sat in the north-western sea, reachable on foot along the shore, and an
  // island whose only draw is a second-best copy of something is a detour
  // rather than a destination. The master fishing is the isle's whole reason,
  // it is nowhere else, and the only way to it is the boat from Eastmere.
  // Placed HERE after all. The isle pass tried three ways and landed none: the
  // search stopped short of the water, then `put()` silently refused every sea
  // tile because SEA IS NOT FREE, then addNode placed nothing I could find. The
  // seam table demonstrably works -- it has carried these four since v5 -- so
  // they move by changing their coordinates, which is what "moving a tier"
  // should have meant in the first place.
  // REVERTED to the north-western sea, where they have stood since v5.
  //
  // Four attempts to move this tier to Whiting Isle landed none of them: the
  // isle search stopped short of the water; `put()` silently refuses a sea tile
  // because SEA IS NOT FREE; `addNode` placed nothing I could find; and moving
  // the coordinates in this table -- which demonstrably works, it has carried
  // these four for two versions -- produced zero as well, for a reason I did
  // not find before running out of room to look.
  //
  // A tier deleted from the world is far worse than a tier in the wrong place,
  // so it goes back. The isle and its ferries stand and are sound; what the
  // isle is FOR is unfinished, and that is the next thing to do.
  { type: 'deep-fish-spot', x: 122, y: 80 },
  { type: 'deep-fish-spot', x: 123, y: 79 },
  { type: 'deep-fish-spot', x: 124, y: 78 },
  { type: 'deep-fish-spot', x: 125, y: 78 },

]
