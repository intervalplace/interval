// THE HOLDINGS, AND THE LANES THAT REACH THEM.
//
// Measured against the map this island is always compared to (an older
// game's, drawn at about the same six pixels to the tile):
//
//                          that map           Tallyholm v7 (before this)
//   road / track / wall        11.6%                1.8%
//   buildings                   8.5%                1.2%
//   ploughed field              2.3%                0.06%
//   ANYTHING BUILT             22.4%                6.4%
//   separate built clumps        272                  73
//   median clump                ~a cottage        20 tiles
//
// Nearly a quarter of their land has something on it and six per cent of ours
// did. But the interesting number is the last two: they have four times as
// many built things and each one is SMALLER. A few big towns and then nothing
// is what an unpopulated map looks like. What they have between the towns is
// hamlets, single farmhouses, huts at a fork in the road.
//
// And the six-fold road gap is not because their roads are wider. It is
// topology. Every road on Tallyholm ran from a town to a town -- a minimum
// spanning tree with ten leaves. On their map you can leave a city, fork
// three times, and arrive at one hut. A road that ends at somebody's door
// implies a person who is not on the map, and that implication is most of what
// makes a country feel lived in.
//
// So: LANES. Short tracks off the routed roads, each ending at a holding, each
// holding with its fields round it.
//
// Is this not the wallpaper problem again (see the note in worldgen-places-v7
// about eight rotating kinds)? No, and the distinction is worth keeping
// straight. A shrine, a gibbet, a stone circle each read as SOMEWHERE, so nine
// of them scattered at random makes none of them anywhere. A farmhouse reads
// as SOMEBODY, and a country is supposed to have many of those. Nobody looks
// at the fourth farm and wonders what it means; they look at it and think
// people live here. That is the whole job.
//
// The drawings are small on purpose. A holding is one family's, not a hamlet:
// four walls, a door onto the lane, a hearth, a bed, and a yard.

//   #  wall        ,  floor (an interior; registered in loneRooms)
//   f  fence       ^  hedge        p  plot (ploughed)
//   h  hearth      d  bed          e  table      q  barrel      v  shelf
//   T  tree        .  yard: reserved open ground
//   ~  nothing -- leave the country alone
//   @  where the lane meets the door (never built on)

export const HOLDINGS = [
  // a croft: one room and a kitchen garden
  {
    tag: 'croft', weight: 4,
    rows: [
      '~p.p~~',
      '~p.p~~',
      '~####~',
      '~#,h#~',
      '~#d,#~',
      '~##@#~',
    ],
  },
  // a longhouse with a yard and a byre
  {
    tag: 'steading', weight: 3,
    rows: [
      'p.p.~~~~',
      'p.p.~ff~',
      '~~~~~ff~',
      '######~~',
      '#,,,h#~~',
      '#d,,,#~~',
      '###@##~~',
    ],
  },
  // two cottages sharing a yard: the beginning of a hamlet
  {
    tag: 'hamlet', weight: 2,
    rows: [
      '~####~~####~',
      '~#,h#~~#h,#~',
      '~#d,#~~#,d#~',
      '~##@#~~#@##~',
      '~~..~~~~..~~',
      'p.........p.',
      'p.........p.',
    ],
  },
  // a shepherd's fold, up on the grass
  {
    tag: 'fold', weight: 2,
    rows: [
      '~ffffff~',
      '~f....f~',
      '~.....f~',
      '~ffffff~',
      '~~####~~',
      '~~#,h#~~',
      '~~##@#~~',
    ],
  },
  // a barn on its own: no one lives here, the harvest does
  {
    tag: 'barn', weight: 2,
    rows: [
      'p.p.p.~',
      'p.p.p.~',
      '~~~~~~~',
      '######~',
      '#,,q,#~',
      '#,,,,#~',
      '###@##~',
    ],
  },
  // a charcoal burner's clearing in the wood
  {
    tag: 'burner', weight: 2, wood: true,
    rows: [
      '~T~~~T~',
      '~~###~~',
      '~~#,#~~',
      '~~#@#~~',
      '~~~.~~~',
      '~T~~~T~',
    ],
  },
]

// FIFTY-TWO NAMES FOR FIFTY-TWO FARMS, AND IT HELD THIRTY-SIX.
//
// The placer took a name per holding by index and the index ran off the end of
// this table, so the last sixteen seats wrapped back to the start of it. The
// island was founded with two Coldharbours, two Hazelriggs and two of twelve
// others, ninety tiles apart at the closest, each with its own post at its own
// gate naming it.
//
// A name is the one thing a place has that tells you it is not the other one.
// Two farms with one name is the exact signature of a world that was generated
// rather than written, and it was readable from the road: walk north from
// Millbrook, read "Marlpit", walk a hundred tiles and read "Marlpit" again.
//
// Nothing counted it because nothing compares two signs that are not on the
// same road. The duplicate-milestone guard (SPEC §7ed-ii) refuses a stone that
// repeats one within a league and these were further apart than that; what
// found them was asking the finished island for every pair of posts anywhere
// that say the same words, which is now a test.
//
// So: sixteen more names, in the same register and continuing the letters, and
// this table must stay at least as long as the seats below it.
export const HOLDING_NAMES = [
  'Ashcroft', 'Barleyhow', 'Coldharbour', 'Downend', 'Elderfield', 'Fallowlea',
  'Greyfold', 'Hazelrigg', 'Ingleby', 'Kettlewell', 'Lambfold', 'Marlpit',
  'Netherby', 'Oatlands', 'Pikestaff', 'Quarrenden', 'Rushmere', 'Sallowmead',
  'Thistlewaite', 'Underhow', 'Vetchfield', 'Wainscot', 'Yarrowlea', 'Threapland',
  'Brackenside', 'Clayhanger', 'Dowsett', 'Eastcote', 'Fernilee', 'Gorsemoor',
  'Haverbrack', 'Iveson', 'Longcroft', 'Mickleden', 'Nettlebed', 'Ollerton',
  'Appleyard', 'Beckfoot', 'Carlinghow', 'Dykehead', 'Esholt', 'Flaxhill',
  'Garthwaite', 'Hollinhead', 'Ivegill', 'Keldbeck', 'Lathgarth', 'Mossburn',
  'Nabend', 'Owlerton', 'Pinfold', 'Quernmore',
]

// ---------------------------------------------------------------------------
// WHERE EACH ONE STANDS
// ---------------------------------------------------------------------------
// Baked, not searched. These fifty-two seats were produced once by the placer
// described above, on the frozen island (see TALLYHOLM_SEED), and then written
// down -- so that from here on they are EDITED rather than re-derived. Move a
// farm by changing two numbers and its lane follows; the founding will tell
// you if you have put it in a river.
//
// This is the whole argument for baking rather than hand-typing from scratch:
// every check this island has been put through -- clearance from towns and
// places, reachability of every drawn interior, no stall outside a wall, no
// field in a pond -- was passing when these numbers were taken, so they start
// correct and stay correct while a person moves them one at a time.
//
//   name   what the board at the end of the lane says
//   kind   which drawing above stands here
//   x, y   the CENTRE of the drawing
//   lane   the track from the door back to the road, tile by tile
export const HOLDING_SEATS = [
  { name: 'Ashcroft', kind: 'steading', x: 362, y: 158, lane: [[361,161],[361,162],[361,163]] },
  { name: 'Barleyhow', kind: 'fold', x: 329, y: 146, lane: [[329,149],[329,150],[329,151],[330,151],[331,151],[332,151]] },
  { name: 'Coldharbour', kind: 'fold', x: 292, y: 155, lane: [[292,158],[292,159],[292,160],[291,160],[290,160],[289,160],[288,160],[287,160],[286,160],[286,159],[286,158],[285,158]] },
  { name: 'Downend', kind: 'barn', x: 278, y: 151, lane: [[278,154],[278,155],[278,156],[278,157],[278,158],[278,159],[278,160],[278,161]] },
  { name: 'Elderfield', kind: 'barn', x: 249, y: 184, lane: [[249,187],[249,188],[249,189],[249,190],[249,191]] },
  { name: 'Fallowlea', kind: 'croft', x: 268, y: 197, lane: [[268,199],[268,200],[268,201],[267,201],[266,201],[265,201],[264,201],[263,201],[262,201],[261,201],[260,201],[259,201],[258,201]] },
  { name: 'Greyfold', kind: 'hamlet', x: 282, y: 185, lane: [[284,185],[284,186],[284,187],[283,187],[282,187],[281,187],[281,186],[281,185],[281,184],[281,183],[281,182],[281,181],[280,181],[279,181],[279,180],[279,179],[279,178],[279,177],[279,176],[279,175],[279,174],[279,173],[279,172],[279,171],[279,170],[279,169],[279,168],[279,167],[279,166],[279,165],[278,165],[277,165]] },
  { name: 'Hazelrigg', kind: 'steading', x: 397, y: 120, lane: [[396,123],[396,124],[395,124],[394,124],[393,124],[392,124],[391,124],[391,123],[390,123],[389,123],[388,123],[387,123],[386,123]] },
  { name: 'Ingleby', kind: 'croft', x: 325, y: 107, lane: [[325,109],[325,110],[325,111],[324,111],[323,111],[322,111],[321,111],[320,111],[319,111],[319,110],[319,109],[319,108],[319,107],[319,106],[319,105],[318,105],[317,105],[317,104],[317,103],[316,103],[315,103],[315,102],[315,101],[314,101],[313,101],[313,100],[313,99],[312,99],[311,99],[310,99],[309,99],[308,99],[308,98],[308,97],[307,97],[306,97],[306,96],[306,95],[306,94],[306,93],[306,92],[306,91],[306,90],[305,90],[304,90],[304,89],[304,88],[303,88],[302,88],[302,87],[302,86],[301,86],[300,86],[299,86],[298,86],[297,86],[297,85],[297,84],[297,83],[297,82],[297,81],[297,80],[296,80],[295,80],[295,79],[295,78],[294,78],[293,78],[293,77],[293,76],[293,75],[293,74],[293,73],[293,72],[293,71]] },
  { name: 'Kettlewell', kind: 'croft', x: 326, y: 93, lane: [[326,95],[326,96],[326,97],[325,97],[324,97],[323,97],[322,97],[321,97],[321,96],[321,95],[321,94],[321,93],[321,92],[321,91],[321,90],[320,90],[319,90],[319,89],[319,88],[318,88],[317,88],[317,87],[317,86],[316,86],[315,86],[315,85],[315,84],[315,83],[315,82]] },
  { name: 'Lambfold', kind: 'croft', x: 317, y: 78, lane: [[317,80],[317,81],[316,81],[315,81],[314,81],[313,81],[312,81],[311,81],[310,81],[310,80],[310,79],[310,78],[310,77],[310,76],[310,75],[310,74],[310,73],[310,72],[310,71],[310,70],[310,69],[310,68],[310,67],[309,67],[309,66]] },
  { name: 'Marlpit', kind: 'burner', x: 284, y: 68, lane: [[284,68],[284,69],[285,69],[286,69],[287,69],[288,69],[289,69],[290,69],[291,69]] },
  { name: 'Netherby', kind: 'steading', x: 284, y: 60, lane: [[283,63],[283,64],[284,64],[285,64],[286,64],[287,64],[288,64],[289,64],[290,64]] },
  { name: 'Oatlands', kind: 'barn', x: 407, y: 138, lane: [[407,141],[407,142],[407,143],[408,143],[409,143]] },
  { name: 'Pikestaff', kind: 'steading', x: 420, y: 140, lane: [[419,143],[419,144],[419,145],[418,145],[417,145],[416,145],[415,145],[414,145],[413,145],[412,145]] },
  { name: 'Quarrenden', kind: 'fold', x: 440, y: 128, lane: [[440,131],[440,132],[440,133],[440,134],[440,135],[440,136],[440,137],[440,138]] },
  { name: 'Rushmere', kind: 'croft', x: 466, y: 131, lane: [[466,133],[466,134],[466,135],[465,135],[464,135],[463,135],[462,135],[461,135],[460,135],[459,135],[458,135],[457,135],[456,135],[455,135],[454,135],[453,135],[452,135],[451,135],[450,135],[449,135],[448,135],[447,135],[446,135],[445,135],[444,135],[443,135],[442,135],[441,135]] },
  { name: 'Sallowmead', kind: 'fold', x: 497, y: 144, lane: [[497,147],[497,148],[497,149],[497,150],[497,151],[497,152],[497,153],[497,154],[497,155],[497,156],[497,157],[497,158],[497,159],[497,160],[497,161],[497,162],[497,163],[497,164],[497,165],[497,166],[497,167],[497,168],[497,169],[497,170],[497,171],[497,172]] },
  { name: 'Thistlewaite', kind: 'croft', x: 520, y: 151, lane: [[520,153],[520,154],[520,155],[521,155],[522,155],[523,155],[524,155],[525,155],[526,155],[527,155]] },
  { name: 'Underhow', kind: 'hamlet', x: 390, y: 223, lane: [[387,223],[387,224],[386,224],[385,224],[384,224],[383,224],[383,223],[383,222],[382,222],[381,222],[381,221],[381,220]] },
  { name: 'Vetchfield', kind: 'steading', x: 398, y: 207, lane: [[397,210],[397,211],[397,212],[397,213],[397,214],[397,215],[397,216],[397,217]] },
  { name: 'Wainscot', kind: 'croft', x: 444, y: 207, lane: [[444,209],[444,210],[444,211],[444,212],[444,213],[444,214],[444,215],[444,216],[444,217],[444,218],[444,219]] },
  { name: 'Yarrowlea', kind: 'croft', x: 428, y: 233, lane: [[428,235],[428,236],[427,236],[426,236],[425,236],[424,236],[423,236],[422,236],[422,235]] },
  { name: 'Threapland', kind: 'croft', x: 445, y: 237, lane: [[445,239],[445,240],[444,240],[443,240],[442,240]] },
  { name: 'Brackenside', kind: 'steading', x: 477, y: 239, lane: [[476,242],[476,243],[475,243],[474,243],[473,243],[472,243],[472,242],[471,242],[471,241],[471,240],[471,239],[471,238],[471,237],[471,236]] },
  { name: 'Clayhanger', kind: 'fold', x: 275, y: 176, lane: [[275,179],[275,180],[276,180],[277,180],[278,180]] },
  { name: 'Dowsett', kind: 'barn', x: 325, y: 212, lane: [[325,216]] },
  { name: 'Eastcote', kind: 'barn', x: 304, y: 247, lane: [[304,250],[304,251],[304,252],[303,252],[302,252],[302,253],[302,254],[301,254],[300,254],[299,254],[298,254],[297,254],[297,255]] },
  { name: 'Fernilee', kind: 'barn', x: 330, y: 250, lane: [[330,253],[330,254],[330,255],[330,256],[329,256],[328,256]] },
  { name: 'Gorsemoor', kind: 'barn', x: 328, y: 267, lane: [[328,270],[328,271],[328,272],[329,272],[330,272],[331,272]] },
  { name: 'Haverbrack', kind: 'barn', x: 421, y: 257, lane: [[421,260],[421,261],[421,262],[420,262],[419,262],[418,262],[417,262],[416,262],[415,262],[414,262],[413,262],[412,262],[411,262],[410,262],[409,262],[408,262],[408,261],[408,260],[407,260],[406,260],[405,260],[404,260],[403,260],[403,259],[403,258],[402,258],[402,257],[402,256],[401,256]] },
  { name: 'Iveson', kind: 'barn', x: 407, y: 241, lane: [[407,244],[407,245],[407,246],[407,247]] },
  { name: 'Longcroft', kind: 'croft', x: 400, y: 264, lane: [[400,266],[400,267],[400,268],[401,268],[402,268],[403,268],[403,267],[403,266],[403,265],[403,264],[403,263],[403,262],[403,261]] },
  { name: 'Mickleden', kind: 'steading', x: 399, y: 279, lane: [[398,282],[398,283],[398,284],[399,284],[400,284],[401,284],[402,284],[403,284],[403,283],[403,282],[403,281],[403,280],[403,279],[403,278],[403,277],[403,276],[403,275],[403,274],[403,273],[403,272],[403,271],[403,270],[403,269]] },
  { name: 'Nettlebed', kind: 'fold', x: 378, y: 287, lane: [[378,290],[378,291],[378,292],[377,292],[376,292],[375,292],[374,292],[373,292],[373,291],[373,290],[372,290],[371,290],[371,289],[371,288],[371,287],[371,286],[371,285],[371,284],[371,283],[370,283],[369,283],[368,283],[367,283],[366,283],[365,283],[365,282]] },
  { name: 'Ollerton', kind: 'steading', x: 359, y: 269, lane: [[358,272],[358,273],[358,274],[357,274],[356,274],[356,275],[356,276],[355,276],[354,276],[354,277],[354,278],[353,278],[352,278]] },
  { name: 'Appleyard', kind: 'croft', x: 524, y: 187, lane: [[524,189],[524,190],[525,190],[526,190],[527,190],[527,189],[527,188],[527,187],[527,186],[527,185]] },
  { name: 'Beckfoot', kind: 'hamlet', x: 521, y: 209, lane: [[523,209],[523,210],[524,210],[525,210],[526,210],[527,210],[527,209],[527,208],[527,207],[527,206],[527,205],[527,204],[527,203],[527,202],[527,201],[527,200],[527,199],[527,198],[527,197],[527,196],[527,195],[527,194],[527,193],[527,192],[527,191]] },
  { name: 'Carlinghow', kind: 'fold', x: 512, y: 224, lane: [[512,227],[512,228],[513,228],[514,228],[515,228],[516,228],[516,227],[516,226],[517,226],[518,226],[518,225],[518,224],[518,223],[519,223],[520,223],[520,222],[520,221],[521,221],[522,221],[522,220],[522,219],[522,218],[522,217],[522,216],[522,215],[522,214],[523,214],[523,213],[523,212],[523,211]] },
  { name: 'Dykehead', kind: 'steading', x: 494, y: 225, lane: [[493,228],[493,229],[493,230],[492,230],[491,230],[490,230],[489,230],[488,230],[487,230],[486,230],[485,230],[484,230],[483,230],[482,230],[482,229],[482,228],[481,228],[481,227],[480,227]] },
  { name: 'Esholt', kind: 'croft', x: 490, y: 242, lane: [[490,244],[490,245],[490,246],[489,246],[488,246],[487,246],[486,246],[485,246],[484,246],[483,246],[482,246],[482,245],[482,244],[481,244],[480,244],[479,244],[478,244],[477,244],[476,244]] },
  // these two stood on the Oxenford's own ends, and the house closed the north one
  { name: 'Flaxhill', kind: 'steading', x: 182, y: 221, lane: [[181,224],[181,225],[182,225],[183,225],[183,226],[184,226],[185,226],[186,226],[187,226],[188,226],[189,226],[190,226],[191,226],[192,226]] },
  { name: 'Garthwaite', kind: 'steading', x: 184, y: 235, lane: [[183,238],[183,239],[183,240],[184,240],[185,240],[186,240],[187,240],[188,240],[189,240],[190,240],[191,240]] },
  { name: 'Hollinhead', kind: 'croft', x: 203, y: 171, lane: [[203,173],[203,174]] },
  { name: 'Ivegill', kind: 'croft', x: 187, y: 180, lane: [[187,182],[187,183],[188,183],[189,183],[190,183],[190,182],[190,181],[190,180],[190,179],[190,178],[190,177],[190,176],[190,175],[190,174],[190,173]] },
  { name: 'Keldbeck', kind: 'fold', x: 201, y: 151, lane: [[201,154],[201,155],[201,156],[201,157],[201,158],[200,158],[199,158],[199,159],[199,160],[199,161],[199,162],[199,163],[199,164],[199,165],[199,166],[199,167],[199,168],[199,169],[199,170],[199,171],[199,172],[199,173]] },
  { name: 'Lathgarth', kind: 'fold', x: 179, y: 160, lane: [[179,163],[179,164],[179,165],[179,166]] },
  { name: 'Mossburn', kind: 'fold', x: 227, y: 113, lane: [[227,116],[227,117]] },
  { name: 'Nabend', kind: 'steading', x: 209, y: 89, lane: [[208,92],[208,93],[209,93],[210,93],[211,93],[212,93],[213,93],[214,93],[215,93],[216,93],[217,93],[217,94],[218,94],[218,95],[219,95],[219,96],[220,96]] },
  { name: 'Owlerton', kind: 'steading', x: 364, y: 42, lane: [[363,45],[363,46],[363,47],[363,48],[363,49],[363,50],[363,51],[363,52],[363,53],[363,54],[363,55],[363,56],[363,57],[363,58]] },
  { name: 'Pinfold', kind: 'croft', x: 386, y: 53, lane: [[386,55],[386,56],[386,57],[386,58],[386,59],[387,59],[388,59],[388,60],[388,61]] },
  { name: 'Quernmore', kind: 'croft', x: 401, y: 60, lane: [[401,62],[401,63],[401,64],[400,64],[400,65],[400,66],[399,66],[398,66],[398,67],[398,68]] },
]

// ---------------------------------------------------------------------------
// AND NO TWO FARMS SHARE A NAME, CHECKED HERE RATHER THAN HOPED FOR
// ---------------------------------------------------------------------------
// This is the guard that was missing when the name table was shorter than the
// seat table. It runs at import, on frozen data, so it either passes for ever
// or it fails the moment somebody adds a seat without a name for it -- which
// is the only moment anybody could act on it.
//
// It throws rather than warns. A founding that stands up two Coldharbours is a
// world with a fault baked into its geography hash, and the only cure for that
// is a refounding; refusing to build it costs an error message.
{
  const seen = new Map()
  const dup = []
  for (const s of HOLDING_SEATS) {
    if (seen.has(s.name)) dup.push(s.name + ' at ' + s.x + ',' + s.y
      + ' and at ' + seen.get(s.name))
    else seen.set(s.name, s.x + ',' + s.y)
  }
  if (dup.length) throw new Error(
    'two holdings cannot carry one name, and ' + dup.length + ' do:\n  ' + dup.join('\n  '))
  const off = HOLDING_SEATS.map((s) => s.name).filter((n) => !HOLDING_NAMES.includes(n))
  if (off.length) throw new Error(
    'these holdings are named off the roster: ' + off.join(', ')
    + ' (HOLDING_NAMES is the list of names this island uses)')
}
