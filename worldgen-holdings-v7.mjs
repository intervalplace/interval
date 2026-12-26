// THE HOLDINGS, AND THE LANES THAT REACH THEM.
//
// Measured against the map this island is always compared to (RuneScape,
// 2002, drawn at about the same six pixels to the tile):
//
//                          RuneScape 2002     Tallyholm v7 (before this)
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
// spanning tree with ten leaves. On their map you can leave Falador, fork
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
      '#####~~~',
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
      '~f....f~',
      '~ff..ff~',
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
      '#####~~',
      '#,,q,#~',
      '#,,,,#~',
      '###@#~~',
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
  { name: 'Ashcroft', kind: 'steading', x: 362, y: 146, lane: [[361,149],[360,149],[359,149],[358,149],[357,149],[356,149]] },
  { name: 'Barleyhow', kind: 'fold', x: 329, y: 146, lane: [[329,149],[329,148],[329,147],[329,146],[329,145],[329,144],[329,143],[329,142],[329,141],[329,140],[329,139],[329,138],[330,138],[330,137],[331,137],[331,136],[332,136],[332,135],[333,135]] },
  { name: 'Coldharbour', kind: 'fold', x: 294, y: 154, lane: [[294,157],[294,156],[294,155],[294,154],[294,153],[294,152],[294,151],[294,150],[294,149],[295,149],[295,148],[294,148],[294,149],[294,148]] },
  { name: 'Downend', kind: 'barn', x: 278, y: 151, lane: [[278,154],[278,153],[278,152],[278,151],[278,150],[278,149],[278,148],[278,147],[278,146],[278,145],[279,145],[279,144]] },
  { name: 'Elderfield', kind: 'barn', x: 247, y: 177, lane: [[247,180],[246,180],[246,179],[245,179],[244,179]] },
  { name: 'Fallowlea', kind: 'croft', x: 268, y: 197, lane: [[268,199],[268,198],[268,197],[267,197],[268,197],[268,196],[267,196],[267,195],[267,194],[266,194],[266,193],[265,193],[266,193],[266,192],[265,192],[265,191]] },
  { name: 'Greyfold', kind: 'hamlet', x: 282, y: 185, lane: [[284,185],[283,185],[282,185],[281,185],[280,185],[279,185],[278,185],[277,185],[276,185],[275,185],[274,185],[273,185],[272,185]] },
  { name: 'Hazelrigg', kind: 'steading', x: 393, y: 114, lane: [[392,117],[392,118],[392,119],[391,119],[391,120],[391,121],[390,121],[390,122],[390,123],[389,123],[389,124],[388,124],[388,125],[388,126],[388,127],[387,127],[387,128],[387,129],[386,129],[386,130],[386,131],[386,132],[385,132],[385,133],[385,134],[385,135],[384,135],[384,136],[383,136],[383,137],[382,137],[382,138],[382,139],[382,140],[381,140],[381,141],[381,142],[381,143],[380,143],[380,144],[380,145],[379,145],[379,146],[379,147],[378,147],[378,148],[377,148],[377,149],[377,150],[377,151],[376,151],[376,152],[376,153],[375,153],[375,154],[374,154],[374,155],[373,155],[373,156],[373,157],[373,158],[372,158],[372,159],[371,159],[370,159],[369,159],[369,160]] },
  { name: 'Ingleby', kind: 'croft', x: 325, y: 107, lane: [[325,109],[326,109],[326,110],[327,110],[328,110],[329,110],[329,111],[330,111],[331,111],[331,110],[332,110],[332,109]] },
  { name: 'Kettlewell', kind: 'croft', x: 326, y: 93, lane: [[326,95],[325,95],[324,95],[323,95],[323,96]] },
  { name: 'Lambfold', kind: 'croft', x: 317, y: 78, lane: [[317,80],[316,80],[315,80],[314,80],[314,81],[313,81],[313,82],[313,83],[312,83],[311,83],[311,84]] },
  { name: 'Marlpit', kind: 'burner', x: 284, y: 68, lane: [[284,68],[285,68],[286,68],[287,68],[288,68],[289,68]] },
  { name: 'Netherby', kind: 'steading', x: 291, y: 53, lane: [[290,56],[290,57],[289,57],[289,58]] },
  { name: 'Oatlands', kind: 'barn', x: 394, y: 139, lane: [[394,142],[395,142],[396,142],[397,142],[398,142],[398,143],[399,143],[399,144],[400,144],[400,145],[401,145],[402,145],[402,146],[403,146],[404,146],[404,147],[405,147],[405,148],[406,148],[406,149],[407,149],[408,149],[408,150],[409,150],[410,150],[410,151],[411,151],[412,151],[412,152],[413,152],[414,152],[414,153]] },
  { name: 'Pikestaff', kind: 'steading', x: 408, y: 144, lane: [[407,147],[407,146],[407,145],[407,144],[407,143],[407,142],[407,141],[408,141],[408,140],[408,139],[408,138],[407,138],[407,139],[407,138],[406,138],[406,137],[405,137],[405,136],[404,136],[403,136]] },
  { name: 'Quarrenden', kind: 'fold', x: 440, y: 128, lane: [[440,131],[440,130],[440,129],[440,128],[440,127],[440,126],[440,125],[440,124]] },
  { name: 'Rushmere', kind: 'croft', x: 466, y: 131, lane: [[466,133],[465,133],[465,134],[465,133],[465,134],[464,134],[464,135],[463,135],[463,134]] },
  { name: 'Sallowmead', kind: 'fold', x: 497, y: 144, lane: [[497,147],[497,146],[497,145],[497,144],[497,143],[497,142],[497,141],[497,140]] },
  { name: 'Thistlewaite', kind: 'croft', x: 520, y: 151, lane: [[520,153],[519,153],[520,153],[520,154],[519,154],[520,154],[520,155],[519,155],[519,156]] },
  { name: 'Underhow', kind: 'hamlet', x: 374, y: 197, lane: [[376,197],[376,198],[376,199],[376,200],[376,201],[375,201],[375,200],[375,201],[374,201]] },
  { name: 'Vetchfield', kind: 'steading', x: 398, y: 207, lane: [[397,210],[397,211],[397,212],[398,212],[398,211]] },
  { name: 'Wainscot', kind: 'croft', x: 444, y: 207, lane: [[444,209],[444,210],[445,210],[445,211],[444,211],[443,211],[443,212],[443,211],[443,212],[442,212],[441,212],[441,213],[440,213],[440,214],[439,214],[439,215],[438,215],[438,216],[437,216],[437,217],[436,217],[437,217],[437,218]] },
  { name: 'Yarrowlea', kind: 'croft', x: 434, y: 229, lane: [[434,231],[435,231],[435,230]] },
  { name: 'Threapland', kind: 'croft', x: 438, y: 244, lane: [[438,246],[439,246],[440,246],[441,246],[442,246],[442,247],[443,247],[444,247],[445,247],[445,246],[446,246],[446,245],[447,245],[447,244],[447,243],[448,243],[448,242],[448,241],[449,241],[448,241],[449,241],[449,240],[450,240],[449,240],[449,239]] },
  { name: 'Brackenside', kind: 'steading', x: 465, y: 246, lane: [[464,249],[463,249],[462,249],[461,249],[461,248],[460,248],[459,248],[458,248],[457,248],[457,247]] },
  { name: 'Clayhanger', kind: 'fold', x: 299, y: 200, lane: [[299,203],[300,203],[301,203],[302,203],[303,203],[304,203],[305,203],[306,203],[306,204],[307,204],[308,204],[309,204],[310,204],[311,204],[312,204],[313,204],[314,204],[313,204],[313,203],[314,203],[314,202]] },
  { name: 'Dowsett', kind: 'barn', x: 320, y: 211, lane: [[320,214],[319,214],[318,214],[317,214],[317,213],[316,213],[316,212],[317,212],[317,211]] },
  { name: 'Eastcote', kind: 'barn', x: 308, y: 249, lane: [[308,252],[308,251],[309,251],[310,251],[310,250],[311,250],[311,249],[312,249],[313,249],[314,249],[314,248],[314,247],[315,247],[315,246],[316,246],[317,246],[316,246],[316,245],[317,245],[318,245],[318,244],[319,244]] },
  { name: 'Fernilee', kind: 'barn', x: 330, y: 250, lane: [[330,253],[329,253],[329,252],[328,252],[327,252],[328,252]] },
  { name: 'Gorsemoor', kind: 'barn', x: 328, y: 267, lane: [[328,270],[329,270],[330,270],[331,270],[331,269],[332,269],[331,269],[331,268],[332,268],[332,267]] },
  { name: 'Haverbrack', kind: 'barn', x: 421, y: 257, lane: [[421,260],[421,259],[421,258],[421,257],[421,256],[421,255],[421,254],[421,253],[421,252]] },
  { name: 'Iveson', kind: 'barn', x: 407, y: 241, lane: [[407,244],[407,245],[407,246],[407,247],[407,248],[407,249],[406,249],[406,250],[406,251],[406,252],[407,252],[408,252],[408,253],[409,253],[409,252]] },
  { name: 'Longcroft', kind: 'croft', x: 400, y: 264, lane: [[400,266],[400,265],[400,264],[399,264],[399,263],[398,263],[399,263],[399,262],[398,262]] },
  { name: 'Mickleden', kind: 'steading', x: 399, y: 279, lane: [[398,282],[397,282],[396,282],[397,282],[397,281],[396,281],[395,281],[395,280],[394,280],[395,280],[395,279],[394,279],[394,278],[393,278],[393,277],[392,277],[392,278],[393,278],[393,277],[392,277],[392,276],[391,276],[391,275],[390,275],[391,275],[391,274],[390,274],[389,274],[389,273],[388,273]] },
  { name: 'Nettlebed', kind: 'fold', x: 376, y: 284, lane: [[376,287],[376,286],[376,285],[376,284],[376,283],[376,282],[376,281],[376,280]] },
  { name: 'Ollerton', kind: 'steading', x: 359, y: 272, lane: [[358,275],[357,275],[357,276],[356,276],[356,277],[356,278],[356,279],[355,279],[355,280],[354,280],[354,281],[353,281],[353,282],[353,283],[352,283],[352,284]] },
  { name: 'Appleyard', kind: 'croft', x: 520, y: 184, lane: [[520,186],[521,186],[522,186],[522,187],[523,187],[524,187],[525,187],[525,188],[526,188],[527,188],[528,188],[528,189],[529,189],[530,189],[531,189],[532,189],[532,190],[533,190],[534,190],[535,190],[535,191],[535,190]] },
  { name: 'Beckfoot', kind: 'hamlet', x: 521, y: 209, lane: [[523,209],[523,210],[523,211],[523,212],[523,213],[522,213],[522,212],[522,213],[521,213]] },
  { name: 'Carlinghow', kind: 'fold', x: 512, y: 224, lane: [[512,227],[512,226],[512,225],[512,224],[512,223],[512,222],[512,221],[511,221],[511,220],[511,221],[511,220],[510,220],[510,219],[509,219]] },
  { name: 'Dykehead', kind: 'steading', x: 494, y: 225, lane: [[493,228],[494,228],[495,228],[495,227],[496,227],[497,227],[497,228]] },
  { name: 'Esholt', kind: 'croft', x: 490, y: 242, lane: [[490,244],[490,243],[490,242],[490,241],[490,240],[490,239],[490,238]] },
  { name: 'Flaxhill', kind: 'steading', x: 192, y: 225, lane: [[191,228],[192,228],[192,229],[193,229],[193,230],[194,230],[194,231],[195,231],[195,232],[196,232],[197,232],[197,233],[197,234],[198,234],[198,235],[199,235],[200,235],[200,236],[200,237],[201,237],[201,238],[202,238],[203,238],[203,239],[203,240],[204,240],[205,240],[205,241],[206,241],[206,242],[207,242],[207,243],[208,243],[208,244],[209,244],[209,245],[210,245],[210,246],[211,246],[211,247]] },
  { name: 'Garthwaite', kind: 'steading', x: 193, y: 235, lane: [[192,238],[192,237],[192,236],[193,236],[193,235],[194,235],[194,234],[195,234],[195,233],[196,233],[196,232],[197,232],[197,231],[198,231]] },
  { name: 'Hollinhead', kind: 'croft', x: 201, y: 174, lane: [[201,176],[201,177],[201,178],[201,179],[200,179],[200,180],[199,180],[199,181],[198,181],[198,182],[198,183],[198,184],[198,185],[197,185],[197,186],[196,186],[196,187],[195,187],[195,188],[195,189],[195,190],[194,190],[194,191],[193,191],[193,192]] },
  { name: 'Ivegill', kind: 'croft', x: 187, y: 180, lane: [[187,182],[187,181],[187,180],[187,179],[187,178],[187,177],[187,176],[187,175],[186,175],[186,174],[186,173],[187,173],[187,172],[188,172],[188,173]] },
  { name: 'Keldbeck', kind: 'fold', x: 206, y: 151, lane: [[206,154],[207,154],[208,154],[209,154],[209,153],[209,154]] },
  { name: 'Lathgarth', kind: 'fold', x: 179, y: 160, lane: [[179,163],[178,163],[178,164],[178,165],[177,165],[177,166],[178,166],[178,167],[177,167],[177,168]] },
  { name: 'Mossburn', kind: 'fold', x: 233, y: 113, lane: [[233,116],[234,116],[235,116],[235,117],[236,117],[237,117],[238,117],[238,118],[239,118],[240,118],[241,118],[241,119],[242,119],[243,119],[244,119]] },
  { name: 'Nabend', kind: 'steading', x: 231, y: 109, lane: [[230,112],[231,112],[232,112],[233,112],[234,112],[234,111],[234,110],[235,110],[235,109],[236,109],[236,108],[237,108],[237,107],[238,107],[238,106],[239,106],[239,105],[240,105],[241,105],[241,104],[241,103],[242,103]] },
  { name: 'Owlerton', kind: 'steading', x: 364, y: 42, lane: [[363,45],[363,46],[363,47],[364,47]] },
  { name: 'Pinfold', kind: 'croft', x: 386, y: 53, lane: [[386,55],[386,54],[386,53],[387,53],[386,53],[386,52],[387,52],[387,53],[387,52],[388,52],[388,51],[389,51],[388,51],[388,50],[389,50]] },
  { name: 'Quernmore', kind: 'croft', x: 401, y: 60, lane: [[401,62],[401,61],[401,60],[401,59],[401,58],[401,57],[401,56]] },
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
