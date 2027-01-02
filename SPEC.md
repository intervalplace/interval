# Interval: Protocol Specification v1.05 ("The Constitution")

A decentralized, deterministic MMO protocol. The rules in this document
**are** the game. Any client that implements this spec exactly is a valid
window into the shared world. State disagreements mean one party broke the
rules and is ignored by the network.

The world advances in fixed intervals, ticks, and everything that ever
happens, happens on one.

## 0-i. How to read this document

**This constitution accretes.** It is written as a record, not as a
manual: a section that says a thing was tried, went wrong and was
changed is telling the truth about how this world came to be, and the
history is not decoration. Two consequences follow, and an implementer
needs both.

**Where a section names a skill that no longer exists, read the one
that replaced it.** Eighteen skills became nine (§5m). Earlier sections
were written when the old names were current and are left standing,
because rewriting them would falsify the record of what was decided and
when.

| written as | read as |
|---|---|
| woodcutting, firemaking, fletching | `woodcraft` |
| mining, smithing | `earthcraft` |
| fishing, cooking | `shorecraft` |
| farming, brewing | `hearthcraft` |
| attack, strength, defence, hitpoints | `prowess` |
| prayer | `mourning` |
| ranged | `marksmanship` |
| magic | `sorcery` |
| exploration, hauling | `wayfaring` |

Three warnings, because the words are reused:

- **A mob's `atk` and `def` are not skills** and did not merge. Where a
  bestiary line reads `goblin: attack 1, defence 1`, it means exactly
  that and always did.
- **`quick-stone`, `quick-rock` and magic doors are materials and
  places**, not the skill. Only the SKILL became `sorcery`.
- **`player.brewing` is the batch in the pot** (§5l), not a level.

**A VERB IS NOT TRANSLATED, IT IS RENAMED.** The rule above covers the names of
skills and materials, which are words in the prose: an old one can stand where
it was written because a reader has the table. A VERB is not a word, it is the
`type` on a signed input, and an implementation built from a section naming the
wrong one sends something every node refuses. So where a verb has been renamed,
this document is rewritten rather than translated: the burst is `gambit`
everywhere, and was `special`; the bank verbs are `deposit` and `withdraw`;
`sell` is repealed (§6l) and nothing replaces it.

`spec-conformance.mjs` checks the engine's own list against this document, so a
verb named here that the engine will not accept fails before anybody builds it.

**Where a section describes a mechanic that was later repealed, the
later section governs.** The repeals that matter most, because they are
the ones an implementer would otherwise build:

| repealed | by | what is true now |
|---|---|---|
| armour soaking damage | §6ap / §6i | armour enters the ROLL; soak is zero everywhere |
| attack, strength and defence as separate ladders | §5j | one `prowess`; a blow is paid once |
| hitpoints as a skill | §5j | the frame is flat at sixty-four, shaped only by a calling |
| the bronze tier | §5m-era smithing | iron, steel, quick, great and gold; no `bronze-*` item exists |
| the star tier | §6ae | the same metal, called **quick**: `quick-stone` out of a `quick-rock`, smelted to `quick-ingot`. No `star-*` or `magic-*` item exists |
| `style` routing experience | §5s, §65b | there are no stances; every blow lands as `even` did |
| the Brand | §65c | nothing comes home from the Wilds, for anybody; striking first marks nobody |
| burying bones in any field | §65e | bones are laid to rest beside an ossuary |
| a derived calling | §5k | a calling is SWORN, and the seventeen are listed there |
| mastery at ninety-nine | §4b | mastery is **one hundred** |
| the unsworn generalist as a main | §5k | nothing unsworn passes fifty; depth is what swearing buys |
| swearing at level thirty | §5k | **fifty**, thirty was six minutes of chopping |
| mastery in every trade | §5k | one, ever: your own has no ceiling, the other eight stop at seventy |
| a calling as a bonus you may decline | §5k | a ceiling applies whether or not you swear |
| the hood as the generalist's peer to the cape | §6ax | the generalist is abolished; the hood is 600, every trade to its ceiling |
| standing as the generalists' board | §7dk | 560 of it is constant once sworn; it is a slow reading of one trade |

**The constitution is three documents, and the rules hash covers all
three in order.** `SPEC.md` is the settled law. `LIFTED.md` holds rules
relocated from the engine's own comments that have not yet been read
back against the code; they are binding and marked `[LIFTED]` until
someone checks them. `HISTORY.md` holds the record of what was tried
and repealed: it binds nothing and is hashed anyway, because a
constitution that can quietly drop its own history is not a record.

A node that hashes any of the three differently is playing a different
game and is refused at the door, exactly as before.

**THE HEADINGS CARRY NO VERSION NUMBER.** A hundred and eighteen of them did:
"The wide world (v0.30)", "The quiver (v0.33)", "Waystones (v0.42)". A version
stamp answers "when did this arrive", which is a question about the project and
not about the world, and in a document whose whole claim is that the rules were
fixed at the founding it invites a reader to believe some rules are more recent
than others. They are not: a world is founded once, under the whole of this
file, and every line of it is the same age as every other. `HISTORY.md` carries
the lineage, which is what it is for.

## 0-ii. Where everything is

The sections below run in the order they were WRITTEN, which is why §6l sits
between §2f and §2h. That is not an accident to be tidied: §0-i says this file
is a record, and a record is kept in the order things happened. What it costs a
reader is a way in, so here is one. It is generated from the headings, so it
cannot drift from them.

<!-- BEGIN GENERATED: index -->
<!-- 360 sections, listed by number. GENERATED by spec-index.mjs;
     do not edit by hand, run `node spec-index.mjs --write`. -->


- **§0-i** How to read this document
- **§0** Nought (the world before the tick)
- **§0-ii** Where everything is
- **§0a** Nought is a different world that draws the same island
- **§0b** Presence in Nought (auxiliary, never consensus)
- **§0c** The tideline
- **§0d** The attendance
- **§0e** A soul is born of a wait it kept
- **§0f** The fountain
- **§0g** What a window owes a resident
- **§0h** The kit, and why it is in Nought

- **§1** Core principles

- **§2** Time
- **§2b** Geography (founding layout)
- **§2b-i** The Flight Rule: no one can be run down
- **§2b-ii** Repeating an order does not restart it
- **§2b-iii** One arm, one speed
- **§2b-vi** The parting blow
- **§2c** The hedge is law
- **§2d** The city of Anchor
- **§2e** The highlands, the cave, and the deep forest
- **§2f** The wide world
- **§2g** The Wilds (where the law thins)
- **§2h** The real world: the river, the sea, the mountains
- **§2i** Norwick and the wider world
- **§2j** The road learns to bend, and the world to feel walked
- **§2k** Waystones, repealed: the road remembered who walked it
- **§2l** The Expanse: every direction means something
- **§2m** The fifth founding
- **§2n** The engine is part of the constitution
- **§2o** The gathering world: scarce, clustered, and thrice-deep
- **§2p** A world's geography is its own
- **§2q** Geography is law
- **§2r** A generator name means one landscape, forever
- **§2s** Terrain must be exactly reproducible
- **§2t** The expanse (`interval-expanse-v1`)
- **§2u** The expanse, second founding (`interval-expanse-v2`)
- **§2v** The expanse, third founding (`interval-expanse-v3`)

- **§3** World state

- **§4** Skills and XP
- **§4b** Beyond mastery
- **§4c** Mastery and the cape
- **§4c-ii** The cape is the grade

- **§5** Actions
- **§5a** Names
- **§5a-ii** A given name, until one is chosen
- **§5b** Spawning
- **§5b-ii** The keeper's shelf, repealed
- **§5c** Trade
- **§5c-i** The shape of a stored offer
- **§5c-ii** The table
- **§5d** Equipment
- **§5e** Presence: awake and asleep
- **§5f** The world forgets what nobody ever was
- **§5f-ii** World announcements: milestones every citizen sees
- **§5g** The archive: the absent leave the tick without leaving the world
- **§5h** Spawning is not an action
- **§5i** Walking (a journey is one deed)
- **§5j** Prowess, and the end of hitpoints
- **§5k** Callings are sworn
- **§5l** Hearthcraft
- **§5m** The nine trades
- **§5q** A calling is fastest at its own work
- **§5r** The three bargains of prowess
- **§5r-ii** A bargain has two sides
- **§5r-iii** Labour reaches the door and not past it
- **§5s** Style is the swing, not the school
- **§5t** Twelve slots, and depth instead of bulk
- **§5u** The stamp
- **§5v** Mourning is paid in what it cost you

- **§6** Gathering resolution
- **§6a** Cooking (the first sink)
- **§6ab** The great spider
- **§6ab-ii** The web knits faster while nobody is tangled in it
- **§6ac** The siren on the strand
- **§6ad** What a master brings back
- **§6ae** Quickmetal is a late thing
- **§6af** The gambit blow
- **§6ag** The sheep
- **§6b** Combat resolution
- **§6bn** The goo staff, and sealing
- **§6bo** Charcoal, and the fire that makes it
- **§6bp** The dedication stones
- **§6bq** The spilled cart
- **§6bw** The armour ladder: shell, and the two refusals
- **§6bw-ii** A citizen who was whole when the interval began is not dead when it ends
- **§6bx** What a body leaves behind
- **§6c** Death (provisional: the most fork-worthy rule in this document)
- **§6c-ii** The wound the dead leave, and the one place that takes it back
- **§6c-iii** The newly arrived keep one thing
- **§6cx** The Gibbet King, the risen, and the shroud
- **§6cy** The two events: the incursion and the bloom
- **§6d** Forging (the ore sink)
- **§6da** The cinder-crown
- **§6da-i** It is the thing wealth cannot reach, and the world will not price
- **§6da-ii** One dragon in thirty-two, counted, and it cannot be timed
- **§6da-iii** It falls where the stones fall
- **§6db** Hardness: a seam's rate and a seam's experience are two knobs
- **§6dc** Alchemy is flat, and this time the other half is fitted
- **§6dd** The well runs dry, and the proofing costs something
- **§6de** A gambit reads its own divisor
- **§6df** A burst spends a round a blow
- **§6dg** The javelin: the first one-handed ranged weapon
- **§6dg-ii** The javelin, measured and cut
- **§6dh** A bow is not a club
- **§6dh-ii** An archer who stepped does not also answer
- **§6di** The even split did not split
- **§6e** Mob drops lie where they fall
- **§6f** Lighting a fire (the logs sink)
- **§6g** The vault is a place
- **§6g-i** The vault
- **§6h** Mourning (the bones sink)
- **§6i** Armour (the deeper ore sink)
- **§6j** Marksmanship (the bow and the bone arrow)
- **§6k** Sorcery (the dark half of the interval)
- **§6l** The store and gold (the first coin)
- **§6m** Combat breathes
- **§6m-viii** The larder is a table
- **§6m-vii** Food is a rate
- **§6n** The quiver
- **§6o** The plot and the crop (now hearthcraft)
- **§6p** Shaping a bow and its arrows (now woodcraft)
- **§6q** Quickmetal: the second use of quick stone
- **§6r** The chain: the one fast weapon
- **§6s** Weapons: the metal is the tier, the shape is the choice
- **§6u** Earned prowess, open doors
- **§6v** The quick-dagger and the root
- **§6w** The dragon, and the one bow
- **§6x** The flail, and the crossbow
- **§6z** The shore-crab
- **§6aa** The beasts act
- **§6aa-ii** Defence was learned in a fight, repealed

- **§7** Verifiable randomness: the drawing of lots
- **§7a** The Reading Rule
- **§7bd-ii** The drawing says whether there is a floor

- **§8** Bot indifference (design doctrine)
- **§8f** Constitutional consequences

- **§9** Worlds, versions, and forks
- **§9a** Checkpoints and late join
- **§9b** Catch-up by replay
- **§9c** Chat (auxiliary, never consensus)
- **§9c-ii** Why an input was refused (auxiliary, never consensus)
- **§9d** Network limits
- **§9e** Two kinds of world
- **§9f** Certified interval bundles
- **§9g** Two additions to the vocabulary
- **§9h** A node must be able to COMPUTE the world, not merely recognise it

- **§10** Standing and calling: who a citizen is

- **§11** Hauling, which is paid in wayfaring
- **§11a** The consignment
- **§11b** `consign`, `release`, `deliver`
- **§11c** The route is drawn, not chosen
- **§11d** What the container costs
- **§11e** XP: weight over distance
- **§11f** The constants live in the genesis
- **§11g** What this does not do
- **§11h** What the building of it found
- **§11i** What is still open

- **§12** The seventh founding: interval-expanse-v7
- **§12a** A town may not be seated inside another town
- **§12b** The ridge is a wall at both ends
- **§12c** The South Pass, and the first thing citizens may do to the island
- **§12d** The scree-imp

- **§13** The places
- **§13a** What a place is
- **§13b** What repeats, and what does not
- **§13c** Who is there
- **§13d** The holdings, the lanes and the fields
- **§13e** The working country: the Fens, the Downs and Stillwater
- **§13f** Inland water, the road mesh, and what is behind the door
- **§13g** The camps and the seams: everything placed by hand
- **§13h** The quays of Eastmere, and the eel bucks
- **§13i** The opening, and the looking glass
- **§13j** The looking glass
- **§13k** One thing you can only do there
- **§13l** Doors, stalls and the altar
- **§13m** Two names kept for the dead
- **§13n** Who lives here

- **§14** The toll on the Millbrook Bridge
- **§14a** Which crossing, and why that one
- **§14b** The toll is a carry check, not a price
- **§14c** The gate
- **§14d** The wild span (a crossing the citizens build)
- **§14e** The tide and the stint
- **§14f** Closing time
- **§14g** The tide stops asking permission
- **§14h** Texture in the gathering trades
- **§14i** The tide is one window

- **§15** The island is frozen
- **§15a** Many worlds, one map
- **§15b** Placement is authored, not searched

- **§16** The loaf, the nitre and the powder
- **§16a** Farming had one customer
- **§16b** A gonne is not a magic item
- **§16c** Gunpowder is the only thing that needs the whole island
- **§16d** The mill, and why bread earns two steps
- **§16e** The Lantern pays five per cent
- **§16f** The market square
- **§16g** The beasts are part of the island's identity
- **§16h** A rostered trade has a roof
- **§16i** Every kind is in the identity, and that was checked
- **§16j** Nothing a citizen builds can wall anybody in
- **§16k** No enclosure may be sealed

- **§17** The bare-blade
- **§17a** What the duels said

- **§18** The fall-stone
- **§18a** The supply is not ours to set
- **§18b** The lottery cannot be timed
- **§18c** And it does not need you present

- **§19** The middle of the chain
- **§19a** The furnace, and why there is exactly one
- **§19b** The fire is the fuel, and somebody has to keep it lit
- **§19c** The sawpit, and the plank
- **§19d** Steel is a bar
- **§19e** Placing things in the right order, and what to do when you cannot

- **§20** Fires, yards and trees
- **§20a** A burning fire cooks
- **§20b** The training yard
- **§20c** Trees that are not timber
- **§20d** A place may not seed a tier
- **§20e** A dummy is furniture, and a gambit may be tried on one
- **§20e-ii** And the window could not send it
- **§20f** Wystan Yardmaster
- **§20g** Interaction does not belong in the drawing

- **§21** Copy-on-write
- **§21b** The canonical cache
- **§21c** Dirty tracking
- **§21d** Only the changed can cross a threshold
- **§21e** The world is the floor, not the crowd
- **§21f** A witness need not distrust its own arithmetic

- **§22** One Schelling point per tier

- **§23** The generic scatter is off
- **§23a** A waymark is for a junction
- **§23b** The bridge the windows could not see

- **§24** A country wants a creature of its own
- **§24a** A folded flock

- **§25** Holy water, and the thing it lets you kill
- **§25a** And the pound means more than it did

- **§26** The spade
- **§26a** And the Barrow was a farm
- **§26b** A table rewritten from a derived list loses what the derivation missed

- **§27** The siphon
- **§27a** The spade digs for prowess and nothing else
- **§27b** There is no mob in a duel
- **§27c** And the siphon eats
- **§27d** A spade does not dig like a hatchet

- **§28** A mell answers to prowess
- **§28a** The third great arm

- **§29** A town, not three terraces
- **§29a** Two more drawings before it was right
- **§29b** A lane is a lane
- **§29c** Millbrook, and the anvil that should not have existed
- **§29d** What "terrain has sealed off" actually means
- **§29e** A drawing and its room list are one thing in two files
- **§29f** A rule learned in one town is not a rule
- **§29g** A drawing's later strokes overwrite its earlier ones without a word
- **§29h** Twice is a pattern: no town plan may hold an anvil
- **§29i** Two vaults that close are one vault drawn twice
- **§29j** Thornbury: the forge is the town
- **§29k** Draw a town the way it is walked
- **§29l** One table, two readers, and a lane that looks like a floor
- **§29m** Eastmere, and two rooms nobody could ever enter
- **§29n** A fact about one town is not a rule about towns
- **§29o** Put the rules in the tool, not in the drawer's memory
- **§29p** A room with nobody in it was invisible to every check
- **§29q** Open a way in, rather than repairing a wall at a time
- **§29r** Fenmarch, and a drawing's '=' is a request
- **§29s** The last three, and what the rule caught
- **§29t** There are no waystones in v7
- **§29u** A stall outranks a lodger
- **§29v** A doorway may be two tiles wide, and no wider

- **§30** Marksmanship has more friction than melee
- **§30a** And a choice needs a way to make it

- **§31** Whiting Isle, and the boat to it
- **§31a** And an island needs a reason that is not a tier
- **§31b** Two arbitrary lines, both mine

- **§32** The founding was two minutes and forty seconds

- **§33** A hauler's risk is a worth, not a count

- **§34** The hollow bow is earned, not made

- **§35** The gold chain

- **§36** Six blows, six splats

- **§37** On multiplying every number by ten

- **§38** The thing behind the bars

- **§39** Armed should look armed

- **§40** Fall in

- **§41** The second book
- **§41a** Two books, and nothing in both
- **§41b** Every spell, and one that was not one
- **§41c** The ladder, reasoned
- **§41d** The rot, and the taking
- **§41e** The bone staff, and why a staff at all
- **§41f** The withering
- **§41g** And you can see which book somebody carries

- **§42** The barrow book had no cadence
- **§42a** §7co: the barrow book is spoken standing

- **§43** A name you keep
- **§43a** And you must be where they are
- **§43b** And a thumb can reach it

- **§44** A verb with one of its four recipes wired is not a wired verb

- **§45** A built thing is built of boards

- **§46** There was no spellbook

- **§47** A spell that leaves no mark is a mis-tap
- **§47a** And the gibbet-dead was drawing nothing

- **§48** Ten ossuaries

- **§49** The Lists
- **§49a** And the boat is not an escape hatch

- **§50** An isle is ground, and had none

- **§51** The charter
- **§51a** Spent once, and you are chartered for good

- **§52** What two citizens need each other for
- **§52a** And who works here

- **§53** Rubble did nothing, and farming took nothing
- **§53a** And it changes nothing about the South Pass
- **§53b** And the supply, which I nearly got wrong twice

- **§54** Coal is thirty times oversupplied (MEASURED, NOT FIXED)
- **§54a** And the answer was not a new use
- **§54b** And the oversupply was a DEMAND problem

- **§55** A stall cost eight of something nobody can mine

- **§56** A node says what it is, when you are near it

- **§57** The bone spear: a weapon that pays you for dying

- **§58** The mere-lamprey: a door that shuts

- **§59** Exploration: the world as profession
- **§59a** Survey markers
- **§59b** `survey`
- **§59c** XP paid in distance
- **§59d** Survey findings: the traces of those who came before
- **§59e** Charts: knowledge as a portable capability
- **§59f** Constitutional consequences

- **§60** Brewing: the profession the world waits for
- **§60a** Brewpots
- **§60b** Brew, wait, collect
- **§60c** The goods
- **§60d** The constants are the world's
- **§60e** Watchfires: a great fire as public infrastructure
- **§60f** The curve is computed exactly
- **§60g** The Reading Rule reaches loot
- **§60g-ii** The count is uneven

- **§61** The Moorgrave
- **§61a** Iron railing
- **§61b** Everything must be drawn

- **§62** What v0.1 left out (a record, not a rule)

- **§63** Talk: the townsfolk say something, and the world says it
- **§63a** What is said
- **§63b** Where, and never how far
- **§63c** The abuse cases, worked

- **§64** Midwinter: the fire in Anchor's square, and ten keepsakes
- **§64a** The calendar
- **§64b** The keepsakes
- **§64c** The fire
- **§64d** The deed
- **§64e** A keepsake never changes hands
- **§64f** The abuse cases, worked

- **§65** Five rules a review took back from another game (v8)
- **§65a** The Lists may be fought on
- **§65b** There are no stances
- **§65c** Nothing comes home from the Wilds
- **§65d** A gambit is for a beast too, and always costs the arm
- **§65e** Bones are laid to rest beside an ossuary
- **§65f** The abuse cases, worked

- **§66** Oberon's staff

<!-- END GENERATED: index -->

## 0. Nought (the world before the tick)

**Nought is Tallyholm unwalked.** The same island, the same towns, the same
monuments, the same coastline, computed from the same seed by the same pure
functions. Nothing about it is younger: geography is law (§2q) and a world is
founded once, so a changed building is a changed hash and therefore a different
world. What Nought lacks is not age. It lacks **marks** -- no worn paths, no
survey findings, no watchfire lit, no race won, no name on anything, the inn's
yard still waiting for its brewer. The only thing this world accumulates is what
citizens did, and in Nought no citizen has done anything.

**Who is there.** Every key that is not in `players` and is not held under
`archiveRoot`. Nought has no roll, no root and no record. A key is not admitted
to it and cannot be evicted from it; it is in Nought exactly when the world has
never heard of it. A key generated this second is in Nought.

**What happens there.** The rules, entire, run by the resident's own window: the
same engine, the same interval, the same drops, the same death. A resident chops
a real tree at real speed for real logs and real experience, and none of it is
in the world, because they are not in the world. Death costs nothing, because
there is nothing there to destroy.

**Nought is never consensus.** No state hash depends on it. No node computes it
for anyone but its own operator. A node that had never heard of Nought would
compute every tick of this world correctly, forever. What the world holds is not
Nought; it is the two structures below, which exist so that a wait can be
proved.

**Leaving.** `spawn` (§5b), on the terms of §0c. The soul it creates is the soul
§5b has always created. Nothing held, learned, killed or banked in Nought comes
across, because nothing in Nought was ever in the world to come across.

**Returning.** There is none, and no rule is needed to forbid it: Nought is the
set of keys the world does not hold, and after `spawn` the world holds you.
§5b's sentence that a playerId spawns at most once, ever, is now also the
sentence that shuts the door.

## 0a. Nought is a different world that draws the same island

The founding state a resident computes carries `genesis.nought = true`. Nothing
a generator reads changes -- same seed, same size, same generator, so the same
coastline, the same towns, the same fountain, tile for tile -- but the world id
the founding hashes to is not Tallyholm's.

This is the only part of Nought's honesty that does not depend on a window.

**Why it is here and not left to §0e.** A window is asked to say plainly that
nothing in Nought is real, and an honest one does. Nothing in this document can
MAKE it, any more than anything can make a window render speech faithfully
(§9c). A citizen in a careless window could practise for a week believing every
hour of it counted. So the difference is put where no window can blur it:

1. **Nought answers for itself.** `isNought(state)` is one field. Every window
   and every executor ever written gets the same answer, and none of them can
   be lied to about it by a pillar.
2. **"Nothing crosses" becomes arithmetic.** §1 binds every input to a world id,
   so an input signed in Nought is refused by Tallyholm and an input signed in
   Tallyholm is refused by Nought. It stops being an architectural note and
   becomes a rule with teeth, enforced by nodes that have never heard of §0.
3. **A dishonest window is detectable.** Anyone who can read a world hash can
   tell which world they are in, so a window that hides it is not hiding
   something unknowable -- it is hiding something one field wide.

None of that, on its own, tells a person anything. A world id is invisible: no
citizen reads it, and a window that means to deceive will not mention it. What
the marker buys is an unambiguous answer for anyone who asks and a boundary
enforced by arithmetic. It is plumbing, and it should not be mistaken for
legibility.

**The notice goes in the furniture, because nothing else reaches a person.**
This document cannot render, so there is exactly one channel from it to a
citizen's eyes: WORLD CONTENT. A window draws signposts and carries criers
because drawing the world is what makes it a window rather than a frame around
one. So in a practice founding every signpost on the island and every crier in
every town says where you are -- in the same place a citizen already looks to
find out where they are.

A window MUST apply this itself on the founding it is given, rather than trust a
pillar to have done it. A pillar cannot then strip what was never its to strip.

**Who is being designed against.** Not malice. A window that passes Nought off
as the world steals nothing: there is nothing in Nought to take, and a key never
leaves the machine it was minted on. Anyone willing to write a dishonest window
has far better uses for one in the world itself. The realistic adversary is
CARELESSNESS -- an author who never read this section -- and carelessness is
answerable in a way malice is not, by making the lazy path the safe one. A
pillar therefore serves the practice founding already marked, so that a window
which does nothing at all still shows a resident where they are.

**And a citizen need not believe any window.** A soul in Nought has no citizen
in the world: their key is in no `players`, in no standings, in no other window.
That is checkable from anywhere, by anyone, without trusting the page they are
looking at, and a window SHOULD say so plainly rather than ask to be believed.
It is the only assurance here that survives a window being wrong on purpose.

**Where the line actually is.** This document cannot render, so it has exactly
one instrument: what it puts in the state. Everything a window MUST draw in
order to be a window is therefore reachable from here, and everything a window
merely CHOOSES to draw is not. That is the whole of it, and it is not a gap in
any implementation -- it is what the word "engine" means in this system.

What the state carries on its own account, with no cooperation asked:

- the tick. A practice world counts from ZERO. Any window that shows the world's
  clock shows two digits where Tallyholm shows eight, forever, without being
  told to.
- every signpost on the island, and every crier in every town.
- every keeper's name.
- the citizen's own name, which is `nought`.
- the population, which is one and never changes. A world with other people in
  it that has nobody in it is its own tell.

What no rule can reach: a banner, a card, a countdown, an explanation. Those are
a window's to give or withhold, and §0g asks for them knowing it cannot compel
them.

A window can still filter the text. Nothing here can stop that and nothing ever
will. But there is a real difference between a window that omits a banner it was
asked to draw and one that rewrites the world's own signposts to hide what they
say. The second is not carelessness; it is forgery, and it is visible to anybody
who stands at the same post in another window.

A pillar serves the practice founding under its own id (§0g). A window MUST
refuse a founding that is not marked, because a pillar serving the real one
would have that window running a private copy of Tallyholm and calling it
practice.

## 0b. Presence in Nought (auxiliary, never consensus)

Residents may see one another. A window MAY relay `{playerId, x, y}` to other
residents over an auxiliary channel, on the same terms as speech (§9c): never
consensus, never judged, never in any state hash.

Each resident computes their own island, so nothing else is shared and nothing
else should pretend to be: a tree one has felled still stands for another, and
their ticks are not the same tick. They are drawn walking the same ground, and
that is all.

A resident may lie about where they are standing. This is permitted and
uninteresting. Nothing in Nought is scarce, contested, ranked or recorded, so
there is no claim a liar could profit from and no ledger a lie could corrupt.
The channel exists so that the place is populated, not so that it is proved.

**Why it is worth having.** A practice world that nobody else is ever in is a
lonelier thing than the world it is practice for, and a first hour spent alone
teaches a newcomer the wrong thing about what they are joining. Everyone
arrives through here. They should be able to see that.

## 0c. The tideline

State carries `tideline`: the finalized state hash of every `TIDE_STRIDE` (10)
ticks, truncated to `TIDE_CHARS` (16) hex characters, `TIDE_LEN` (100) of them.
At the top of any tick where the previous tick number is a multiple of the
stride, that previous tick's resulting state hash is truncated and appended and
the oldest falls off. The buffer is fixed-width: one write per ten intervals,
about 1.6 KB, and it never grows.

The tideline is not what admits a soul. It is the world's own short memory, and
it is here so that a window can show a resident their wait against something the
world will vouch for rather than against its own clock.

## 0d. The attendance

State carries `attend`: entries of `[tick, playerId-prefix]`, ascending by tick,
one per key, holding the `ATTEND_CHARS` (16) leading characters of the id.

- **`attend`** is valid for a key that is not in `players` and does not already
  hold a live entry. On success the world records the tick it saw the knock.
- At most `ATTEND_PER_TICK` (2) are admitted in an interval, in canonical
  `playerId` order, budgeted apart from actions exactly as spawning is (§5h).
  An attend that will be refused does not consume the budget.
- An entry ages out after `ATTEND_WINDOW` (3,600 ticks) and is pruned at the end
  of the tick. Nobody closes this gate: a wait that was never spent simply stops
  being one, and the key may knock again.
- The buffer's ceiling is therefore `ATTEND_PER_TICK * ATTEND_WINDOW` entries,
  7,200, under two hundred kilobytes, forever. It cannot grow, needs no
  sweep, and is the only structure in this world that forgets by itself.

## 0e. A soul is born of a wait it kept

`spawn` is valid only when the sender's attendance is **ripe**: recorded at
least `VIGIL_TICKS` (300 ticks, five minutes) ago and not yet stale. The wait
is **spent** on success -- the entry is removed -- so one attendance stands
behind exactly one birth.

The window between ripe and stale is the fifty-five minutes in which a resident may
cross. Before it they are early; after it the wait is gone and must be kept
again. Nothing fires at either boundary: `spawn` is an input a soul signs, and a
resident who stays for a year is a resident who never signed it.

**Why the world must write it down.** An earlier draft had the newcomer sign the
world's recent state hashes and present the chain as a vigil. It does not work,
and the reason generalises: those hashes are in state, so any node hands out all
hundred on request, and a key minted this second reads them, signs them in a
loop, and its five-minute vigil is indistinguishable from a real one.
Verification requires the verifier to hold the data, and whatever the verifier
holds, the prover can read. **Knowledge of public data cannot prove presence over
time.** Elapsed time can only be proved by the world recording something at a
tick nobody can backdate, and that is what an attendance is.

**Why this is not the thing §8 forbids.** §8's rule is that the clock may never
*gate value*: a bot's patience is infinite, so a timer that pays out pays bots
first. The wait pays out nothing. It is not a timer on a reward, it is the price
of entry, and every vessel pays it in the same intervals -- `join.mjs` holds its
key and waits exactly as a person does. The rule that would violate §8 is the
*skippable* wait, where the executor enters at once and only the person waits.

**What a wait proves, and what it does not.** It proves that this key was known
to the world five minutes ago. It does not prove a deed, and it does not prove
that the waiter and the newcomer are the same person: a key is a key, and where
it was minted is not a fact the world can see. Both limits are accepted. The
first cannot be closed without replaying a resident's run, and a replay costs the
verifier what it cost the resident. The second cannot be closed at all.

**Imported citizens keep no wait.** A founding may seed `players`, which is how
citizens of an old world cross into a new one whole. They exist at genesis, never
call `spawn`, and are never in Nought.

**Before the world is old enough, no soul can be born.** A wait cannot ripen
before `VIGIL_TICKS` have passed, so a world stands unwalked for its first five
minutes, once, and no citizen will ever see that again.

## 0f. The fountain

A `fountain` is an inert node with no verb, no validity case and no behaviour in
this document beyond standing where it stands. It is the only object in the
world that the world itself never uses. That is its justification and not a gap:
the crossing needs a tile every window agrees on, and the constitution can supply
the tile without supplying a rule.

Exactly one is founded, in Anchor, beside the tile a citizen wakes on. It is
**not a well**: `drink` restores a citizen to full with no cooldown (§6l), which
in a place where death is free and fighting is the point makes the well the
most-touched object a resident has, and an irreversible act does not share
furniture with a habit. The two stand near each other in Anchor and say opposite
things with the same water.

The engine cannot check where a resident stands -- they are not in `players` and
have no position any node computes -- so no rule requires the fountain and none
pretends to. §0g is convention, and convention is sufficient for what it is for.

## 0g. What a window owes a resident

- A window that mints a key MUST open in Nought and MUST send `attend` at once.
- A window MUST NOT send `spawn` on its own initiative, at the wait's ripening
  or at any other time. The crossing is an act; there is one thing in this world
  that shuts a door behind a citizen and it may never be done for them.
- A window MUST NOT send `spawn` until the resident's key has been exported. The
  citizen is the keypair (§1), and a soul that crosses with its key held only in
  a browser is a soul with a countdown on it.
- A window offers the crossing at the fountain in Anchor and nowhere else, and
  MUST NOT complete it on a single action. It MUST name, in plain words, that
  everything held and learned in Nought ends here, that this key can never be in
  Nought again in this world, and that the key is the only thing that crosses.
- A window SHOULD furnish a resident with every tool the world is gated on, a
  set of gear, material to work, and gold enough for its shops. This world is
  tool-gated (§6ao), so a soul made as §5b makes one cannot cut, mine or fish
  at all, and an unfurnished Nought is a practice ground where almost nothing
  can be practised. It costs nobody anything: none of it crosses.
- A window SHOULD tell a resident how to check without it: their key holds no
  citizen in the world, in any standings, in any other window. An assurance that
  depends on the window making it is worth nothing against a window that lies.
- A window SHOULD show the resident THE OTHER WORLD while they stand in this
  one: Tallyholm's live tick and how many citizens are in it. A newcomer cannot
  tell there are two worlds because they have only ever seen one, and being told
  does not fix that. A real population counting up beside a wait counting down
  is the whole idea in one line, and it is worth more than any paragraph.
- A window MUST make it plain, continuously and not only once, that nothing in
  Nought is in the world. It SHOULD do so in the plainest words it can find. A
  window that says a beautiful thing a newcomer cannot decode has not said it:
  most people arriving here have never heard of Tallyholm, and the sentence they
  need is that there are two worlds and this is the practice one. A resident may stay for an hour or a year, and the one
  unforgivable outcome is that they find out late. A banner that does not leave
  and a world drawn visibly apart are worth more than any number of messages,
  because neither can be looked away from.
- A window SHOULD hold the last frame of Nought while the world arrives over
  it, rather than cutting. Both worlds stand on the same coordinates, so nobody
  has to be moved: the same view fills with everything the citizens have done
  since the founding, and the tick runs up from nothing to now underneath it.
  This is the only frame of the island unwalked that this person will ever see.

- A window MAY tell a citizen who touches the fountain what it is. It will never
  work for them again -- it takes nobody twice -- and it stands in the busiest
  square in Tallyholm doing nothing at all.

- A window SHOULD show the queue rather than hide it. §5h admits one soul per
  interval, so a crossing may not take on the first tick and the window simply
  keeps sending. That wait is the rule, and it is the only place in the world
  where a person can watch it happen to them.

An executor is not a window and is bound by none of §0e. It sends `attend`,
waits the same five minutes, sends `spawn`, and renders nothing. The protocol
cannot tell the difference, and does not want to.

## 0h. The kit, and why it is in Nought

**"I think we need a way I can try every item without having to grind
everything myself: to test all the weapons and their gambits and how it looks
when worn."**

That is a real need with an obvious wrong answer, which is a door in the real
window. **Tallyholm is permanent and everything in it was earned by
somebody.** A door that puts a dragonbow in your hand there is a hole in the
whole of it, and a hole that exists only for testing is still a hole, because
the window that ships is the window that tests. The one in the other is the
one in the other.

**Nought already is the answer, and it was built for exactly this.** It is a
private copy of the same island where nothing is saved and nothing can be
lost, it already hands a resident every gated tool and ten thousand gold, and
its own card says so in words: *so use it. Chop, mine, fish, fight something
far too big for you.* A wardrobe of every weapon in the world is that sentence
carried to its end rather than a new permission.

**What it holds is read off the window's own tables**, not a list somebody
keeps: every wearable thing grouped by where it goes, and everything else a
citizen can hold under it. A weapon added to the world next year is in the kit
the day it is added, and nobody has to remember. §7ek's lesson applies here as
much as anywhere: a list maintained by hand is a list that has already drifted.

**The guard is the whole of the design**, and it is checked in three places:
the button that opens it, the panel that draws it, and the hand that gives the
thing. `nought` is the condition on all three, it is set only after the window
has verified the pillar served a practice founding and not the world itself,
and crossing to Tallyholm clears it, which takes the button off the page in
the same breath. The refusal is spoken rather than silent: a door that does
nothing and says nothing is indistinguishable from a broken one (§7ek).

`check-window-reach.mjs` section 8r runs where this harness always is, which
is outside Nought, and asks the kit to arm a citizen. It must refuse, it must
say why, and its panel must draw nothing at all. The same section holds the
kit to every wearable thing the engine has, every weapon carrying a gambit,
and the whole larder.


## 1. Core principles

1. **Determinism.** Given `(state, inputs, beacon)` for tick N, every
   correct implementation computes byte-identical state for tick N+1.
2. **Discreteness.** All quantities are integers. No floating point
   anywhere in consensus-relevant logic.

   A note on words. The protocol field is `tick`, and this document uses
   that name whenever it is describing the field, the wire, or the
   arithmetic. The world's word for the same span is an **interval**,
   and the manual, the windows and the site use that. They are the same
   **one thousand milliseconds**. Neither is more correct: one is what
   implementers type, the other is what citizens say.
3. **Verifiability.** Randomness derives from a public beacon; every drop
   roll can be re-computed and audited by any peer.
4. **Bot indifference.** The protocol does not attempt to detect bots:
   because bots are not tolerated guests here, they are load-bearing
   citizens. Witnesses are bots. The joiners that keep quiet hours alive
   are bots. Since v0.38 their deeds feed the very randomness beacon.
   Economy and progression are designed so automation is priced in, not
   policed (see §8).
5. **Governance by exit.** The rules cannot be amended, only succeeded.
   A rule change is a new world (see §9); players choose their
   constitution by where they play.

## 2. Time

- The world advances in **intervals (ticks)** of **1000 ms**.

  §1c: this was 600 ms, which was RuneScape's tick and arrived with no
  argument attached, every other number in this constitution has one. A
  second is chosen rather than copied. It makes the clock legible (a sown
  row is twelve minutes, a duel thirty-five seconds, a watchfire five days,
  and a citizen can do that arithmetic unaided), and it makes the world
  turn-based in the honest sense: a blow, a step, a mouthful, one a second is
  a pace somebody THINKS at rather than reacts at. It was not taken further:
  at two seconds a gambit's recovery is sixteen seconds of standing still,
  which is dead air rather than tension.

  Every duration in this document and in the engine counts INTERVALS. Only
  the scheduler converts to wall-clock. Figures given in minutes or hours
  written before this change understate by 1.67x.
- Tick numbers are unsigned 64-bit integers starting at 0 (genesis).
- All actions resolve on tick boundaries. There is no sub-tick time.
- The genesis object contains `anchorMs`, the wall-clock epoch (Unix ms)
  of tick 0. Tick N finalizes at `anchorMs + (N+1) * 1000`. Every node
  runs this schedule independently: the world has one clock, and it is
  arithmetic, not a server. Inputs for tick N must reach a node before
  it finalizes N; a node that stalls past a boundary must re-sync from
  checkpoints rather than guess.

## 2b. Geography (founding layout)

A founding grows two hamlets joined by a trail. **Westhearth** stands
at the western end and **Eastmere** at the eastern end; each holds a
vault, an anvil, and a hearth campfire arranged around the trail row
(`trailY = floor(worldH / 2)`). Fishing waters pool near each hamlet.
Trees, rocks, and goblins scatter across the meadows between,
seed-placed, avoiding the trail and the hamlet grounds. Spawn is the
center of the trail: every citizen arrives on the road, halfway
between the two lights. The trail itself is not state; windows may
paint the road however they like, but the buildings stand where the
constitution says.

## 2d. The city of Anchor

North of the crossroads, at the road's end, stands **Anchor**: the
walled city, named for the founding moment every genesis carries. Its
bounds are the rectangle `x in [cx-8, cx+8], y in [2, 10]` where
`cx = floor(worldW / 2)`. Walls (inert, impassable) trace the
perimeter, broken by a three-tile gate in the south wall at
`x in [cx-1, cx+1]`, flanked by guards. **No mob may enter the city
bounds**: the wander rule refuses any step into them. Inside stand a
vault, a walled smithy with its anvil and smith, hearths, a well, and a
hearth. Inert citizen-shaped nodes (`guard`, `smith`) are furniture
with faces: impassable, unattackable, and reassuring.

New inert node types: `wall`, `signpost`, `guard`, `smith`, `well`.

## 2e. The highlands, the cave, and the deep forest

Northeast of Anchor rise the **rocky highlands**: dense ore and, glinting
among the gray, **quick rocks**, veined with light. Sunk into the
highlands is **the cave**, a dark gallery where **trolls** dwell.
Southwest across the trail spreads the **deep forest**, thick with
trees. Windows may paint the cave dark and the forest deep; the nodes
and mobs stand where the founding says.

## 2f. The wide world

The founding grows to town scale. Along the great east-west road:
**Westhearth** and **Eastmere** as before. North up the king's road:
**Anchor**, the walled city. Northeast: the **highlands** and the
**cave**. Southwest: the **deep forest**, now the haunt of the
**bear**. South down the lake road lies **Stillwater**, a fishing
village on the shore of the great lake, keeping the world's first
**general store**. Southeast sits **Milbrook**, a quiet town of
hearths, vault, anvil, and well. Roads are painted by windows; every
building, water tile, and creature stands where the founding says.

## 6l. The store and gold (the first coin)

Each citizen carries `gold` (an integer, starting 0). **There is no
`sell`.** The verb, the keeper's shelf and the keeper's purse were all
repealed together; see the paragraphs below for why, and §6dc for what
replaced them.

`PRICES` survives, but it is no longer a price list in the sense of
something a citizen can transact against. What it does now is name
which things the world considers *valuable at all*: it orders what
prayer keeps on death (§6c), it feeds the hauling multiplier (§11e),
and it decides what alchemy will accept. A thing absent from `PRICES`:
the dragonbow, the old chain, the goo staff, the cinder-crown, is a
thing the constitution declines to value, which is a stronger
statement than any number.

New inert node type: `store` (with its `keeper`).

## 6q. Quickmetal: the second use of quick stone

At any anvil, quick stones smith into **quickmetal**, and here the
world gains its first level requirements: some things must be earned
before they can be made. `quick-sword` (3 quick-stone, 2 ore; requires
smithing 20 AND magic 10; +4 max hit). `quick-helm` (2 quick-stone,
1 ore; smithing 15, magic 5). `quick-plate` (4 quick-stone, 3 ore;
smithing 30, magic 15). Quickmetal armor soaks 2 per piece where
bronze soaks 1. It sells dearly (sword 120, helm 60, plate 200) and
dies with you like everything else. The requirements are validity,
not ceremony: an unearned hammer strikes nothing.

## 6r. The chain: the one fast weapon

Trolls rarely drop an **old-chain**: iron links, worn smooth; nobody
remembers what it anchored. Wielded, it grants +1 max hit: and one
property no other weapon has. Combat breathes (6m), **but the chain
does not**: its wielder swings every tick. The defender's rhythm is
unchanged; the chain simply refuses to wait. There is exactly one
fast weapon in this world, and it must be taken from a troll.

It falls at **2 in 65536**, one troll in some thirty-two thousand,
which is upward of a week of unbroken hunting. It also has no price at
any store: it is the only thing in this world a keeper will not buy and
cannot sell. A chain therefore only ever passes from the citizen who
took it to the citizen who asked, and no amount of gold can conjure one
where none has fallen. The best weapon here is the one thing wealth
cannot reach directly.

## 6p. Shaping a bow and its arrows (now woodcraft)

Whittling a bow never taught anyone to aim. `fletch` xp moves to its
own skill: bows grant 15 fletching xp, arrows 5. `ranged` is earned
only the honest way: by loosing arrows at something that objects.

## 6o. The plot and the crop (now hearthcraft)

Tilled plots stand in the farm country. A citizen adjacent to one may `plant`
a seed; **720 ticks** later: twelve minutes, it is ripe and may be
`harvest`ed for two grain.

### A crop belongs to the citizen, not to the ground

What is sown is recorded on the **citizen**, as `p.crops`: a bounded map from
plot node id to the tick it was sown. The plot node itself carries nothing.

This was not so. A crop was recorded on the plot: one `plantedAt`, one `by`,
which made a plot a thing exactly one person could use at a time, and had two
consequences neither of them intended:

- with a hundred and ninety plots and any number of citizens, **farming was a
  queue**;
- and because a plot was released in exactly one place, its own planter
  harvesting it, **a citizen who planted and never returned held that ground
  forever.** One person with a hundred and ninety seeds could end farming for
  the world, permanently, and nothing in the engine would notice.

So: everyone may work the same ground at the same time, each tending their own
row, and nobody can hold a plot against anybody. Somebody else's wheat is not
your wheat; the same tilled square is bare to you and ripe to them.

```
three citizens plant the same tick of ground
  each has a row      the plot node is untouched
  all three harvest   two grain apiece
```

**Bounded at 48 rows per citizen**, in the same shape and for the same reason
`attuned` is bounded at 64.

**A crop still goes over.** `CROP_ROTS_AFTER` is 2,160 ticks: three times its
ripening, leaving twenty-four minutes to collect after it is ripe. It no
longer frees ground, since a row blocks nobody; it clears so that a citizen
who plants and forgets does not fill their own forty-eight and lose the skill.

### Determinism

The shared `findAdjacentNode` never passes a node id to its predicate, and a
per-citizen crop is keyed by id. Planting therefore uses `freePlotFor`, which
walks in **minimum node-id order** exactly as the shared finder does, so every
node chooses the same plot for the same citizen.

### What kind of resource this is

A tree or a rock depletes and recovers: two citizens working one take turns.
A plot is now closer to the ground itself, **there is enough for everybody
because using it does not use it up.** It is the first thing in this world
that is shared without being contested.

## 6n. The quiver

Arrows **stack without limit** in a single slot: fletching and pickup
merge into any arrows already carried. **Everything that stacks is picked
up the same way**: seeds, grain, shot, javelins and the rest join what the
pack already holds of them, and a full pack is no bar to it. And an archer
whose quiver
runs dry mid-fight does not lower the bow in confusion: if the target
stands adjacent, the fight continues bare-handed (or with whatever
the melee math says of a bow used as a club: nothing good). At range
with no arrows, the engagement ends; distance unpaid is distance
lost.

## 6m. Combat breathes

A citizen's arm keeps its weapon's rhythm: a swing resolves only once
`weapon.every` ticks have passed since the last one. There is no fast blade
in this world, only a patient one.

**A beast keeps its OWN clock (§6aa, v0.81).** This section used to say the
rhythm paced citizen and beast alike, on a shared `(tick - since) mod 2`.
That is no longer true and the change it describes was a fault, not a
feature: because the defender's turn hung off the ATTACKER'S action, a beast
could only act while being acted upon. Nothing could gang up, a slow weapon
made you measurably harder to hit, and an archer at four tiles was untouchable
by construction. Every one of those was a bug wearing the costume of a rule.

**Instant acts do not lower your guard, but a meal costs a swing.**
`eat` does not clear a combat action -- swallowing a fish mid-fight is
the veteran's way and nobody has to give the order again. But it spends
the ARM, exactly as a gambit does, so the next blow comes a cycle
later. Before this, eating cost nothing at all: full healing and a blow
in the same interval, so a fight was decided by who brought more food
and never by when they ate it.

It is a tempo cost and not a survivability one -- the gullet allows one
meal in eight intervals, so it is at most one swing in eight.

A MENDING FROM SOMEBODY ELSE COSTS THE WOUNDED NOTHING: twenty
hitpoints and they never break rhythm. Fighting in a pair should be
worth something that fighting alone is not.

**The gullet rhythm is repealed (v0.85).** A citizen may eat every
interval. The rate was written in v0.41 because nothing in this world
could kill anybody, and somebody with brews ate every tick and was
immortal; that reason has been gone for a long time.

It was defended afterwards on the grounds that food would otherwise
out-heal damage, and that does not survive arithmetic. The old chain
lands up to ELEVEN every interval, a mell's gambit seventeen, the
long shot thirty -- and a fish heals six. Nothing about eating has
ever made a citizen unkillable against anything that could really hurt
them. The difference the rate actually bought was between a four
minute fight and a seventy-two minute one, which is not a distinction
anybody will ever feel.

**And a mending spends it too.** A cooked fish restores six and costs
a swing; a mending restored TWENTY and cost nothing at all, so the
best heal in the world was also the only free one. One rule covers
both: whatever restores YOUR OWN hitpoints spends your arm. Being
mended by somebody else stays free to the wounded, and that asymmetry
is the whole reason to fight in a pair.

What remains is the cost that bites: **a meal spends the arm.** Eat
as often as the gullet allows -- you will heal and deal nothing, and
anybody serious will kill you anyway or simply walk away. The brake is
that eating is not fighting, and it needs no constant at all.

The restoratives keep their order, now per meal rather than per
interval: a deep fish ten, a cooked fish and forage six, broth five,
ale four. Forage keeps what always mattered about it -- no slot, eaten
where it lies, rotting in fifty intervals -- and loses only the
exemption from a rule that no longer exists.

**Every town flies its own arms.** A `banner` node stands where a road
crosses into a settlement, and bears a `tag`: which town it speaks
for. It bears nothing else. The arms themselves -- field, tincture,
charge -- are DERIVED from the tag by each window, not recorded here,
for the same reason a `look` is a seed and not a description: a
terminal has no tincture, and writing one window's heraldry into the
constitution would make every other window wrong. What the world
guarantees is that the tag is the same everywhere, so a citizen who
learns Anchor's colours in one window still knows them in another.

A banner is inert and impassable, like a wall. Its purpose is to be
seen from outside: a road that begins to be paved and a device on a
pole are how a place announces itself at a distance, and a world in
which towns simply BEGIN, with no approach, is a world of rooms.

**A mourner of seventy carries one thing through.** Prayer is trained
by burying the dead and, until now, changed nothing that ever happened
to a citizen. At prayer seventy the most valuable PRICED item a
citizen holds -- in the pack or in their hands -- survives their
death; everything else is lost exactly as before.

Priced is the whole of the rule. A store's list is the ordinary goods:
ore, a bronze sword, a cooked fish, a plate. The things that make this
world worth a decade are not on it -- the old chain, a dragonbow, a
sigil, a chart -- because they are traded between citizens and priced
by nobody. Those stay exactly as losable at prayer ninety-nine as at
prayer one. A mourner's working gear comes home; the Wilds keep every
tooth that matters.

**A tool is worth carrying, and a vein refuses a beginner.** The
chance of taking a yield from a tree, a rock or the water rises with
the skill and with the tool in hand, and is capped where only a master
holding the better tool will reach it. Star tools exist for the two
trades that use one all day -- a hatchet and a pickaxe -- and ask
sixty in the skill they serve rather than a sword arm. `quick-rock`
asks mining seventy: mining is the one gathering skill whose second
ore was open in its first hour, and a skill with nothing at the end of
its road has no road.

**A master gets more from the same hour, never a shorter one.** Where
a skill rewards mastery it does so by raising what an action is WORTH,
and never by raising the experience it pays. A woodcutter of ninety
takes heartwood from a tree instead of logs; a fisher of ninety takes
the deep fish instead of the shallow; a fletcher of eighty gets eight
arrows from a bone instead of five; a farmer of ninety takes three
sheaves from a row instead of two. The road to ninety-nine is the
same length for everybody.

This is the only kind of reward that does not make the grind cheaper.
Faster experience shortens the road and devalues everyone already on
it; a better yield leaves the road exactly as long and makes the
country at the end of it worth reaching.

Where it can be a REPLACEMENT it should be, as heartwood and the deep
fish are: a master can no longer take the ordinary yield at all, which
leaves the cheap end of the market to the citizens who still need it.
Where there is nothing to replace -- an arrow is an arrow -- more from
the same material is the honest form.

**A wand sends a stilling instead of striking with it.** A `wand` is
fletched from a log and held in the weapon hand, and it is a poor
weapon on purpose: magic is the anti-combat skill, so the fullest
expression of it is a thing carried INSTEAD of a weapon -- you have
given up fighting to be better at not fighting.

What it changes is `still`. Cast bare-handed a stilling takes hold at
once and holds six intervals. Cast with a wand it is SENT: it arrives
three intervals later and then holds ten. You cannot panic-still with
a wand; you have to cast before you need it, and you keep acting while
it travels.

That is what a world made of intervals is for. The interval is the
unit of skill here, so a spell that lands on a chosen future interval
is a decision no other kind of world can offer: three intervals is
three deeds -- swing, step, swing -- and the stillness arrives on top
of them. It lands whether or not the caster is still alive, still
holding the wand, or still in the world. A thing let go of is let go
of.

**A wand sends a mending too.** `mendp` spends a sigil to heal
another citizen within four tiles by twenty, and it requires a wand:
what a bare hand keeps, a wand sends. It is the same rule as the sent
stilling wearing a different coat, and it is what stops the wand being
an item nobody can use before sorcery 85: a mending may be sent from
sorcery 75.

**The two mendings share one rest.** Twenty-five intervals after mending
anybody, a caster may mend again, whether the body was their own or somebody
else's. A sent mending had no rest at all: a mender with a heap of sigils gave
back twenty an interval, more than any arm takes. And a rest of its own would
let one caster mend themselves and a friend in turn, which is two mendings for
one wait.

It also gives this world something it has never had: a citizen whose
whole part in a fight is keeping somebody else standing. Which is the
most anti-combat thing magic could be asked to do.

**A staff is the tool of the sorcerer.** Woodcutting has a hatchet
and mining a pickaxe; alchemy is the working half of magic and had
nothing in the hand. A `staff` is fletched from a log, and a
`heartwood-staff` from two heartwood at fletching ninety. Bare-handed
alchemy takes four intervals, a stave three, a heartwood stave two --
so each is a real reason to take the next, and the experience per cast
never moves. A staff buys more work in an hour and never a shorter
road. The fletcher's stall sells the plain stave, so a citizen who has
not trained fletching may still buy the tool of a trade they have.

Its cost is the hand it fills. A staff is wielded, so a citizen
carrying one carries no sword -- a sorcerer crossing the Wilds with
a full pack chooses between converting faster and being able to fight,
which is the same choice a pickaxe already asks of a miner. Nothing
else was needed to price it.

**Alchemy pays less than a store, and is done in a town or in the Wilds.** Any citizen
may `alch` a slot: ONE of the item is destroyed -- never the stack -- and they are
paid the lesser of FOUR COINS and a coin under what a keeper would
give, and sorcery experience of three quarters of its price, never less than
twenty, once every three intervals with a staff. It requires the item, a staff
in the hand, and a place: a town other than Anchor, or the Wilds.

One at a time is deliberate. A citizen holding twenty ale who cast
once and lost all twenty would have been trapped rather than served,
and trading already knows better: an offer of arrows moves one arrow.
It also makes a stack worth carrying -- twenty ale is twenty casts in
one slot, an afternoon of alchemy a brewer can walk out with.

The flat experience is deliberate. Tied to value, a quick-plate would
teach seventy-five times what a log teaches, and the efficient way to
learn magic would be to acquire and destroy the most valuable gear in
the world -- a fighter's path, for the one skill in this world that is
not about fighting. Flat, the two questions come apart: what is worth
alching is about price and distance, and what is worth alching for
PRACTICE is whatever a citizen can gather most of. A woodcutter can
learn magic from logs, and nobody burns a quick-plate to learn a
spell.

The pittance is the design. It is four for everything but an arrow, so unmaking a
star plate is never worth doing and unmaking a log always is -- and
what keeps that from being a statement that a log and a star plate are
worth the same is HARDNESS (§6db), which prices the ladder in
intervals rather than in coin. Four is the world's whole monetary
policy, and there is nothing else to tune. See §6dc.

An arrow pays ONE, since a bone makes five of them (§6dc), and is
unmade for the practice, which is the honest worth of unmaking an arrow. Alchemy has no purse -- there is no keeper in the
Wilds -- so a payment that followed the item's price would be the one
uncapped mint in the world, and one that grew with what it was fed:
a sorcerer unmaking star plates would coin three hundred and
thirty-eight an interval against the island's whole supply of twenty.
Four coins cannot outrun anything.

What a citizen buys with the difference is not having to walk, which
was always the rule; it is simply now true of a star plate as well as
a log. Valuable things deserve the walk, and nobody will unmake good
gear for four coins -- they will carry it home through the Wilds,
which is the risk that made the Wilds worth having.

Alchemy is ungated because magic had no beginning without it. Every
other use of the skill -- pressing a sigil, `still`, `mend`, `anchor`
-- needs quick-stone, and quick-stone lies only in the Wilds. Reaching
magic 30 by the routes open below magic 30 costs six hundred and
sixty-nine of them. That is not a gate but a wall, and it meant a
citizen could not cast their first spell until they had survived the
most dangerous country in the world several hundred times. Alchemy is
where magic begins, on the first log a citizen picks up; the sigil
spells are what it becomes.

It works IN THE WILDS, deliberately. Gold is the one thing death does
not take, so out there alchemy turns what a citizen could lose into
what they cannot -- and that would erase the Wilds if it were free.
It is not free: a citizen submits one input per interval, so a full
pack is twenty-odd intervals stood still in open country. Nothing in
the rules prices this; the tick does. Carry it out, or stand and
convert.

**There is one dragonbow, and every road out of a citizen's hands
takes it off them.** Whoever stops holding it gives it back to the
dragon: they fall to a beast, they fall to a citizen outside the Wilds, they
fall to one inside them and it spills,
they drop it and it rots, they are absent six hours, they are swept,
or they are archived. In every one of those the item is removed as
well as the flag -- the archive route cleared the flag and sealed the
record UNCHANGED, so a restored citizen came back carrying a bow the
dragon had already replaced, and there were two.

**The bow lives exactly as long as the dragon is dead.** It falls when
the dragon falls and goes home when the dragon rises twelve hours later,
wherever it is and whoever holds it. Twelve hours is a possession, not a
punishment: it is yours, it is running out, use it.

An earlier rule kept it for as long as its bearer kept logging in and
took it away only after six hours ABSENT, which punished sleep -- a
citizen went to bed holding the finest thing in the world and woke
without it. It was a clock anyway; only some people were on it.

The objection that rule was written against was that a clock lets
people wait instead of hunt. It does not. Waiting gets you a
four-hundred-and-twenty hitpoint dragon that hits for twenty-eight,
standing between you and the bow exactly as it did the first time. The
clock hands the bow back to the DRAGON, never to the patient -- and
inside those twelve hours the only way to take it from a citizen is still
to take it from a citizen.

**The bow's gambit is the shot nobody should have made.** The
dragonbow reaches nine tiles, four further than anything else, and its
gambit blow takes the DISTANCE it crossed instead of the weapon's own
weight. At touching range it is worse than a dagger; at the end of
nine tiles it is the hardest blow in the world. The reach stops being
a number in a table and becomes the skill.

It is deliberately a fourth KIND of gambit and not a fourth copy of
one: this world's others are two blows (`twice`), off the rhythm
(`now`) and cannot miss (`true`).

And like all of them it is DAMAGE-NEUTRAL at its best and a loss
everywhere else. A gambit spends the arm for this cycle and the next,
so it costs two ordinary blows; the shot is worth exactly ONE ordinary
blow at touching range and exactly TWO at the end of nine tiles, and
the scale is taken from the ordinary blow at the same level -- so it
is neutral at ranged forty and at ranged ninety-nine alike. An earlier
draft added a flat distance bonus to a base the bow's own divisor did
not apply to, which made the gambit better than two shots at every
level below the cap: the answer was always "gambit", and a blow that
is simply better has no moment to choose.

Armour soaks it, as it soaks any other arrow. What an archer buys is
not more damage but all of it at once, from further away than anyone
can answer.

**The dragon sleeps twelve hours.** Its respawn is the bow's whole
life, so the number is the one that decides how often the finest thing
in the world changes hands: twice a day rather than four times. The
clock runs from the kill and not from a fixed hour, so tenures drift
across the day by themselves and no timezone owns the dragon.

**Every taking is announced, not only the first.** The world is told
when the dragon falls, when anyone takes the bow up off the ground or
off a body, and by which of the six roads it went home.

**A tree does not end at one log.** A node gave one thing and slept,
so two citizens at one tree was a RACE: the first took the log and the
second found it asleep. A resource nobody can share is a resource that
pushes people apart, in a world whose best moments are the ones where
they meet.

It also made gathering mostly walking. The nearest other tree is 2.8
tiles off, so at woodcutting fifty-seven with a bronze axe a log was
2.3 intervals of cutting and 2.8 of shuffling to the next trunk:
fifty-five per cent of the work was travel between things that are
identical, which is not the same as the walk being the content.

A node now yields until a roll retires it -- one success in four --
which needs no new field on the node and is decided by the same beacon
as every other chance here. A tree gives four logs on average,
sometimes one, sometimes nine, which is how a tree behaves.

**Wood only where the wood holds it together, and the hard metal
teaches.** A hatchet is a head and a haft, a spear a point and a
shaft, a mell weight on a handle, a crossbow a lock on a stock: take
the timber away and there is nothing to hold. A helm and a plate are
beaten out of sheet and a sword is a blade with a tang, so none of the
three asks for a log -- asking for one to make a breastplate was
carpentry, and it also made the metals disagree with each other for no
reason, a star sword needing no wood while a bronze one did.

And smithing experience counts quick-stone at twice an ore. It counted
ore alone, so a star helm -- smithing forty, magic twenty, two stones
carried out of the Wilds -- taught THIRTY, exactly what a bronze
dagger teaches at smithing one. A stone is the harder metal, mined at
seventy where ore is mined at one, and it comes from the only country
that kills people.

**Every forged thing asks for a smith.** Both metals have a ladder,
and both are built on the same two things: the material a piece eats
and the shaping it needs. Bronze runs dagger and tools 1, spear 5,
helm 7, sword 10, mell 14, plate 20; star runs helm 40, tools 42,
sword and dagger 45, spear 46, plate 50, mell 52, and asks magic as
well. The orders differ between the metals because the entry to each
is whatever is CHEAPEST to make, and in star that is the helm while in
bronze it is the dagger.

Bronze had no ladder at all until now -- a citizen of smithing 1 could
beat out a plate on their first afternoon -- while a window had
invented one and been refusing work the world would have done.

**Nobody is "a keeper".** A `keeper` node may carry a `kind`, and it
is what that person does: banker, merchant, sawyer, shepherd, delver,
miller, quarrier, watchman, wizard, fisher, brewer, innkeeper,
collier, drover, beekeeper, mourner, or one of the six trades a stall
keeps. Fifty-nine people stood about this island under one word, and a
window could say nothing better than "Keeper" about any of them --
which is how a world made by hand comes to read as one made by a
machine.

None of them was invented. A calling is read off what a person already
stands beside and off what their own id already called them: the vault
has vaultkeepers because there is a vault there, and `kpr-fold-shep` was
always a shepherd, in a name somebody chose years ago and then threw
away at the door.

A keeper may also carry NO calling, and fifteen do. They live in a
house, and a house is not a job.

**The monastery, and consecrated ground.** Prayer was the only skill
with nowhere to go: a woodcutter has the Greenwood, a miner the Wilds,
a fisher the water, and a mourner had a verb and buried wherever their
feet happened to be. There is an `ossuary` on the Downs, in a walled
precinct with a hearth, a well, a mourner and standing stones outside
it. Bones buried beside it pay twenty-five where a field paid
twenty. (Since §65e a field pays nothing: bones are laid to rest beside
an ossuary or not at all.)

The quarter is chosen so the place stays a decision. Prayer is
bone-bound, not tick-bound -- burying is one input an interval, so
what limits it is that bones exist only where beasts die, perhaps
sixteen intervals of hunting each -- and against that a walk is small.
A generous bonus would be worth making from anywhere on the island and
the monastery would stop being a choice and become a chore everybody
performs. At thirty-one the walk pays for itself out to about fifty
tiles: hunt the Downs and it is worth carrying your bones in, hunt the
Wilds and it is not.

It stands FORTY-TWO TILES FROM THE NEAREST BANK, and that is a rule
about siting rather than an accident. Bones do not stack, so a vault
beside the ossuary would make the walk a one-time cost and the bonus a
flat multiplier, and the decision would vanish.

**And at mourning one hundred, TWO things survive.** The same rule
deeper rather than a new power: at seventy the dearest priced thing a
citizen carries comes home, at mastery the two dearest do. Still
only priced things, so the old chain, a dragonbow, a sigil and a chart
are exactly as losable at mastery as at one. (Outside the Wilds: §65c.)

**A survey's cap follows the world.** A survey is paid in distance --
forty, and ten a tile from where souls arrive -- and then capped. The
cap was eighteen hundred, which the sum reaches at a hundred and
seventy-six tiles: exactly right for a world of 320 by 200, whose far
corner sat a hundred and eighty-nine tiles out. Tallyholm was then 896
by 512 and its furthest walkable tile four hundred and forty-seven
away, so for four foundings MORE THAN HALF THE ISLAND paid what a
middling walk paid, and nothing said so.

The cap is derived from the world now -- souls arrive at the middle,
so the furthest anywhere can be is half the longer side -- and it
cannot go stale again whatever size the next world is.

**A sigil in the binding.** Fletching's endgame -- the finest bow and
the finest stave in the world -- was made from heartwood alone, by
somebody who never left the safe country. Everything else of that rank
costs the Wilds: star gear eats quick-stone and every spell eats
sigils, which ARE quick-stone. The heartwood line ate nothing, so the
peaceful trades and the dangerous ones never had to meet. Both now
take one sigil, which is three stones mined at seventy in the one
place that kills people.

**A dragon is worth something to the people who killed it.** Four
hundred and twenty hitpoints and twenty-eight a blow, and it dropped
two bones and an ore -- less than a skeleton knight. It is not a fight
one citizen wins, and everything it gave was a bow that ONE of them
could carry and which goes home in twelve hours; there was nothing for
the others to divide.

It drops six quick-stone and a set of DRAGON-BONES. The stones are the
Wilds' own currency, so a party splits something every trade in the
world wants. It drops THREE sets, so a party has something to divide: one set among
four citizens is an argument, not a reward.

**Dragon-bones teach a thousand times a goblin's, because bones do not
stack.** Prayer is 521,377 ordinary bones to ninety-nine and a pack
holds twenty-four, so buying the road is twenty-one thousand separate
trades: impossible rather than expensive. A rich citizen could not
spend their way to ninety-nine however much gold they had, which makes
gold worth less and makes the longest road in the world unbuyable
instead of dear.

Dragon-bones are the compressed form -- what noted items would have
been, without inventing notes.

The number is set from the DRAGON'S CLOCK rather than from the bones.
One dragon is worth a little under two per cent of the longest road in
the world, which puts a whole ninety-nine at fifty-eight dragons:
twenty-nine days if every one of them falls on time and every set goes
to a single buyer, and nobody's world works like that. Call it a
season of outbidding every other mourner on the island. A route that
cannot be completed is not a market, it is scenery.

A keeper pays five hundred, far under what the thing does -- three
thousand ordinary bones fetch six thousand. The keeper is the worst
buyer in the world for it and another citizen the best, which is how
every good out of the Wilds is priced here. The longest road in the world stays
long; it simply now has a reason to pass through the most dangerous
ground.

**A tool that good is worked toward, not given.** The heartwood bow is
fletched at ninety and drawn at ranged forty. The heartwood staff was
fletched at ninety and held by ANYBODY -- and it halves the cadence of
a transmuting, so one handed to a citizen of magic one halved their
whole road from the first interval, three hundred and forty-eight
hours to a hundred and seventy-four. It asks for magic seventy now.

The number is a signal rather than a pacing lever, and that is worth
saying plainly so nobody later mistakes it for balance. Experience is
exponential, so a gate low down covers almost none of the road: at
forty the staff opens after 0.29% of the way to ninety-nine and the
journey is 174 hours, which is exactly what NO gate gives. Seventy is
5.66% of the way and costs ten hours in a hundred and eighty-four.
Only eighty-five would truly pace it, and eighty-five is where the
stilling lives; a second thing there would dilute the one capstone
magic has. What keeps this staff rare is that somebody must reach
fletching ninety and spend two heartwood on it -- the level only has
to say what kind of thing it is.

The plain staff and the wand stay open to anyone: the staff is a
modest thing cut from one log, and what a wand does is gated by the
spells themselves, which want fifty and eighty-five.

**A beacon is a public work, not a ladder.** A watchfire paid two
hundred a log: EIGHT TIMES what those same logs pay in woodcutting and
five times an ordinary fire, thirty-seven hours to ninety-nine against
two hundred and ninety-five for the axe that fed it. It was not a way
of doing firemaking, it was the only way, and it broke the rule the
rest of this world keeps -- a master gets more from an hour, never a
shorter road.

Twenty a log, and one more for every interval it burns: a fair premium for
tending a thing the whole country can see and which costs ten logs to
raise. About a hundred and twenty hours to ninety-nine, in line with
everything else. The gate moves to EIGHTY: at sixty it opened after
four hours of ordinary fires, so almost the whole skill was watchfire;
at eighty it takes about twenty-eight, and the beacon is what a
practised firekeeper graduates to.

A log fed to a full fire is still fed. The stoke was refused outright
once the fire was at its cap, which spent the citizen's whole interval
on silence. The work was done and the log was cut; the fire simply
cannot hold more burn, so it takes the log and the firekeeper earns.

**A master surveyor comes home with something.** Not the lifted cap:
that was a stale constant, and a bug is fixed for everybody rather
than sold back at ninety. From ninety, ANY rumour yields a chart, where an
ordinary surveyor gets one only from the rare rumour that is about a
waystone -- and NOT merely a waystone the surveyor lacks. Reaching
ninety takes about two thousand surveys against twenty waystones, a
hundred apiece, so a master learned the last of them long ago; a
mastery that only filled gaps would have been worth nothing at all.
A chart is not for the person who drew it. It gives the one skill with no output an output, and one
that is already tradeable: a chart is worth something to somebody who
would rather not walk.

**The deep broth (v0.85).** A deep fish already brewed -- into
ordinary broth, five, the same as any fish out of the shallows, so a
master fisher's catch was worth no more in a pot than a beginner's. At
brewing NINETY it makes a deep broth instead, which heals eight and
stacks. The same shape as woodcutting ninety giving heartwood where a
lesser axe gives logs.

Eight and not ten, so the cooked deep fish stays worth cooking: ten in
one slot against eight that stacks is a real choice, and ten against
ten is not. The ladder stays evenly spaced -- four, five, six, eight,
ten -- with no gap wide enough to make the rungs beneath it pointless.

And it is NOT doubled by the ninety mastery. Two eights would be
sixteen against a cooked fish's ten, which would end cooking as a
trade. A deep fish makes one draught; there is no second in it.

**A master brewer draws two.** Brewing was the one skill whose levels
bought nothing at all -- no gate on raising a pot, none on brewing,
none on collecting -- so it rose and the world never changed. At
ninety a pot gives two draughts instead of one, which is the shape
every other mastery here takes: eight arrows from a bone instead of
five, three sheaves from a row instead of two, heartwood instead of
logs. Not a faster ferment. The world does the waiting, and a master
should get MORE from the wait rather than a shorter one.

It suits what brewing is for. A cooked fish is six healing and does
not stack; ale is four and does, so a brewer's whole advantage is what
a pack slot can carry, and doubling the pot doubles exactly that.

**A citizen's stall sells while they sleep.** Every economic rule here
ends the same way: the only sensible buyer is another citizen.
Magic-stone at twenty when a plate wants seven. Dragon-bones at five
hundred when they are worth six thousand. A keeper who, in the end,
was repealed for having a price list at all (§6l). The world is built
to force citizens to trade with each other, and until now that
required both of them awake at the same moment -- and now the stall is
the ONLY asynchronous market there is, which is a weight it was
designed for and should be watched under.

A stall costs **ten `planks` and two `iron-ore`**.

That is the whole of a pack of twelve, so a stall is carried with nothing else. It is
RAISED as an action, twenty intervals of standing at the spot, so
moving or swinging cancels it: that is why nobody can raise one
mid-fight, and why raising one in the Wilds is twenty intervals
motionless with two dozen items on you. One stall to a citizen. It
never blocks a tile, so no row of stalls can wall anybody in or out.

**Stock is one-way.** You may put things in; the only ways out are a
SALE or a SPILL, never a withdrawal. That single rule is what keeps it
a shop: without it a stall in the Wilds is a BANK in the Wilds -- mine
twelve stones, walk five tiles, empty the pack, mine
twelve more -- and the six thousand journeys out of the Wilds
that the whole star economy rests on would evaporate.

**The order of a pile is the world's; the choice is the citizen's.**
`pickup` names a groundId, and it should -- taking the ore instead of
the plate is a decision somebody may want to make. But every window
needs a DEFAULT for a plain click on a heap, and a default is not
neutral: in a race for a spilled pack the window reaching for the
plate beats the window reaching for whatever fell first, which is the
same unfairness as two windows disagreeing about where the Fens are.

**And a window must offer what a script can reach.** `pickup` names a
groundId, so an automated citizen may lift the twenty-seventh thing in
a heap. A window that shows eight and ends with a dead label reading
"and twenty more beneath" is telling a person about an advantage it
will not give them; one that offers only the dearest is worse. Every
window must let a citizen reach anything in a pile, by paging or
otherwise. What may be done by a script may be done by hand.

So `worthRank` lives here. Unpriced does not mean worthless -- the
dragonbow, the old chain, a sigil and a chart are the four rarest
things in the world and no keeper prices any of them, so ranking by
price alone put them BELOW a handful of bones. Forage is the one
unpriced thing that really is worth nothing.

**Anything but the bow.** A stall takes any known good, including the
ones no keeper will price: the old chain, a sigil, a chart. A keeper
declining to price a thing is not the world forbidding its sale, it is
the world declining to have an opinion -- which is the whole reason a
citizen's stall exists.

The DRAGONBOW is refused, for exactly the reason a vault refuses it: a
citizen cannot opt out of being hunted without giving the bow up, and
a stall is somewhere safe. It is also somewhere the dragon cannot
reach -- the reclaim at its rising searches citizens and the ground,
not shelves -- so a stalled bow would outlive the dragon that dropped
it and clear the flag as well. There would be two.

**The price is not the world's business.** There is no cap on the ask.
What a thing is worth between two citizens is the one number here that
no rule should touch; a ceiling would be the constitution having an
opinion about a market it exists to make possible.

**A purchase says whose stall and how much.** `buy {item, from, most}`:
`from` is the id of the citizen's stall and `most` is the most the buyer
will pay. The purchase is refused if that stall is not beside them, is
their own, does not hold the thing, has no price, or asks more than
`most`. If it asks less, less is what is paid. It used to name the thing
alone, and the world chose the first stall beside you by id: between two
stalls, pressing the one that asked four paid nine hundred to the other,
and an owner could raise the ask between a press and its landing. Where
the seller is a trade stall (§6l), which belongs to nobody, `from` is the
empty string.

**What a shelf holds is an item.** A hood, a fall stone and a waystone
chart are names with a key or a place written into them, not members of
the item list, and a shelf refuses them.

**An empty stall stands, unbound and unpriced.** It falls on its
OWNER'S clock -- three days from their last attention -- not on the
shelf's, so selling out does not knock it down. It is free to be
restocked with anything: a stall is not married to the good it sold
first.

But the ask does not outlive the stock. Sell two hundred logs at two,
restock with quick-stone, forget, and the stones would go for two
apiece in silence -- so emptying the shelf clears the price, and the
owner must name one for the thing actually on it. A stall newly raised has
no price either. An unpriced stall
sells NOTHING, which is also what a stall raised and stocked but never
priced does: it would otherwise hand its stock out for free, which is
the opposite of what somebody who spent a pack on it intended.

Only the owner collects the takings, alive or dead -- a stall is the
one thing in this world that death does not reach. Three days
untouched and it falls: the coin in it goes to its owner, wherever they
are, and its shelf spills where it stood on the
ordinary hundred-interval clock: two citizens standing over it for the
whole minute could save two hundred, one could save half. The state is
public, so everybody can read the clock on somebody else's stall. An
abandoned one is an appointment, and in the Wilds it is an appointment
where the other guests may kill you.

**A brewhouse is not world furniture.** `brewpot` carries `by`, the
citizen who raised it, so the generator cannot place one and does not
try: brewing is the single trade whose premises a CITIZEN builds, in a
house they have made their own. The Lantern has a hearth and an
innkeeper; whether it ever has a pot is somebody's business and not
the generator's. The world holding none is the rule working, not a
thing left undone.

**Every keeper carries a name, and every window says the same words.**
A citizen looking at somebody reads `Name, the calling` -- "Rosamund,
the banker", "Oberon, the wizard" -- and for somebody with no calling,
the name alone. The names have been on the nodes since the fourth
founding; no window looked at them, and each said "Keeper" instead.

The wording of a calling is fixed HERE, in `CALLING_NAMES`, and not in
any window's private table. It is not a rule about the world in the
way a price is, but it is a rule about the world's NAME for a thing,
and a citizen's name for their neighbour should not depend on which
door they came in by. A window that renders different words is wrong
on the same terms as one that draws the Fens in the wrong place.

**A palisade is not a house wall.** `palisade` is the node a fortified
town is built of: it blocks exactly as a `wall` does, nothing is
walkable about it, and it carries no roof. The town drawings have
always told the two apart -- `%` for a town's outer work, `#` for a
building -- and the legend flattened both, so four hundred and
seventy-eight tiles of boundary across Anchor, Norwick, Thornbury and
Cragfoot stood as domestic masonry. Nothing about movement changes.
What changes is that a citizen can tell a wall they live behind from a
wall they shelter behind.

**And the node is called what it looks like.** This was `rampart` until
now, and a rampart is earth and stone: the thing a garrison stands
behind. Every window drew it that way, and none of them ever made it
look like anything but a castle dropped round a market town. The
drawing was changed to what a town of this size would actually have
raised -- split oak, driven, pointed at the top -- and at that moment
the world's own word for it became wrong.

That is a rule, not a nicety. The paragraph above about `CALLING_NAMES`
settles it: the world fixes the NAME of a thing and a window may not
disagree, which cuts both ways. A window that draws timber where the
constitution says stone is wrong in exactly the way a window that
renders a different word is wrong. So either the drawing goes back to
stone or the word follows the drawing, and the word is the cheaper of
the two to be honest about.

**A harmless creature may still come at you.** Beasts only set about a
citizen in the Wilds, the Crags and the Moor -- the settled country
does not hunt anybody. That rule exists to keep people safe, so it
does not bind a creature that cannot hurt them: a `harmless` beast
follows its aggro wherever it lives. A shore-crab will bustle across
the sand at a citizen and swing at them and never once land a blow,
and teaches nothing for the trouble. It costs a citizen nothing but
company.

**Unmaking at range, which is denial and not theft.** (The instrument
has since moved off the heartwood stave and onto the goo staff, and
gained an opposite verb beside it -- see §6bn. Everything below is
otherwise unchanged.) A citizen falls
and their pack spills; the one who felled them walks over to take it.
Five tiles off, a citizen with the staff burns a sigil and
the pile is simply GONE -- the plate, the sword, the stones. Nobody
gets them, the caster least of all: no coin comes of it, because the
thing was unmade rather than sold, and unmaking somebody else's spoil
must never be a living. What the caster gets is the practice, twenty-
five, and whatever they wanted from denying it. It is not announced:
a spell cast on every spilled pack would be a drumbeat nobody could
read past.

With ONE exception. The dragonbow cannot be unmade -- there is one and
there will only ever be one -- so it goes back to the Wilds instead,
by the sixth road home, and the island is told. Somebody spent three
quick-stone to deny a dragonbow; everyone should hear about that.

A sigil is three quick-stone out of the Wilds -- sixty gold of
materials no keeper will sell -- against the seven gold a beginner's
goblin drops. It costs nine times what it would deny them, so it
cannot be used to torment newcomers; against a quick-plate lying in the
grass it is very much worth doing, which is the fight where it
belongs. The stave WAS the instrument because the stave is what alchemy
is done with -- and that turned out to be the argument against it, since
it made the alchemy pace tool the thing that destroys other people's
goods. §6bn moves the verb to a staff that does nothing else.

*(Repealed by §65c: there is no Brand, and nothing comes home from the Wilds for anybody.)*

**A keeper will not deal with the branded.** Strike first in the Wilds
and the mark rides on you for fifteen minutes -- and until it cools,
no keeper in any town will take your money or your goods. **And the waystones will not take them.** You may still vault goods, still
fight, still trade with another citizen. What you may not do is turn
what you took into anything, or leave quickly.

A keeper's refusal punishes somebody who needs a keeper, and a citizen
of any standing does not -- they sell to each other -- so the mark cost
the people it was written for the least. (With the keeper out of the
goods trade entirely (§6l), the refusal now bites on the stalls, the
waystones and `deliver`: a branded hauler cannot discharge a
consignment until the mark cools, which is the sharpest edge it has
ever had.) The stones cost everybody the same thing:
strike first and you WALK home, for fifteen minutes, carrying whatever
you took, through exactly the window in which the person you struck
and their friends might like a word. The Brand makes you catchable,
which is the social enforcement it always meant and never had.

**And a marked citizen is already provocation.** Striking somebody who
wears the Brand does not brand you. The rule marked you unless your
target was ALREADY swinging at you by name, so chasing a raider marked
the posse exactly as it marked the raider: the law punished justice
and crime alike, and the only safe answer to being robbed was to let
it go, which is the opposite of what the mark is for.

**And prayer does not cover the marked.** This is the one that
matters. A citizen who struck first walked away with the two dearest
things in their pack -- often the very things they had just taken off
the person they struck. The victim lost everything; the raider was
insured, by a skill about making peace with dying. For fifteen minutes
prayer holds nothing back, whatever level it has reached.

The keeper's refusal is an errand and the closed stones are a walk;
this is the danger. You carry what you took with nothing protected,
and anybody may take it from you at no cost to themselves. The Brand
does not punish. It withdraws a protection and lets the world do the
rest.

So for fifteen minutes a raider may be hunted, in the Wilds, by
anybody, at no cost. That is the danger the mark never had, and it
costs the world nothing outside the one country where blood is already
legal. Nothing follows them into a town: no guard draws on them and no
citizen may strike them on a road. The Wilds judge what happened in
the Wilds.

Trade between citizens stays open, deliberately. A keeper refusing is
the town's judgement; whether another citizen deals with you is
theirs, and taking that decision away would remove the very thing the
mark exists to provoke.

The Brand was evidence and nothing else: a mark that existed only if a
window chose to paint one, and for four foundings not one of them did.
A rule a window may quietly decline to enforce is not a rule; it is a
suggestion the engine makes about art. Now it costs exactly the thing
a raider wants, and it costs it in public. Its purpose is unchanged --
a raiding party still marks itself and cannot deny having been one --
but the marking no longer depends on anybody's goodwill to exist.

**You cannot be paid twice for one interval.** A gather is an ACTION:
it runs on by itself and costs no input once given. An instant deed
costs the input. So a citizen who set a pickaxe going and then
transmuted, fletched, smithed, cooked, buried or pressed a sigil was
earning TWO skills at full rate from one interval, for as long as the
rock lasted -- and every one of those left the action running. Only
drinking, mending and the stilling stopped it, and those three are the
ones that teach nothing.

The line is what a deed TEACHES. A deed that pays experience ends
whatever else was running; eating, drinking, picking a thing up,
banking and trading do not, because they pay nothing and a citizen
should be able to eat without losing their tree.

**The mark and the answer live in one place (v0.86).** `brandedUntil`
was assigned in exactly one line of the engine, inside `attackp`. The
`gambit` handler dealt damage, killed, spilled packs and ended
fights, and never branded -- and carried no copy of the retaliation
that makes a struck citizen strike back. Measured: identical kill
speed, no mark, and no damage taken, because the victim never
answered. Every §2b enforcement hung off that one line, so a band that
only ever sent `gambit` was invisible to the law. Both paths now call
one helper, and a third way of hurting somebody will call it too.

**A pack spills to a key nobody else can take.** Both PvP spill sites
keyed ground piles by `g{tick}-{count of the ground}` -- the only
positional key in the engine, where dropping uses
`g{tick}-{pid}-{slot}`. If the ground SHRANK between two spills in one
interval, the second reused the first's key and destroyed it: a
gambit kills one citizen, somebody picks up an unrelated pile, an
attackp kills a second, and the first pack is gone. Griefable, since
inputs apply in sorted playerId order and a patient griefer can grind
a key that sorts after a killer's. Content-addressed now, like
everything else on the ground.

**Accuracy is a ratio, and armour is in the roll.** The old
`clamp(128 + 4*(atk - def) + acc, 16, 240)` saturated at a
twenty-eight level gap, so against a ninety-nine attacker DEFENCE ONE
THROUGH SEVENTY-ONE WERE IDENTICAL -- seventy levels bought nothing --
and it was symmetric, attack fifty through seventy-one all sitting at
6.3% against a master. Against a weak target everything clamped to the
ceiling, so weapon accuracy stopped existing and the table collapsed
to maxHit over cadence.

Ratios asymptote instead of clamping, so every level keeps buying
something. And armour makes a citizen HARDER TO HIT rather than harder
to hurt: the flat two-a-piece soak against a maxHit that never passes
fourteen made a quick-clad duel a minute of swinging for single-digit
hits. A miss is dramatic; a two is not. The same duel now lasts about
as long and reads as "miss, miss, THIRTEEN".

It repairs the mell without touching the mell, whose whole problem was
that low accuracy was punished twice -- once in the roll and again by
a soak its slow cadence could not out-pace. The beasts roll on the
same ratio, so steel does not work one way against a citizen and
another against a wolf. Fire is the exception it always was: a breath
cannot be dodged, and that is now the whole of its privilege.

**Steel is heavy.** A substantial suit -- a full bronze one, or any
single quickmetal piece -- adds ONE interval to a weapon's cadence.
Armour that only helps is not a choice but a checklist; everybody
wears the best they own and going without is a handicap rather than a
build. Measured at ninety-nine with star swords: the naked citizen
deals 0.99 a tick against a full suit, the clad citizen 1.07 against
bare skin. Nine per cent, which is a real choice rather than an
obvious one.

**A gambit is neutral over time and a burst in the moment.** It
spends the arm for this cycle and the next, so it costs two swings and
delivers two: a quick-dagger at ninety-nine lands 1.612 a tick either
way. What changes is WHEN -- twelve blows spread evenly across
twenty-four intervals, or the same twelve delivered in six pairs.

A review found gambits damage-NEGATIVE at 1.47 against 1.84 and
concluded that no burst was possible in this world, recommending a
regenerating pool as the only way to create one. A pool was built on
that finding, and the finding was an artefact of defect 1.3: the arm
was spent for `every + 1` because the handler wrote `s.tick + every`
after `s.tick` had advanced. One off-by-one, and a design that worked
looked like one that could not.

The pool is repealed. It made a gambit damage-POSITIVE when banked --
the one property this design exists to refuse -- and once chaining was
closed it produced exactly the rhythm the arm already produced. The
lesson is worth more than the mechanic: A MEASUREMENT TAKEN OVER A
DEFECT WILL RECOMMEND A FEATURE TO FIX THE DEFECT. Repair first, then
measure, then design.

Spending the arm into the future is also what stops `now` chaining. It
may interrupt the recovery from an ordinary SWING -- that is what it
is for -- but never a second gambit. One interruption, then the full
price.

**And no gambit may follow another.** Spending only the swing it
replaces is right for the ordinary rhythm and it silently unlocked
CHAINING for `now`, whose whole nature is ignoring a recovering arm:
from a full bar that was six mell gambits in six intervals, about a
hundred damage, which is not a burst window but a deletion. A gambit
has its own clock -- one per cadence, whatever the arm is doing. The
interruption `now` exists for still works; a second gambit on top of
it does not.
Two can be banked over a minute and unloaded together. The sustained
rate is unchanged, since regen allows one gambit per thirty-five
intervals; what it buys is a MOMENT, and a moment is what makes a
fight a story.

**Strength is its own skill.** One skill drove both how often you land
and how hard, so every fighter in this world was the same fighter
further along. Attack decides the ROLL and strength decides the BLOW,
and a landed blow teaches both, split evenly. Ranged keeps both for
itself: a bow's draw is the same muscle as its aim.

This is what makes ninety-nine strength at seventy-five attack a
different citizen from the reverse, and with the ratio and the cadence
above it is what finally makes a low-defence build expressible rather
than merely worse. There is still deliberately no combat level; what
the constitution owes a pure is not matchmaking but VIABILITY.

**A flail goes round the roll.** Its whole identity was ignoring the
soak -- "the only weapon in the world that ignores this subtraction",
paid for with the lowest base damage of any steel. Moving armour into
the roll deleted that in one line. The translation is exact: armour
used to subtract from the blow and the flail went round it; armour now
subtracts from the CHANCE, and the flail goes round that. A citizen in
full quickmetal is as easy to hit with a flail as a naked one.

**A mending has a rhythm.** It healed twenty, cost a sigil and had no
rate at all: twenty-seven sigils is five hundred and forty extra
hitpoints, and survival against the best weapon in the world went from
thirty intervals to a hundred and eighty-four. A mender cannot win,
because casting spends the arm -- but two prepared citizens could not
resolve a fight at all, and that was the binding constraint on the top
of this world. Twenty-five intervals between mendings, sent or kept.

**A deed is done where people can see it.** An `action` is something a
citizen is in the middle of, and has always sat in the state for every
window to draw. A deed that finishes inside ONE interval left no trace
at all -- eating, drinking, burying, transmuting, pressing a sigil --
so they were invisible to everyone but the doer.

A citizen carries `deed`, one word, set on the interval an accepted
input lands and cleared at the top of the next. Fourteen bytes on the
interval they act, against a citizen record of six hundred.

It matters more than its size. Watching somebody eat mid-fight is how
you know they are in trouble; watching somebody stand at the Brandline
and unmake a haul is a thing people gather to see. A world whose deeds
are private is a world of people standing still and quietly getting
richer -- and every window reads it, so no window has to be clever
enough to infer a deed from a skill going up.

**Seventy-two acts are recorded, and twenty-one are not.** The first version of
this list held only the deeds that PAY, and for a long time that was
all the world wrote down. Everything else a citizen performs inside one
interval went unrecorded: a gambit, all four spells of the barrow book,
swearing a calling, drawing a bow, sailing, every craft at a workshop
and every act at a market stall. A citizen could stand at a furnace all
evening and nobody passing could tell.

The rule is whether somebody standing beside them would see it. That
takes in the crafts, the market stall, money changing hands, a trade
closing, goods given up at an ossuary, a consignment coming home, a
master taking somebody on, the two of them parting, a keepsake had from
the midwinter fire, a price put on a stall, and the four spells of the
barrow book, which are spoken aloud and do harm. It leaves out talk and
bookkeeping: an offer made or withdrawn, who you follow, who you count a
friend, what you call yourself and what you choose to wear. Two of those
are nobody else's business, and a world that published them would be
worse for it. `gather`, the two attacks and raising a stall are left out
for the opposite reason: they set an `action`, which the world has
always shown, and recording them as well would say an act happened on
one interval when it happens on many.

**One of the seventy-two is not a verb.** Taking forage arrives as
`pickup`, and nothing about it is a pickup: it never enters the pack,
it cannot be held, banked, traded or priced, and taking it is eating
it. Filed as an ordinary pickup, a citizen stooping to eat in the
middle of a fight was indistinguishable from somebody pocketing a log,
which is exactly the reading this word exists to give. So the handler
overwrites the deed with `forage` after the act, at the only point the
world knows which branch it took. It is the single place where the
world names a deed for itself rather than copying the input.

**Forage is eaten where it lies.** A goblin, a wolf or a bear may
leave `forage` when it falls -- about a third of the time. A troll, a
skeleton-knight and the dragon never do, and that is a rule and not an
oversight: those three are the Wilds, and everything about the Wilds
is that it does not help you. No recall out of it, no keeper, no well,
and nothing growing where a thing dies. The settled country feeds a
citizen at four hitpoints; the Wilds do not. It cannot be picked up, banked, sold, traded or priced: taking
it restores six hitpoints on the spot, needs no free slot and no
gullet cooldown, and it rots in fifty intervals -- half of what
anything else on the ground lasts.

It is the only thing in this world that is not inventory. Everything
else a citizen touches is a number moving between a pack, a vault, a
shelf and the ground; this exists on a tile and only for a moment. A
fight therefore has geography: the ground where a beast fell is worth
something and the ground ahead is not, and a citizen at four
hitpoints has a reason to look at where they are standing rather than
at what they are carrying. Its worth is TIMING, never throughput --
which is why it heals a fixed six and why nothing can be stockpiled.

**A KEEPER BUYS NOTHING.** There is no `sell`, no shelf, and no purse.
A `store` is a counter where a consignment is signed, carried to, and
discharged (§11), and it is nothing else. The only bid the
constitution still makes on a citizen's goods is alchemy's flat four
(§6dc), and four coins is a mercy for what you would otherwise drop,
not a market.

Three drafts of a keeper failed, and they failed in the same
direction. A store that conjured what it paid was a mint with no
ceiling. A store with a purse of twelve hundred, recovering two an
interval, was a money supply of about twelve gold an interval for a
whole island -- until the accrual was removed and the sentence
describing it was not, at which point the keeper economy of Tallyholm
was worth eight thousand four hundred coin FOR THE LIFE OF THE WORLD.
Measured: one star plate per store, ever. And underneath both, a
`sell` that read the whole stack at one bid, where alchemy has always
taken ONE FROM THE STACK, NEVER THE STACK -- so a brewer holding a
thousand ale emptied a till in a single interval.

The fault common to all three is that a fixed price list under any
mint at all breaks in exactly one place: the shelf. A citizen sells a
star plate for nine hundred and anybody may buy it back for nine
hundred and ninety, so as gold accumulates the keeper's shelf becomes
a free-gear dispenser and the star economy evaporates without anybody
mining a stone.

So the keeper is out of the goods trade, and what a raw thing is
worth is settled between citizens at a stall (§6al) -- which is what
this section has claimed since it was written and never once
enforced. **The only sensible buyer is another citizen** is now a
structural fact rather than an aspiration.

What this costs is the newcomer's first sale, and what it buys is
every sale after it. A pack is twelve slots and a walk, and with
no counter paying a guaranteed two coin for a log, whether a log is
worth carrying home becomes a question a citizen actually answers. A
smith who wants iron must mine it or find a miner. That is the
two-halves rule (§6bt) applied to the basic economy instead of only to
the endgame, and it is the trade this world has been reaching for
since it had one.

**The store makes nothing, and now it takes nothing either.** The
keeper's own goods went first -- seeds were the last of them, and they
belong to the seedsman at Hollybarrow now -- and the shelf followed.
What remains is a counter: the place a consignment is signed, carried
to, and discharged (§11), and the fixed point the drawn routes run
between. A store is a PLACE, not a market. The market is the stalls
citizens raise (§6al), and the gold sink that the keeper's spread used
to be is now the stall premium below, which is destroyed entire
because there is no till behind a stall to credit.

What follows from this is the point of it. Farming now BEGINS
somewhere. A citizen who wants to grow anything walks to Hollybarrow
first, and afterwards knows for the rest of their life what
Hollybarrow is for. Nothing in the rules compels anyone to gather
there; the geography does it, which is the better way.

**A town has stalls, and they are dear.** A `stall` node bears a
`kind` -- `lumber`, `delve`, `arms`, `armour`, `bows`, `seed` or
`fisher` -- and sells that trade's basic gear from nothing, adjacent, at roughly twice what
the same thing costs elsewhere. It buys nothing: a stall is where a
thing comes FROM, and with the keeper out of the goods trade it is the
only place in the world that sells from nothing at all.

The premium is not an oversight. A stall does not compete with the
market, it competes with WALKING, and it wins by always being there
and always being the same. What it sells a citizen will stop needing
within a month; that is intended. Its purpose is to make a building
worth knowing, so that "the axe man in Greenhollow" becomes a fact
somebody carries around, and a fact you carry is worth more than the
coin it costs.

**Five of them keep one dear thing as well.** A steel hatchet or a
steel pickaxe at 250, an oak rod at 200, a steel helm at 450 and a
steel sword at 600. The dearest good at a stall used to be thirty
gold, and a stranger had ten times that within the hour and nothing to
want. This is something to save for. It is priced at five to ten times
what the thing is worth, so a smith with one bar of steel undercuts it
easily: the stall is the price that is always there, never the best
one. There is still one stall of each kind, so the walk is the same.

Nothing rare is sold at a stall, ever: no star gear, no bow-strings of
heartwood, and no ARROWS. Arrows are meant to be hard to come by, and
a stall selling them from nothing undoes that in an afternoon -- there
is no stock to run out. The fletcher sells the bow; a citizen makes
their own shafts, which is what fletching is for.

**The well restores.** A citizen standing adjacent to a `well` may
`drink`, and is restored to full hitpoints, unless they are withered. The
well is then dry for `WELL_DRY` (100) intervals, for everybody. There is
no other cost. The price is already paid in geography: wells stand in
settlements, settlements are tens of tiles from anywhere worth
hunting, and a citizen moves one tile per interval. Against food that
restores three to ten while you stand where you are, walking home is
never the better trade -- so the well is not a combat tool and cannot
be made into one. What it is instead is a reason for a town to be
somewhere a citizen RETURNS to: drink, restock, go out again. Before
this, home was only where the vault was.

A note on what is NOT here. No cooldown field guards this, and that is
deliberate. A rule that guards against a behaviour geography already
prevents costs a field in every hash, in every validator and in every
window's idea of a citizen, forever, and buys nothing. If it ever
proves otherwise, a later founding may add one.

**A citizen may choose their own face.** A player carries an optional
`look`: a single integer, 0-255, set by the `set_look` input, free and
changeable at will. The engine never reads it and no rule depends on
it. It is a SEED, not a description -- deliberately not a set of named
features, because a window told "hair: brown" is being told in some
other window's vocabulary, and the windows of this world do not share
one. A terminal has a letter where a lit window has a coat. So the
world records only WHICH person this is, and every window says it in
its own language. Absent, a citizen's appearance derives from their
key, as it always has. This is 5a's own argument applied to a face:
what everyone can see about a person belongs where everyone can read
it, and not in one browser's local storage.

**A struck citizen strikes back.** In the Wilds, when a citizen with
no combat action of their own is hit by another citizen, they
automatically engage their attacker. Flight remains possible: any
move breaks the engagement, at the price of a parting blow (§2b-vi), and
the boundary still protects whoever has crossed it.

The same is true of beasts, anywhere. A citizen with no combat action
of their own who is struck by a beast engages that beast, and keeps
engaging it until it falls or they move. This was written of citizens
alone for four foundings and left out of the beasts for no recorded
reason, so a person fought back on reflex against a person and stood
still while a wolf ate them. It is one rule, and it belongs to
everyone: a window that supplies it for its own users is deciding a
citizen's reflexes by which window they chose, and that is not a
window's to decide.

## 2h. The real world: the river, the sea, the mountains

The founding grows to 192 x 96, and gains geography that ROUTES:

**The river** rises in the northern mountains east of Anchor and winds
south to the great lake: a chain of water, impassable and fishable
along its whole length. Where the roads meet it, **bridges** stand:
the road wins, the water flows beneath. **The sea** bounds the east:
the last three columns are open water, and Eastmere is a coastal town.
**The mountains** span the far north on both sides of Anchor: rich in
ore, richer in quick rock. The deep forest, the highlands, the cave,
Stillwater, and Milbrook keep their places, scaled. The Wilds grow
with the world: `x in [1, 34], y in [1, 22]`.

## 2i. Norwick and the wider world

The founding grows again, to 288 x 144, lengthening every road the
constitution already draws. Fixed near the Wilds' southern border,
at `x in [36, 50], y in [24, 36]`, stands **Norwick**: a walled
garrison town, smaller and grimmer than Anchor, built for one reason:
holding the line against the lawless quarter at its back. Walls
trace its perimeter, broken by a gate in the south wall flanked by
guards; **no mob may enter its bounds**, the same law that protects
Anchor. Inside stand a vault, an anvil, hearths, a well, and
farming plots. Outside its walls, on the side facing away from the
Wilds, a small quarry supplies the ore a garrison spends on itself.
Norwick is reached by leaving the king's road on foot; no path is
drawn in state, as ever, only the town itself is law.

New inert node type: none (Norwick reuses `wall`, `guard`, `vault`,
`anvil`, `well`, `hearth`, `signpost`, `rock`, `plot`). New founding
constant: a second mob-forbidden rectangle, checked alongside
Anchor's wherever the wander rule applies.

## 2j. The road learns to bend, and the world to feel walked

The founding grows once more, to 320 x 200, calibrated rather than
guessed: at one tile per interval, Westhearth to Eastmere along the
full breadth of the road is a three-minute walk, Anchor to Stillwater
under two, the shortest hop under a minute. Distance in tiles **is**
distance in seconds; a founding's dimensions are now chosen against
that arithmetic, not eyeballed.

**The road bends.** `trailYAt(genesis, x)` replaces the flat trail
row: true and level through every settlement and the river crossing,
it winds through open country between them on a seeded curve, same
treatment the river has always had. Nothing paints the road as state;
windows compute the curve themselves, as they already do for the
river.

**The hamlets stop mirroring each other.** Westhearth keeps its
modest vault-and-anvil founding. Eastmere trades its anvil for a
store and two dockside fishing spots: a port, not a second
Westhearth. Anchor gains a second forge and its own store: the
capital both smiths and trades. Milbrook keeps no forge at all: vault,
well, hearths, plots, nothing else: a farming town and only that.

**Danger now shows before it bites.** Approaching the mountains, the
Wilds, or the cave, trees thin probabilistically the closer a tile
sits to the boundary, and bare rock backfills the gaps: the ground
tells a citizen they are leaving the safe country before any wolf
does. This is a founding-time density gradient, not a client tint:
the thinned tiles are genuinely treeless in every node's state.

**Growth clusters.** Trees, open-field rock, and goblins no longer
seed independently across their whole range; each kind rolls a
handful of cluster centers first, then place mostly near one of them.
Woods read as woods, and goblins keep camps, not a uniform sprinkle.

**Landmarks (§3, node field `text`).** `addNode` now accepts an
optional extra-fields object, merged onto the node. Signposts carry
a `text` field: unique flavor per post, shown on interaction, in
place of one generic message repeated at every post. Eight stand
along the founding's roads, plus two solitary `wall` nodes standing
alone in open country as ruins: nothing built beside them, on
purpose.

New founding constant: none. New node field: `text` (optional,
currently used by `signpost`).

## 2k. Waystones, repealed: the road remembered who walked it

**REPEALED FROM v6 ONWARD. THIS WORLD HAS NO WAYSTONES**, no `waystone`
nodes, no `recall`, and no attunement. The repeal is stated first because
the rule it repeals ran for eighteen lines beneath it, in the present tense,
and anybody reading this document top to bottom built a travel network out
of it.

Earlier worlds (v0.42 to v5) keep their waystones forever, because the
genesis is the world, so the rule below is still law in those and is written
as it stood.

~~Each settlement holds a **waystone** node. Stand orthogonally beside one
and you **attune** to it: its id is appended to your `attuned` list, and
the world remembers it forever. Thereafter `recall {to}` steps you out of
the world beside one waystone and back in beside another you have walked
to: instant, free, no material spent. Convenience, not power.~~

~~Two rules keep it honest. You may only recall to a stone you have
**attuned**, so the first journey to any place is always made on foot and
the world still feels walked. And you may **never** recall while inside
the Wilds: magic will not carry you out of danger you chose to enter. The
slow road stays open to everyone; the waystone only spares you the
re-walking of ground you have already earned.~~

~~New node type: `waystone`. New player field: `attuned` (array of waystone
ids, defaults empty). New action: `recall`.~~

**Why it went.** Tallyholm removes the travel network entirely.
The reasoning is the whole thesis of §2o: this world is built on the walk,
the ore hauled to the anvil, the market walked to, the seam reached, and
hauling (§11) is an entire trade built on the length of the road. A network
that let a citizen skip the road would dissolve the gathering it exists to
create, and would pay a hauler for a journey nobody took. The road IS the
content. v6 seats none, and any stray `waystone` a frozen
town-drawing would place is converted to a standing-stone landmark before the
world is sealed.

## 2l. The Expanse: every direction means something

The classic world says "a safe town, then danger", a radial gradient,
the same whichever way you walk, which is why it can be large without
ever becoming a place you *know*. The second generator,
**`interval-expanse-v1`**, says something else: **every direction means
something.** North is wood, east is stone, south is water, west is
danger, and the middle is home. A citizen holds that in their head
after one walk and still has it years later, which is the point of a
world you return to rather than a level you finish.

**Determinism is stricter here than anywhere.** Expanse terrain uses
only operations IEEE-754 requires to be exactly rounded (`+ - * /`,
`Math.sqrt`) over an integer avalanche hash, never `Math.sin`, whose
last bit ECMA-262 leaves implementation-defined, and never SHA-256 in
the hot path, so a window can paint the country tile-for-tile without a
crypto library and without going async mid-frame. The classic world's
windows could only *approximate* their river; here the map a window
draws is the map the engine placed nodes on, to the tile. Bends are
built from hashed control points joined by smoothstep
(`meander(g, tag, u, seg, amp)`), which is also closer to how water and
footpaths behave than a sine wave is.

**The five countries.** With `W x H` the founding dimensions and
`cx = floor(W/2), cy = floor(H/2)`:

- **the Wilds**, `x <= round(W * 0.19)`, the whole western march
  (sealed into `genesis.geo.wilds`, because recall and the Brand read
  it as law);
- **the Greenwood**, `y <= H * 0.32`, the north wood;
- **the Crags**, `x >= W * 0.70`, the eastern stone;
- **the Fens**, `y >= H * 0.70`, the southern water;
- **the Heartlands**, everything between, plus the settled disc
  around Anchor where `((x-cx)/W)^2 + ((y-cy)/H)^2 < 0.019`.

**The water.** The great river falls out of the Greenwood, past
Anchor, into the fens:
`riverX(y) = cx + meander(21, y, 46, 26) + meander(22, y, 14, 5)`,
water where `|x - riverX(y)| <= 1`. The southeast is open sea, the
bay, where `x > W*0.80` and `y > H*0.74` and the normalized reach
`dx + dy > 0.55`. Fen pools scatter by hash through the wetland south
of `y = H * 0.66`. `isWater` is the union of the three.

**The seven settlements**, at the compass points a citizen learns
first (position by founding dimensions, `w x h` the walled extent):

| name | kind | at | size |
|---|---|---|---|
| Anchor | capital | `(cx, cy)` | 24 x 14 |
| Greenhollow | timber | `(0.46W, 0.14H)` | 14 x 10 |
| Millbrook | mill | `(0.72W, 0.24H)` | 14 x 10 |
| Cragfoot | forge | `(0.86W, 0.50H)` | 14 x 10 |
| Eastmere | port | `(0.74W, 0.70H)` | 14 x 10 |
| Fenmarch | port | `(0.44W, 0.84H)` | 14 x 10 |
| Norwick | garrison | `(0.26W, 0.46H)` | 16 x 12 |

Every town is walled with a gate at the middle of each face, so no
town is sealed; a wall stops at the water's edge, and where the river
enters a town there is a **watergate** rather than masonry. Every town
keeps a vault, a well, a hearth, and a signpost bearing its name; the
capital adds smiths, anvils, two stores, six hearths, and a guard line;
forges, garrisons, and mills keep an anvil and a smith; ports, timber
towns, and mills keep a store; garrisons muster guards. The settled
country farms: four plots stand outside every wall.

**The roads.** Every road leads to Anchor, spokes, not a maze, but a
world you can navigate by memory. Each spoke is two tiles wide,
carries no nodes (it costs the tick nothing), and wanders by
`meander(g, 90 + i, u, 26, 9)` scaled by the taper
`min(1, min(t, 1-t) * 6)`, so a trail meanders where the country is
open and straightens as it comes in to a gate, meeting its town square
on.

**A bend is a landmark.** A path that wanders for no reason is noise;
a path that wanders around a boulder is a place, and "left at the
split rock" is how people actually navigate. So the bends are computed
first (`roadBendsOf`: every offset of at least 4 tiles, away from the
gates), and the thing being avoided, an old boulder in stone country,
an old tree in green, is placed **on the straight line the trail
declined to take**, which is the physically true position for it.

**Node law.** Ground a node may occupy: in bounds, dry, unclaimed, off
the road, out of every town's walled extent plus one tile. Fishing
waters are *sampled* along the true shore, never paved onto it.

**The beasts, each where it belongs.** Goblins (118) hold the fens and
the south-and-west heartlands; wolves (68) the Greenwood and the fens;
bears (44) the deep Greenwood north of `H * 0.22`; trolls (50) the
Crags and the far Wilds west of `W * 0.09`. Skeleton-knight warbands
muster on the frontier **in companies, never alone**.

**Waystones.** One stands outside every town gate, and frontier
anchors hold the far country: `greendeep (0.60W, 0.08H)`,
`greenwest (0.30W, 0.10H)`, `fensdeep (0.60W, 0.92H)`,
`fenswest (0.28W, 0.88H)`, `baywatch (0.70W, 0.90H)`, and
`crossroads (0.50W, 0.66H)`. Attunement law is unchanged (§2k): the
first journey to any place is always made on foot.

**Founding.** The generator floor is 256 x 160; the calibrated
founding is 640 x 400 via `makeExpanseGenesis`, which also seals the
geography rectangles into `genesis.geo` and retunes watchfires and
survey for a wider, darker country. `interval-classic-v1` remains
lawful: a world keeps the generator named in its genesis forever,
because the genesis is the world. **New foundings use the third
expanse (§2v).**

## 2o. The gathering world: scarce, clustered, and thrice-deep

The sixth expanse (`interval-expanse-v6`, world **Tallyholm**, 896 x 512, ten
towns, seven countries) keeps v5's terrain but rebuilds what grows on it. The
governing idea is **manufactured congregation**: a citizen cannot be counted,
and the tuning cannot be redone after founding, so the world must gather people
by its shape, at every scale, without knowing how many there are.

**Commit to scarce.** RuneScape held four thousand trees and congregation still
happened, at its few scarce willows, while the abundance did nothing. It
stumbled into the pattern without seeing it; v6 does it deliberately. There are
about **fifty gatherable nodes in the whole world**. Every tree in a town
garden, every rock in a copse, every decorative shoal: the thousands that once
scattered the population across the map, is now a **landmark**: it stands where
it stood, as texture, but it grows nothing and cannot be worked. The only places
to gather are the seams the founding placed. A newcomer walks to the grove to
chop, the way they walk to the mine to mine.

**Nine places: three skills, three rungs each, each a real destination.** Every
gathering skill is a journey across the map, not a number that climbs in one
spot. The mid and master rungs are their OWN nodes in their OWN places: the old
trick of upgrading the baseline node's yield at the mastery level is gone,
because a tier with no place of its own is not a destination.

```
woodcutting:  logs (Greenhollow grove) → oak-logs (the oak grove) → heartwood (the deep eastern Greenwood)
mining:        iron (Cragfoot) → coal (the deep Crags) → quick-stone (the Wilds)
fishing:       raw-fish (the ports) → eel (the eel shoals) → deep-fish (the Wilds water at the gibbet)
```

The baseline is a **nursery**: a citizen reaches the mid gate in roughly eighty
minutes, so the crowd at the first grove is always turning over, a shared
starting place everyone passes through, not a cattle-car. The master rung's
placement follows its economic weight: **heartwood** (few need it, a bow, a
staff) sits remote but SAFE in the deep wood, drawn by the length of the walk;
**deep-fish** (food, which everyone in a fight needs) sits IN the Wilds, drawn
by the crowd that dangerous food pulls; **quick-stone** (the late economy's
whole spine) sits deepest of all, the serious expedition.

**The doubled seams: the same good, twice, in the Wilds, priced in blood.** Each
gathering skill also has a Wilds rung that yields the master good **doubled**,
`gallows-oak` (two heartwood), `mother-lode` (two quick-stone), `gibbet-shoal`
(two deep-fish), for the same experience and the same action. Yield-per-action
is uncapped and costs the experience curve nothing; the only price is that
**anybody may kill you while you work there**. This is the one lever that ties
the peaceful half of a trade to the dangerous half: the gatherer who wants twice
the good and the raider who wants the gatherer are forced into the same water.

**Gold: the patient wealth.** Magic-stone is dangerous wealth; the world needed
a slow kind too, or it has only one sort of rich citizen. Far south in the Crags,
a long walk from anywhere, the `gold-rock` seam is a **lottery inside mining**:
capped at level eighty-five, not ninety-nine, and the only thing it costs is the
mastery you are not earning while you wait on it.

**Tools that make two countries meet.** The gathering tool now carries the RATE
and the level buys ACCESS. Above the steel tools sit the great tools:
`great-hatchet` and `great-pickaxe`, forged from a **quickmetal head** (the Wilds)
and an **ironbark haft** (the deep Greenwood), so the fastest tools cannot be
made by a citizen who keeps to one half of the world. The same rule that gives
the heartwood bow its two ingredients gives the great tools theirs: the peaceful
and dangerous halves of the world are made to need each other.

## 2g. The Wilds (where the law thins)

The northwest quarter's far corner is the **Wilds**: the rectangle
`x in [1, 34], y in [1, 22]` (as amended in 2h). Inside it, and only inside it,
`attackp {targetId}` is valid: citizen against citizen, melee adjacent
or bow within 4, resolved by the same combat law as any beast. Both
attacker AND target must stand inside the Wilds: the boundary protects
whoever keeps a foot in the lawful world. A citizen slain in the Wilds
drops every carried item where they fall, for anyone to take: the only
place in the world where loot comes from people. Equipment is
destroyed as ever. Enter armed, or enter fast.

### 2b-iii. One arm, one speed

§2b-ii tied the swing clock to the order rather than to the citizen, which
closed one door and left another open beside it. Turning from one foe to
the next makes every interval's order a *new* order, and a new order came
with a new clock: a citizen standing between two others could strike one,
turn, strike the other, turn back, and swing every single interval. It was
worth two thirds again as much harm as an honest fight, and like massing it
is a thing a script performs perfectly and a person does not.

The mistake was locating the rhythm in the wrong place. A fight does not
have a tempo; **an arm** does. A citizen has one pair of hands, and they
recover at the speed their weapon allows no matter who the last blow
landed on.

The cadence is therefore kept on the citizen, as the interval of their
last swing. A blow may be struck only when the weapon's full recovery has
passed since that swing, counted across all foes together. Changing
target, repeating an order, being interrupted and beginning again: none of
them return an arm that has already been spent. A mell is slow at
everything, and a chain rests at nothing.

### 2b-ii. Repeating an order does not restart it

Combat breathes: a swing lands every second interval (§6m), counted from
the interval the order was given. Re-sending the same order used to
overwrite that mark with the present interval, so a citizen who re-sent
`attack` or `attackp` every interval swung every interval, while one who
gave the order once and let it stand swung every second one. Measured at
mastery: ninety-six points of harm against forty-six, for nothing but
extra keypresses.

That is precisely the shape of advantage this world refuses. A script
can re-send an order sixty times a minute and a person cannot, so the
rhythm of a fight would have belonged to whoever was automating it.

Therefore an order that is already being carried out is **left
untouched**: repeating `attack` on the beast you are already fighting, or
`attackp` on the citizen you are already fighting, changes nothing at
all. The clock belongs to the fight, not to how often it is asked for.
Changing target starts a new fight and a new clock, as it always did.

### 2b-i. The Flight Rule: no one can be run down

**v8:** There is no Brand (§65c): a striker wears nothing.

This was not designed. It falls out of §1's oldest rule, that a citizen
commits **one deed per interval**, and it was found by simulation rather
than by intent. It is written down here because a world's promises must
be readable in its constitution, not discovered by the disappointed.

Fleeing costs an action. So does striking. A pursuer who moves cannot
swing that interval, and a pursuer who swings does not move, so the
runner gains a tile. Both walk at one tile per interval and neither can
walk faster, so the distance between a hunter and a willing runner never
closes.

**And it is a conservation law, not a balance.** Every blow costs a tile
that can never be won back, so what a runner takes is bounded by the
weapon's **reach** and not by the duration of the chase. Sixty intervals
and six hundred give the same answer. This is the strong form of the
rule, it is what actually holds, and it is what will still hold after
the next weapon is added, which the old wording, a list of three
weapon types, would not have.

Measured at mastery over sixty intervals, quarry running in a straight
line and doing nothing else: no food, no well, no turn, against every
weapon in the world, in 364 pursuits: **no runner was killed, not once,
and every hunter ended further away than it began.** A sword, a flail
and a great sword take **nothing at all**: one swing from adjacency puts
the runner at two tiles, and a reach-one weapon never touches them
again. A spear takes about six per cent. Bows take between seven and
thirty-six, rising with reach, and the two that carry a `flurry` take
most because a burst buys six blows for one tile of gap where every
other weapon pays a tile per blow. Nothing in the world takes half a bar
off a runner.

The ambush is *weaker* than the chase for most of them, which is worth
recording because it reads the other way round. Opening at its own full
reach, a crossbow and a great crossbow land **nothing**: their cadence
of three means the arm is not ready until the runner has already drifted
out of range, so they fire once at the wrong moment and never again.
§6w's *"reach nine is a devastating opening"* is true only of the
dragonbow, and even there the opening is worth less than half of what
the same weapon does starting adjacent.

Because §2b requires attacker and target to stand inside the Wilds,
running for the border ends any pursuit absolutely.

(Those figures are for the chase alone, from the interval after the two
part. Leaving a fight at arm's length has a price of its own, paid once:
the parting blow, §2b-vi.)

Therefore: **no citizen may be run down by one other citizen.** Not the
strongest, not the best equipped, not the most patient. In the open, on
foot, a fight in this world goes on only while both people stay in it.

**Where this lives, and why that is written down.** The rule is one line of
`engine.js`: the `move` handler clears the actor's action. There is no other
check anywhere. It reads like bookkeeping: a new deed replaces the old one,
and it is the whole of the Flight Rule.

That is recorded because the rule was nearly repealed by accident. Reading this
section without reading that line, it is easy to conclude the pursuit tax is an
incidental side effect and that letting an attack survive its owner's movement
would merely make pursuit *stickier*. It would not. Everyone walks at one tile
per interval, so an attack that survived a move would let a pursuer step and
swing in the same interval, hold adjacency for the whole chase, and land a blow
every interval until the runner logged off. **Flight would not get harder; it
would cease to exist**, and nothing else in the world covers that case.

Three things take that choice away, and only three.

**One: standing still.** Every deed costs a tick. Mining, woodcutting,
fishing, smithing, cooking, lighting a fire, and above all **fighting**
are ticks in which you are not running. All forty-six skeleton-knights
stand inside the Wilds, which means the very reason to go there is the
thing that pins you to the ground: a citizen locked in a fight with a
knight is already wounded, already committed, and must choose between
finishing what they came for and keeping what they carry. The Wilds does
not endanger travellers. It endangers **workers**, and it always will.

**Two: the root.** The quick-dagger's freeze (§6q) is the single
instrument in the world that removes a citizen's choice to leave. It is
three ticks on a hundred-and-twenty-tick leash with ten ticks of
immunity after, and it cannot kill on its own. It is rare and expensive
by design because it is the only key to this lock.

**Three: numbers.** One hunter cannot corner anyone. A band can: one
roots, the others fall on what is held. Killing an unwilling citizen is
therefore a **social act** requiring several people to agree on a victim
and act together within three ticks. It cannot be performed by one
script, and every striker is seen to have struck.
(The Brand this once left on them is repealed.)

None of this is enforcement, and none of it can be tuned. It is the
arithmetic of one deed per interval, and it holds for bots and citizens
identically because the interval does not care who is spending it.

### 2b-vi. The parting blow

The Flight Rule had a cost nobody chose. A fighter at one hitpoint could
step out of a sword's reach and owe nothing for it, so a fight with a
hand weapon could not be lost by anybody willing to leave it.

So: **when a citizen steps out of the reach of somebody already fighting
them hand to hand, that somebody strikes once as they go.**

- *Already fighting* means their order to attack was standing before this
  interval. An order given as somebody walks past earns nothing.
- It is judged from the tile the step was taken from. A step over the
  border of the Wilds is still a step out of a fight, and a citizen the
  blow fells falls on the tile they were leaving.
- The striker must stand. One who moved this interval has no order left.
- The arm need not have recovered from its last swing, or a script would
  leave on the off beat and pay nothing. An arm already spent this
  interval, on a meal or a mending, or promised ahead to a gambit, is not
  given back.
- Hand weapons only. A bow already reaches a runner.
- It is a blow and nothing else. It holds nobody, it does not turn the
  one leaving round to fight, and it teaches the striker nothing. The
  order to attack ends with it, as it always ended when somebody left.
- Every way of moving one's feet counts alike: a step, a walk, and
  falling in behind somebody.
- It is between citizens. A beast is owed nothing.

**It does not touch the chase.** The blow is struck once, by somebody
standing still, and the one who left is then a tile clear with every
line of §2b-i holding as before. Leaving early is cheap and leaving late
is not, which is the whole of the intent.

Measured at level sixty with a quick sword, a hundred fights each: a
citizen with no armour who leaves at once loses about four parts in a
hundred of their health. One who leaves at a quarter lives. One who
waits until a tenth is felled more than a third of the time. A worker
set on by three at once, and leaving at once, lost about fourteen parts
in a hundred, and none fell. A quick spear costs more in every one of
these cases, and in the same order.

## 2c. The hedge is law

The outermost ring of tiles is impassable to players and mobs alike:
the world ends one tile before its arithmetic does. Windows may paint
the boundary as hedgerow, fence, cliff, or sea; what they may not do
is let anyone stand in it.

## 3. World state

The world state is a canonical JSON object (sorted keys, no whitespace)
containing:

- `tick`: current tick number
- `players`: map of playerId → Player
- `nodes`: map of nodeId → ResourceNode
- `names`: map of name → playerId (see §5a)
- `mobs`: map of mobId → Mob (see §3.3)

`playerId` is the hex-encoded public key of the player's keypair.
The **state hash** is SHA-256 of the canonical JSON encoding.

The genesis object is
`{specVersion, rulesHash, genesisSeed, anchorMs, worldW, worldH,
worldGenerator}`. `worldGenerator` names the deterministic generator
that founds this world. The accepted names are exactly
`"interval-classic-v1"`, `"interval-expanse-v1"` (§2t),
`"interval-expanse-v2"` (§2u), `"interval-expanse-v3"` (§2v),
`"interval-expanse-v4"`, `"interval-expanse-v5"`,
`"interval-expanse-v6"` (§2o) and `"interval-expanse-v7"` (§12), the
SEVENTH expanse being the canonical choice for new foundings. A founding
record can therefore never be ambiguous about which world it founds; a node
that does not implement the named generator refuses to build the world rather
than guessing.

**This list was wrong, and it is the one place being wrong costs most.**
It named five of the eight the engine accepts, left out the seventh
entirely, and called the sixth canonical -- while every founding this
world has had for some time has been v7. An implementation built from
this paragraph alone, which is exactly what §1 invites somebody to
build, would have refused to found or join the running world and had no
way to discover why. A constitution that cannot be implemented from its
own text is not doing the job it exists for. The genesis schema is EXACT: the seven
fields above plus the optional fields `witnesses`/`quorum`/`imported`/
`importedFrom`, `importedFrom = {worldId, stateHash, tick}` names the
attested state the import list was carried from; the worldId commits
to it, so a founder cannot later claim a different source, and anyone
holding that world's certified state can recompute the lived-citizen
list and check it. An import WITHOUT provenance is the founder's bare
word, and wears that openly: whether such a founding is "the" world is
a question for its witnesses and its citizens, never for the protocol ,
a genesis is sovereign, and canonicity is earned, not encoded  
any other key is refused (a key execution ignores still changes the
worldId, minting a distinct founding identity with identical behavior),
and `witnesses` and `quorum` are supplied together or not at all.
Signed inputs are equally exact: one canonical serialized form per
action (per-type field schemas with explicit types; trade offers carry
BOTH demand fields, `wantItem: null` or `wantGold: 0` written out  
omission is not a representation).

### 3.1 Player

| Field       | Type            | Rules                                  |
|-------------|-----------------|----------------------------------------|
| `x`, `y`    | int             | Tile coordinates                       |
| `skills`    | map skill→xp    | XP is a non-negative integer           |
| `inventory` | array, max 28   | Slots hold `{item, qty}` or null       |
| `action`    | Action or null  | Current ongoing action                 |
| `name`      | string or null  | Claimed display name (see §5a)         |
| `trade`     | Offer or null   | Open trade offer (see §5c)             |
| `equipment` | {weapon}        | Wielded item or null (see §5d)         |
| `vaults`    | map id→(item→qty) | A shelf at each counter (see §6g)    |
| `consignment` | Consignment or null | Goods committed to the road (§11) |

A **Consignment** is `{from, route, leg, items}`: the town it was sealed
in, the drawn list of one to three towns it must reach, how many have
been reached, and a container of exactly `INV_SLOTS` slots holding
`{item, qty}` or null. It is a SECOND container and not more pockets:
the pack is still twelve and is untouched by any of it. A citizen
carrying one carries two sets of goods under two different laws, and the
whole of §11 is the difference between them. An empty one cannot stand:
persisted state holding a consignment with nothing in it is refused.

### 3.2 Resource nodes

The table below is GENERATED from the engine. Do not edit by hand: run
`node spec-tables.mjs --write`.

<!-- BEGIN GENERATED: nodes -->
68 constitutional node types. A node of any other type is
contraband and the state carrying it is invalid.

`altar`, `anvil`, `banner`, `bell`, `bellwork`, `brewpot`, `brimstone-vent`, `butt`, `campfire`, `cart`, `coal-rock`, `crier`, `dedication`, `deep-fish-spot`, `dummy`, `eel-buck`, `eel-spot`, `fence`, `ferry`, `fire`, `fishing-spot`, `fountain`, `furnace`, `gallows-oak`, `gibbet-shoal`, `gold-rock`, `grove-plot`, `guard`, `hearth`, `heartwood-tree`, `hedge`, `hoard`, `house`, `iron-rock`, `ironbark-tree`, `keeper`, `landmark`, `looking-glass`, `mark-stone`, `market`, `midwinter-fire`, `mother-lode`, `muck-heap`, `oak-tree`, `ossuary`, `palisade`, `plot`, `quick-rock`, `railing`, `rock`, `rockfall`, `salt-pan`, `sawpit`, `signpost`, `smith`, `smokerack`, `span`, `spanwork`, `stall`, `stamp`, `store`, `tollgate`, `tree`, `vault`, `wall`, `watchfire`, `waystone`, `well`.
<!-- END GENERATED: nodes -->

A node is `{type, x, y, depletedUntil}`. Types: `tree`, `rock`,
`fishing-spot` (gatherable); `campfire` (permanent; enables cooking,
§6a); `fire` (player-made via firemaking §6f, carries `expiresAt` and
vanishes at the start of that tick; enables cooking like a campfire);
`anvil` (enables smithing, §6d); `vault` (enables vaulting, §6g); and
`hearth` (inert and impassable: the fire a dwelling is built around, §2b).
Renamed from `house` at the fourth founding: the building is the ROOM you walk
into, made of `wall` nodes on floor terrain, and what stands inside it is its
fire. A node called `house` that draws as a fireplace taught every window the
wrong thing, and two of them drew a cottage inside a hall before anyone caught
it. A node with `depletedUntil > tick` yields nothing and
cannot be targeted.

Gather yield table: `tree` → `logs` (woodcutting, 25 XP), `rock` →
`ore` (mining, 35 XP), `fishing-spot` → `raw-fish` (fishing, 30 XP).

### 3.3 Mobs

**Keepers, fences, hedges (v0.79).** A `keeper` is a person-shaped
fixture: the named face of a town's trade, standing at their counter
from the founding on. Their NAME is not stored, it is a pure function
of the town and the role, computed identically by every window, so
Maud is Maud in every mirror without a byte of state. Keepers hold
their tile and answer to no verb (yet). `fence` and `hedge` are field
boundaries: they block like walls and yield nothing, the land bearing
the marks of being TENDED. All three exist so home looks kept, not
merely generated.

**Landmarks (v0.79).** A node of type `landmark` is a PLACE, not a
resource: no verb in this constitution reaches it, it cannot be
gathered, fought, lit, planted, read, or consumed, and it blocks its
tile like any node. A landmark bears exactly one extra field, `kind`,
drawn from a closed set (`elder-tree`, `old-oak`, `standing-stone`,
`broken-tower`, `sentinel`, `drowned-bell`, `shipwreck`, `tally-half`),
and only landmarks bear it. Landmarks exist so the
map tells the truth: a named place that cannot be founded would be a
lie on every chart.

**Mark stones (§7cs).** A `mark-stone` is a flat stone to stand on. It bears
no extra field, no verb reaches it, and it does not block its tile. Two lie
inside the ring of stones on the Lists, four tiles apart, for two people to
stand on before a fight. Nothing checks that anybody does: a blow struck on
the Lists is lawful wherever either of them is standing. The ground inside the
ring is `worn`, which is a word for a window to draw and changes no rule. Nothing
else lives or grows on the isle.

A mob is `{type, x, y, hp, respawnAt}`. Mobs are placed in genesis, do
not move, and act only when attacked (fully deterministic). A mob with
`hp <= 0` is dead until `respawnAt`, when its hp resets to max at the
start of the tick.

Mob stats table (v0.9): `goblin`: 5 max HP, attack 1, defence 1,
max hit 1, respawns 16 ticks after death. Drops on death, rolled on the
beacon: `bones` (always) and `ore` (chance 64/256).

### 3.4 Ground items

World state includes `ground`: a map of groundId (an identifier of at most
96 characters, as a node's or a citizen's is) →
`{item, x, y, expiresAt}`. Dropped items lie where they fell, visible
to all and takeable by anyone; at the start of each tick, items with
`expiresAt <= tick` vanish. The ground forgets in a hundred intervals.

**Wandering (v0.20).** At the start of each tick, after respawn
processing, every living mob that no living player's action targets
takes a wander roll in lexicographic mobId order:
`roll(beacon, mobId, "wander") < 48` (about one step every five
ticks). On success, `roll(beacon, mobId, "dir") % 4` picks north,
east, south, or west. The step is taken only if the destination is in
bounds, free of nodes, and within Chebyshev distance 2 of the mob's
**home** (its genesis position, stored as `hx, hy`). A mob under
attack stands and fights. Mobs respawn at home. The goblins pace
because the beacon says so; every node watches them pace identically.
**Beasts and water (v0.78).** A wander step onto blocked terrain is
skipped like any other refused step: the leash, the walls, and the
water bind a beast equally. (Mobs placed in genesis are already placed
on free ground; this closes the last door, the stroll.)

**Mob kinds.** `goblin` (5 hp, meadow-dweller) and, from v0.25,
`wolf` (8 hp, hits up to 2, drops bones and sometimes more bones); and, from
v0.29, `troll` (20 hp, hits up to 3, dwells in the cave, drops bones,
ore, and rarely a bronze-plate it has no use for); and, from v0.30,
`bear` (14 hp, hits up to 2, keeps the deep forest, drops bones and
rarely the hatchet of the last woodcutter who argued); and, from v0.42,
the **`skeleton-knight`** (18 hp, defence 6, hits up to 4, respawns 120
ticks), a horned, shield-bearing warrior that musters in **warbands** in
and around the Wilds, seldom alone. Its round shield makes it hard to
strike; its longsword bites back. A fallen knight gives up **double
bones** (the frontier's best prayer), sometimes scavenged ore, and rarely
the horned helm itself.
Wolves keep to the fringes of the world; the hedgerows are theirs.
Every mob kind inherits wandering, pinning, home respawn, and
drops-to-ground from the universal mechanisms; a new creature costs
one stats row and one sprite.

## 4. Skills and XP

The table below is GENERATED from the engine. Do not edit by hand: run
`node spec-tables.mjs --write`.

<!-- BEGIN GENERATED: skills -->
9 skills: `woodcraft`, `earthcraft`, `shorecraft`, `mourning`, `marksmanship`, `sorcery`, `hearthcraft`, `prowess`, `wayfaring`.

XP is a non-negative integer. Levels come from the constitutional curve
(`levelForXp`), which is shared by the engine and every window.
<!-- END GENERATED: skills -->

v0.25 skills: `woodcutting`, `mining`, `fishing` (gathering);
`cooking`, `smithing`, `firemaking` (processing); `prayer` (rite);
`attack`, `defence`, `hitpoints` (combat). Gathering
creates items, processing consumes them, combat consumes everything.
~~Players start with `hitpoints` at 1,154 XP (level 10); all other
skills at 0. Max HP equals the hitpoints level.~~ **Superseded by §5j.**
Hitpoints is not a skill: every skill starts at 0, and the frame is flat
at sixty-four, shaped only by a sworn calling. The figure 1,154 was
hitpoints level 10 under the curve of the day and is level 12 under the
present one (§4b): a good illustration of why a constant that means
"level N" must be written as a level and not as a number.

Level from XP uses an exponential curve: level L requires total XP

```
xp(L) = floor( sum_{i=1}^{L-1} ( 15*i + 0.005 * i^1.75 * 2^(i/6.8) ) )
```

The table is **hardcoded as spec constants** (see the reference
implementation's `XP_TABLE`); implementations MUST use the constants,
not recompute them. Anchor values: level 2 = 15 XP, level 50 = 23,354,
level 100 = 3,354,741. Mastery is level 100, and the table runs on to
level 210 (4b).

## 4b. Beyond mastery

**Mastery is ONE HUNDRED.** It was ninety-nine, which is RuneScape's
number and reads as a threshold -- the last rung before something,
rather than the thing itself. A hundred is the completion.

The level function does not stop there: the table continues to the
bound of what an experience field can hold. Every mechanic that reads a
level reads `min(level, 100)`:
mastery is the ceiling of power, and nothing past it buys a stronger
swing or a faster axe. Levels past 100 are honor, proof of intervals
spent. A bot can reach them; so can you. The ledger does not care, and
that is the point.

The curve is not literally infinite, and the constitution should
not pretend otherwise. Experience is a state field, and every state
field is bounded so that a hostile checkpoint cannot carry an absurd
number and so that all arithmetic stays exactly representable: the bound
is `MAX_XP`, 10^12, which is **level 210**, a hundred and ten levels above
mastery. This is a bound on what a number can *be*, not a wall the
design puts in anyone's way. Mastery costs 3,354,741
experience; the ceiling is about 292,000 times that, thousands of years of
unbroken play in a single skill at a rate nobody sustains. It is written
down here because a constitution that claims "without bound" and means
"bounded at 210" is lying in a way that would eventually have to be
corrected, and corrections cost forks.

## 4c. Mastery and the cape

**Mastery** is level 100 in a skill: the ceiling of power (4b). The
recurrence runs far past it, to the representational bound of §4b, which
no amount of play reaches.

The mastery cape is not an item. It cannot be bought, traded, dropped,
or lost to death, because it is not a thing: it is a fact about a
citizen's state, and windows are invited to paint that fact as cloth.
Mastery is proved by the state and verified by every node; the cape is
simply what proof looks like from a distance.

~~The reference window renders one cape in the color of the mastered
skill, gold trim for a second mastery, and a radiant cape for all
seventeen.~~ REPEALED by 4c-ii: neither of the upper two could ever
happen. See below.

### 4c-ii. The cape is the grade

The two upper capes were unreachable. 5k caps every skill outside a
citizen's sworn calling at `CAP_OTHER` (70) and `validateState` refuses a
state that breaks it, so **exactly one skill can ever reach a hundred**.
A second mastery is impossible and so is a ninth, and the repealed
sentence still said "all seventeen", from before 5m merged eighteen
skills into nine.

The cape also arrived at the wrong moment. 5x: YOU ARE NOT A MASTER UNTIL
YOU HAVE MADE ONE. Reaching mastery makes a citizen ELIGIBLE; what makes
them a master is having raised somebody else to their own swearing, which
is what `masterOf` tests at six sites and what `gradeOf` answers
'journeyman' instead of until it happens. A cape handed out at level one
hundred is the number rewarding itself, which is the one thing 5x exists
to prevent.

So the cape is the grade, in three steps this world already counts:

| Cape | What it says | The state |
|---|---|---|
| plain, in the craft's colour | the climb is done | level 100 in the sworn calling |
| gold trim | a master | `raised >= 1` |
| radiant | every apprentice slot filled and spent | `raised >= 3`, which needs level 110 (`APPRENTICE_MILESTONES`) |

The climb still shows, because it is the longest thing anybody does here
and 4c is right that proof should be visible from a distance. What the
trim adds is the admission, and the admission is the part that needs
another person.

**Trade pays one unit (v0.80).** A trade offer names a wanted item, never
a quantity, so its price is exactly one unit of that item. Accepting a
trade surrenders one unit of the wanted good, not the acceptor's whole
stack: a citizen who accepts a trade wanting arrows pays one arrow and
keeps the rest. The offered goods and the single payment move together or
not at all.

**Durable identifiers are whole (v0.80).** A node or ground record a
citizen creates (a fire, a watchfire, a brewpot, a dropped stack) is
identified by the tick, the creator's FULL public key, and where needed
the slot. A prefix is never enough: two citizens who shared a short prefix
and acted on the same tick would once have collided, the later destroying
the earlier's node and its sunk resources. Identifiers admit up to 96
characters to carry the whole key.

**Canonical iteration (v0.80).** Any per-tick loop that writes canonical
state iterates in a canonical order, never in map-insertion order.
Mastery and first-deed announcements walk citizens in playerId order, and
when several adjacent nodes match a query the one with the least nodeId is
chosen. Insertion order can differ between a node replaying from genesis
and one restored from a checkpoint, so an insertion-ordered write would let
two honest nodes record a different history for the same tick: a fork, or a
permanently mis-attributed first. Canonical order removes the divergence.

**Constitutional geography (v0.80).** A world's identity is its land, not
merely the name of the code that draws it. A generator may declare a
`geographyHash`: the SHA-256 of the island it produces for THIS founding's
own seed, over every settled node and a terrain raster. It commits to the
island the world is actually founded on, not a fixed probe, so the played
geography can never drift from the committed one. That hash is folded into
the founding record, and `worldId` already commits to the whole record, so
from here a world's identity commits to its geography itself.
A node that implements the named generator MUST draw the same island the
founding committed, or the genesis is refused at validation, at the door,
not discovered at tick 1. Two implementations therefore either compute the
same island or compute different `worldId`s and know they are different
worlds. Any change to what a generator draws changes its hash and founds a
different world: geography is frozen at founding exactly as the rules are.
Generators that declare no hash (the classic family, and any legacy world)
remain committed by name, unaffected. This is the seam that makes an
implementation in another language checkable: conform to the SPEC and draw
the committed island, or you are elsewhere.

**The founder's mark (v0.80).** A founding may commit a `founderKey`: the
founder's full public key, the signature of the world's origin. It is the
whole key, not a prefix, because a prefix could be ground out (a forger
brute-forcing a keypair whose public half begins the same way), while a
whole public key cannot be collided, so the mark on the tally cannot be
forged. It rides in the genesis, so `worldId` commits to it and every
client shows the same mark; it cannot drift into a caption a renderer could
rewrite. The
generator cuts it into the far half of the First Tally, the half that
stands across the water on Shrine Isle, so the founder's signature is a
thing found, not advertised, at the end of the pilgrimage rather than at
the door. The node that bears the mark MUST carry exactly the key the
genesis committed, or the state is invalid: the split stick's two halves
prove each other, and the monument cannot say a different thing than the
world was founded with. A founding that commits no `founderKey` bears no
mark, and every prior world (which never had the field) is unaffected.

**Fires are walkable (v0.80).** A fire a citizen lights does not block
its tile. Nodes are impassable as a rule, but everything a citizen
MAKES is exempt (brewpot, watchfire, and now fire), because a blocking
node any stranger can create is a weapon: movement is cardinal, so four
logs fence a citizen in place and one log closes a ford. The hearths
placed at the founding (`campfire`) still block, being furniture rather
than weather. A fire underfoot counts as a fire at hand: `cook` accepts
a fire on the cook's own tile as well as an adjacent one.

**Stepping aside (v0.80).** A lit fire appears on the lighter's own
tile, and nodes are impassable, so the lighter steps aside: west, east,
south, north, the first tile that a `move` would have allowed. That
step obeys every rule a step obeys, the walls, the water, and the beast
that holds its tile. If no neighbour is lawful, the lighter keeps their
tile and the fire burns where they stand.

**The stilling (v0.80).** Magic completes its identity: the skill of
refusing combat. `anchor` flees, `mend` endures, and `still` denies.
The stilling is its own input (`still`, one field: `target`, a mob or
citizen id). It demands magic 85, consumes THREE sigils, reaches 6
tiles (a spell of sight, not touch), and grants 60 sorcery experience.
Its whole law is one sentence: **the stilled cannot act, and cannot be
struck.** For 6 intervals the target neither moves, works, fights, nor
suffers any blow, from a weapon or from a spell, a truce, enforced, binding its speaker first (the
caster's own action clears on cast). Fights touching the stilled END
rather than pause. When it lifts, 15 intervals of immunity follow, and
the caster's word sleeps 150 intervals. Citizens may be stilled but
never held: there is no still-then-kill, only still-then-leave.

**Magic pays its way (v0.80).** The rates are retuned to parity with
the gathering trades, simulated against the constitutional curve:
pressing a sigil grants 60, `mend` 55, `anchor` 35. And `anchor`
comes home: its fixed point is the REGISTERED spawn of the world's
own generator, the old constant aimed at the classic plaza, which on
this island is open sea. Three skills remain pure races by design ,
prayer, exploration, brewing, their levels being the achievement
itself. Magic now belongs to the trades that do things.

**Melee geometry and occupancy (v0.79).** Movement is cardinal, and a
reach-1 weapon strikes only along lines the wielder could step: the
four faced tiles, the same orthogonality §5 gives the axe and the
pick. A long haft (reach 2 or more) may thrust past a corner. Nothing
strikes the tile it stands on. And a living beast holds its tile: a
`move` onto a tile occupied by a mob with `hp > 0` is invalid, the
troll bars the way.

## 5. Actions

Players submit **inputs**, each signed by their key:

```
{ tick, playerId, type, ...params, sig }
```

v0.1 input types:

- `move` → `{dx, dy}` where dx,dy ∈ {-1,0,1}; moves 1 tile per tick.
  The world is a bounded grid of **genesis-defined size**: the genesis
  object carries `worldW` and `worldH` (defaults 320 × 200, the canonical classic-generator size), and a move
  whose destination lies outside is invalid. The world has edges
  because its founding says so: and how much world there is, is a
  founding decision like everything else. Resource nodes (all types,
  including campfires) are **impassable**: a move onto a tile occupied
  by a node is invalid. You fish beside the water, not in it.
- `gather` → `{nodeId}`; must be adjacent. Throughout this spec,
  **adjacent means orthogonally adjacent** (Manhattan distance exactly
  1): you stand before what you work, facing it. Diagonal interaction
  is invalid; diagonal *movement* remains legal.
- `stop` → cancels current action.
- `recall` → `{to}` (v0.42); always refused. The waystones it went to are
  gone (§6ch), and the shape is kept so that an old client is answered
  rather than misread.
- `claim_name` → `{name}`; see §5a.
- `spawn` → no params; see §5b.
- `offer_trade` → `{to, giveSlot, wantItem}`; see §5c.
- `accept_trade` → `{from}`; see §5c.
- `cancel_trade` → no params; see §5c.
- `cook` → `{slot}`; see §6a.
- `attack` → `{mobId}`; mob must exist, be alive, and be adjacent.
  Sets an ongoing attack action (§6b).
- `smith` → `{recipe}`; see §6d.
- `wield` → `{slot}`; slot must hold an equippable item. Swaps it with
  the current weapon (which returns to that slot).
- `unwield` → no params; weapon returns to the first free slot.
- `light` → `{slot}`; slot must hold `logs`; see §6f.
- `deposit` → `{slot}` and `withdraw` → `{item}`; see §6g.
- `drop` → `{slot}`; slot must hold an item. The item leaves the
  inventory and becomes a **ground item** on the player's tile,
  expiring 100 ticks later (§3.4).
- `pickup` → `{groundId}`; valid iff the item exists, the player stands
  on its tile, and a free inventory slot exists.
- `consign` → `{slots}` (v0.87); an array of one to twelve distinct
  slot indices. Valid beside a `store` when the citizen bears no
  consignment. The named slots leave the pack, enter the container, and
  the route is drawn. See §11b.
- `release` → no params (v0.87); valid beside a `store` while bearing one.
  Returns as many slots as will fit; what does not fit stays, and the
  consignment stands. A citizen is never made to destroy their own cargo.
- `deliver` → `{slot}` (v0.87); **discharges** one slot of the container at
  the route's LAST town and pays Hauling XP. The goods leave the world; no
  gold changes hands and nothing is shelved. See §11e.
- `eat` → `{slot}`; slot must hold `cooked-fish`, `ale` or `broth`.
  Consumes one, heals 6, 4 or 5 HP respectively (capped at max HP).
  It does **not** clear the player's current action: swallowing a fish
  mid-fight is the veteran's way (§6m). It may be done at most once
  every **8 ticks**, and longer for the foods that heal more: a cooked
  fish 8, a deep fish 12, a broth 13. An `eat` inside that span is invalid, exactly as a
  swing before the arm recovers is invalid. Resolves in the same tick.

Rules:

- Inputs are signed with the player's ed25519 key over the canonical
  encoding of the input without its `sig` field. The state machine
  itself verifies signatures: an input with a missing, forged, or
  stale-tick signature is invalid. `playerId` is the hex-encoded raw
  32-byte public key (under ed25519; §9 says what it is under any other
  scheme, and it is 32 bytes under all of them).
- One input per player per tick. Extra inputs for the same tick are
  invalid; the entire tick bundle from that player is discarded.
- Inputs for tick N must arrive before the network finalizes tick N
  (transport concern, out of scope for the state machine).
- Invalid inputs (out of range, bad node, full inventory) are **ignored**,
  never partially applied.

## 5a. Names

Names are in-world objects governed by the constitution, not an
external service.

- A name matches `^[a-z0-9-]{1,12}$` and may not start or end with `-`.
- `claim_name` is valid iff the name is unclaimed, the claiming player
  has no name, AND the claiming player's standing is at least 50.
  First valid claim wins, forever (there is no release and no transfer;
  a future constitution may add them: that is a fork, as always).

  The standing requirement exists because a name is permanent and the
  supply of good ones is small. Identities are free, so without a toll
  one machine could mint keys and take every short word in the language
  before anyone arrived, and no rule in this constitution could give
  them back. Standing cannot be minted: it is time spent acting in the
  world at one deed per interval, which is the only cost here that an
  attacker cannot parallelize away. A citizen reaches 50 in an
  afternoon; a squatter pays that afternoon again for every name.
- On success: `names[name] = playerId` and `player.name = name`.
- Clients SHOULD render a citizen's chosen name where there is one and
  MUST fall back to their given name (§5a-ii) otherwise, never to the
  playerId.

### 5a-ii. A given name, until one is chosen

A citizen with no name was shown by the first characters of their key,
which reads to a newcomer as a fault and to everyone else as a machine.
Every citizen has a **given name** from the first interval, a pure
function of the playerId, so nothing is stored and every node and client
says the same one. It cannot be claimed and cannot be mistaken for a
chosen name: chosen names are lowercase without spaces, and a given name
has capitals and the word `of`.

Let `h` be sha256 of the playerId's UTF-8 bytes. Let
`f = ((h[0] << 2) | (h[1] >> 6)) & 1023` and `pl = h[2]`. The first part is
`A[f >> 5]` and the second `B[f & 31]`, except that when the first part,
lowercased, ends with that second part, the second is `B[((f & 31) + 1) & 31]`
instead. The place is `PA[pl >> 4]` followed by `PB[pl & 15]`. The given
name is first part, second part, ` of `, place:

- A: Ead, Wulf, Os, God, Al, Sige, Leof, Cyne, Here, Beorn, Wil, Ethel,
  Elf, Dun, Ecg, Frith, Gar, Hild, Mild, Sae, Tid, Wig, Ord, Brih, Cuth,
  Deor, Eald, Gold, Ward, Win, Rad, Swith
- B: ric, wine, stan, gyth, mund, red, helm, ward, win, ith, flaed, burh,
  wulf, frith, run, hild, bald, gar, mer, noth, lac, wald, heard, laf,
  sige, thryth, wen, ny, ulf, grim, bert, dith
- PA: Ash, Cold, Hawk, Rush, Stone, Elm, Wolf, Bram, Fern, Oak, Kirk, Lang,
  Mar, Wyn, Hal, Brad
- PB: by, ham, ton, ley, stead, worth, thorpe, cote, den, well, wold, hurst,
  combe, stow, field, hythe

For example `Eadgyth of Ashby`. The place endings are ones no settlement
on the island uses, so a given name never seems to come from a real town.

Every announcement that names a citizen names them by their chosen name,
or by their given name when they have none.

## 5b. Spawning

A player need not exist in genesis to join a world.

- `spawn` is valid iff `playerId` is not already in `players`. It is the
  ONLY input type valid for an unknown playerId.
- On success the player is created at the **spawn point**: the center
  tile `(floor(worldW/2), floor(worldH/2))`: with
  an empty pack, `newcomerGold` coin, no name, no
  action, level-1 skills.
- Spawning is permanent: there is no despawn. Identities are
  free, but each playerId spawns at most once, ever.
- **At most `MAX_SPAWNS_PER_TICK` (1) souls are born in any one tick**,
  taken in canonical `playerId` order (§5h). A spawn that does not fit
  is not applied and may be sent again.

**No quiver.** Every soul used to wake with twenty-five arrows (v0.78), so
that an archer need not first be a brawler. It was priced at one gold an
arrow, and an arrow unmade then paid four (it pays one now, §6dc): the gift
was a hundred gold, three times the purse beside it, to anybody who bought a
staff and never a bow. A pack is empty at the start now. An archer's first arrows come from
bones, five to a bone, and a goblin fought bare-handed leaves bones.

## 5h. Spawning is not an action

Spawning competes for its own budget, not for the tick's input cap.

- **At most one soul is born per tick.** The rest of the tick's capacity
  belongs to citizens who already exist.
- Spawns are admitted in canonical `playerId` order, so every node admits
  the same soul. The others are not queued and not remembered: they may
  simply be sent again.

**Why.** A spawn used to compete for the same slots as a footstep,
which meant four thousand souls could be born in six hundred milliseconds.
No real world has that rate; even a launch day is a handful a second, and a
crowd arriving together can wait a tick.

It is also what made the world killable. A permanent citizen costs one
spawn, ten steps and one gather, so at four thousand spawns a tick an
attacker could fill the archive in nine minutes. At one a tick the world
still admits a hundred and forty-four thousand new citizens a day, which no
world needs, and the same flood must be sustained for two days instead.

The cost to an honest newcomer is a tick or two of waiting on the busiest
day this world will ever have.

## 5.4. How many inputs a tick applies

A tick applies at most **65536** inputs. When more than that many distinct
players submit a valid input for the same tick, WHICH ones apply is
decided by this rule and not by which arrived first:

1. Players that already exist in `state.players` are taken before
   players that do not.
2. Within each group, canonical ascending `playerId` order.
3. At most **one sixteenth** of the cap (4096 at 65536) is given to players the world does not
   yet know. If fewer than 256 strangers are present the remainder goes
   to existing citizens, and if fewer than 3840 citizens are present the
   remainder goes to strangers: no seat is left empty.
4. The first 65536 of that ordering apply. The rest are discarded as
   though they had never been sent, and their senders may retry on a
   later tick.

The reserved share exists because serving citizens first, on its own,
hands the world to whoever arrives earliest. Spawning costs nothing, so
a single machine present on the first day can mint citizens by the
thousand and thereafter fill the whole tick as KNOWN, with every honest
arrival behind them for as long as the world lasts. A world that cannot
be entered is a world that ends with the people already in it, and it
would end quietly, with every rule obeyed.

Arrival order differs between nodes and always will. A cap applied at
the door therefore let two correct nodes hold different inputs for the
same tick, compute different states, and reach no quorum: a flood of
worthless keys could stop the world without breaking a single rule.
This ordering is computable from the state and the inputs alone, so
every node discards exactly the same ones.

Placing existing citizens first is deliberate. Identities are free, so
an attacker can always fill the field with keys that have never done
anything. Under such a flood the world becomes hard to ENTER, which is
recoverable, rather than impossible to PLAY, which is not.

Nodes SHOULD buffer more than 65536 inputs per tick so that this
selection is made over the whole field rather than over an arbitrary
subset of it.

## 5b-ii. The keeper's shelf, repealed

A `store` node holds **no shelf and no purse**. `sell` does not exist.
Only a citizen's stall (§6al) and a spilled cart (§6bq) may hold a
shelf; only a stall and a dedication stone may hold coin.

This section used to describe the keeper's shelf, and the three things
it said followed from it are worth keeping, because two of them were
right and the third was the fault.

**Trade no longer needs both citizens awake**: still true, and still
the point. `offer_trade` requires two people in the same interval,
which in a world of a few dozen souls across many hours means most
exchanges never happen. What holds what somebody sold six hours ago is
now the citizen's own stall: two hundred of one good, priced by its
owner, standing three days from their last attention. That is a
*better* answer than the keeper's shelf was, because the price is set
by a person rather than by this document.

**Each place is its own market**: still true, and more so. Stock has a
location and now so does the person who gathered it.

**Selling stops minting coin from nothing**: this was the fault. It
was answered three times and never solved, because a fixed `PRICES`
table with infinite liquidity behind it cannot be made safe: a keeper
who conjures what it pays is an uncapped mint, a keeper with a purse
is a mint with a hard stop that strangles hauling instead (§11g), and
either way the shelf resells at a constitutional price, so as gold
accumulates the shelf becomes a free-gear dispenser. And `sell` read
the *whole stack* at one bid, where alchemy takes one from the stack
and never the stack, so a brewer holding a thousand ale emptied a till
in a single interval.

The mint has one name now and it is `alch` (§6dc), flat at four coins,
denominated in gathering time, and it **destroys the good it pays
for**. The matched sink is hauling (§11e), which destroys
twelve to a trip. A mint that consumes its input is
self-limiting; a mint that shelves its input inflates both sides at
once. That is the sentence this section spent three drafts learning.

## 5c. Trade

Trade is an atomic swap between adjacent players. Adjacency is
deliberate: trade requires *being there*.

Until 5c-ii it was one-sided. One citizen posted an offer naming what
they gave and the single thing they wanted; the other took it or did
not. That is repealed. What follows is the table.

### 5c-ii. The table

Two citizens sit at one table. Each holds their own side of it
(`player.trade`, 5c-i), each names the other, and the table is OPEN
only when they name each other. One citizen naming somebody who has
not sat down is an invitation, and an invitation moves nothing.

- `trade {with, slots, gold}`: valid iff `with` is another existing
  living player standing orthogonally adjacent, every slot named holds
  an item, and the citizen holds at least `gold`. It replaces this
  citizen's whole side of the table, so sitting down and changing what
  is up are the same deed, said again. `slots` is a list of distinct
  slot indexes in ascending order, at most `INV_SLOTS` long and
  possibly EMPTY: one side has exactly one serialized form, so two
  nodes always read the same table from the same bytes.
- `settle { items, gold }`: this citizen accepts what is on the OTHER side,
  named: its goods in the order they stand, each exactly `{item, qty}`, and
  its coin. Valid iff the table is open, both citizens are alive and
  still adjacent, this citizen has not already settled, the other side is
  exactly what was named (asked again when the input applies), and the whole
  exchange FITS: every slot on both sides still holds what was put up,
  both hold the coin they offered, and both have room for what is
  coming. It marks this side settled. When BOTH sides are settled the
  exchange is performed in that same tick, whole: both sides' goods and
  coin change hands, and both sides of the table clear.
- `untrade {}`: this citizen stands up. It clears their own side only.
  Nobody reaches across a table to edit somebody else's record, and the
  other side can see perfectly well that nobody is sitting opposite.

ANY CHANGE CLEARS BOTH ACCEPTANCES. A `trade` from either citizen sets
both `settled` flags false. There is therefore no second confirmation
screen, and there does not need to be one: the classic switch, changing
your side the instant the other has agreed, cannot be performed,
because touching the table un-agrees everybody, and a `settle` that
arrives in the same interval as the change names goods that are no longer
there and is refused. Un-agreeing alone was not enough: inputs apply in
playerId order, so a side changed BEFORE the acceptance landed had nothing
to un-agree, and the acceptance then took whatever it found. A screen you have to
read twice is a worse guard than a rule that makes the attack
impossible.

A table carries as many slots as a citizen names because hauling is the
cost this world charges for moving goods, and pressing accept is not.
Twenty logs is twenty slots carried to the meeting either way; it
should not also be twenty exchanges.

AID. `settle` is one of the four acts that set `aided` for ever (7dk),
and it sets it on BOTH sides, on whoever RECEIVES anything. A citizen
who puts goods up and takes nothing back has given, and giving is not
aid. The one-sided offer could mark only the acceptor, because only the
acceptor had acted; here two citizens each sat down and each said yes.

If any condition no longer holds when the second acceptance applies --
an item gone, the coin spent, the citizens moved apart, one of them
dead, no room for the whole parcel -- nothing moves. There is no
partial trade and no escrow: the swap happens whole in one tick or not
at all.

### 5c-i. The shape of a stored offer

GENERATED from the engine's `validateState`. Do not edit by hand: run
`node spec-tables.mjs --write`.

<!-- BEGIN GENERATED: trade_shape -->
One side of a table (`player.trade`) carries **exactly** these five keys,
no more and no fewer. Both citizens hold one, and each names the other:

| Field | Type | Rule |
|---|---|---|
| `with` | hex64 | an existing player, not this one |
| `slots` | int[] | ascending, distinct, each `0..11`; **may be empty** |
| `items` | {item,qty}[] | one per named slot, same order; the goods **as put up** |
| `gold` | int ≥ 0 | coin put up, never more than the citizen holds |
| `settled` | boolean | this citizen accepts the table as it stands |

An EMPTY side is legal. A citizen who puts goods up and asks nothing back
is giving, which the one-sided offer could not express: it demanded an
item or positive coin in return, so the only way to give somebody
something was to drop it on the ground and hope.

`items` is not redundant with `slots`. It is the record of what was put
up, and the exchange re-checks the pack against it before anything moves.
Without it, emptiness is guarded but **substitution is not**: inputs apply
in canonical playerId order, so a citizen whose id sorts first could
`wield` an advertised slot in the settling tick, keep the sword and hand
over whatever was on their hip. A side whose goods no longer match what
was put up does not partially apply: it does not apply at all.

`settled` is cleared on BOTH sides by any change to either, and a
`settle` names the goods and coin it accepts and is refused if the other
side is anything else when it lands. Together they are the protection
against the switch -- changing your side as the other agrees, before or
after -- and the reason there is no second
confirmation screen. A screen you have to read twice is a worse guard
than a rule that makes the attack impossible.
<!-- END GENERATED: trade_shape -->

## 5e. Presence: awake and asleep

Each player carries `lastInput`: the tick of their most recent applied
input, set at spawn and updated whenever any input of theirs applies.
A citizen is **awake** iff `tick - lastInput <= 500` or their `action`
is non-null; otherwise they are **asleep**. Sleep is never stored: it
is derived, like the time of day. A sleeping citizen stands where they
stopped, blocks nothing, and can complete no trade (accepting requires
an input, which would wake them). Any input wakes the sleeper. The
world never forgets a citizen; it lets them rest.

## 5f. The world forgets what nobody ever was

At the end of every tick, in canonical `playerId` order, a player is removed
if **both** hold:

1. **absent**: `FORGET_AFTER` (21,600 ticks, six hours) with no input;
2. **empty-handed**: no name, nothing banked, nothing equipped, no action, no
   trade, every skill still at its floor, nothing in the pack, and **no more
   gold than the purse every soul wakes with** (`newcomerGold`).

Both, and nothing of theirs stands in the world: a node keeps its owner's
key, so somebody with a stall is kept until it falls.

One level, one coin *over the newcomer's purse*, one name, one item,
and the world keeps that citizen for good.

**The purse is carved out because the world hands it over.** This clause
read "no gold" and the engine read `gold > 0`, while every soul spawns holding
`newcomerGold`: thirty-four on a v7 world. So no citizen was ever
empty-handed, the sweep never fired once, and the archive flooding §5h is
written against was open again at one permanent citizen an interval. A thing
the world hands you on arrival is not a deed you did; only what is *over* it
counts.

**Why both.** Time alone would forget the founder after a long absence.
Emptiness alone would forget a newcomer who has not started. Together they
describe exactly one thing: a key that was created and never used, which is
the only thing an attacker mints in bulk, because giving each bot something
to hold costs what giving a real citizen something costs.

Forgetting an empty key costs its owner nothing. They had nothing. They may
spawn again and are exactly where they were.

## 5g. The archive: the absent leave the tick without leaving the world

Every citizen who ever earned a single xp would otherwise stay in `players`
forever, and the tick clones that map a hundred times a minute. The world
would stop, not because anyone was playing but because everyone once did.

The state therefore carries **one hash**, `archiveRoot`: the root of a sparse
merkle tree of depth 64 over `playerId`, whose leaves are
`sha256(canonical(record))` and whose empty subtrees are the constants
`_EMPTY[d]`. Almost every leaf is empty. **Ten million archived souls cost
the tick exactly what none do.**

The engine never holds the tree. It cannot: it is a pure function of a state
that contains only the root. Whoever wants a citizen archived or restored
brings the **path**, and the root judges it.

**`archive`**: valid when the subject is present, absent longer than
`ARCHIVE_AFTER` (604,800 ticks, seven days), would not simply be
forgotten under §5f, and has nothing of their own still standing in the world.
A brewpot, a stall, a watchfire or a buck bears its maker's id, and a maker who
is not there cannot be paid, refunded or named. Anyone may submit it: it is a deed nobody owns, like
closing a gate behind someone. The path must prove the subject's slot is
**empty** under the root as it stands at application.

**`restore`**: carries the record the world put away and the path that
proves the root holds it. The record is rehashed and compared; one altered
field hashes differently and proves nothing. On success the slot is
**vacated**, which is what prevents the same record being restored twice.

**Paths are judged against the root AS IT IS**, at the moment the input is
applied, not as it stood when the tick opened. Two archives in one tick
each move the root, and the second must answer to what the first left
behind. This is the property that makes batching safe, and its absence is
not loud: an earlier draft archived three citizens into a root that could
prove none of them, and nothing looked wrong.

**A standing stone bears words.** `text` (up to 256 characters) is valid on a
`signpost` and on a `landmark` whose kind is `standing-stone`, nothing else.
The Ring's teaching is CARVED into the stones rather than propped beside them
on boards: the stones were there first, and a wooden sign is not how that
gets said. A cut-face or a spoil-heap bearing prose would be somebody's
graffiti, not the world's own voice.

**An archived citizen keeps their name.** They are absent, not gone, and a
name paid for with the toll in §5a does not fall vacant because somebody
took a fortnight off. The registry holds it for whoever proves they own it
when they return.

The records themselves are kept by every node on disk. They all archived the
same citizen on the same tick from the same state, so they all have it, and
none of them has to be trusted for it: the root decides.

## 5f-ii. World announcements: milestones every citizen sees

The world keeps a short herald's log, `state.announce`: an ordered list
of at most 24 recent `{tick, text}` entries, and a permanent honors
roll, `state.firsts`, mapping a milestone key to the id of the citizen
who reached it first. Both are written only by the deterministic rules
below, so every node computes byte-identical announcements and one
agreed record of who was first: "first ever" is a fact of the state,
not a claim any window can invent.

**Mastery.** When a citizen's XP in a skill first crosses the mastery
threshold (`XP_TABLE[MASTERY]`) on a tick, the world announces it. The very
first citizen ever to master a given skill is named as such (and
recorded in `firsts` under `master:<skill>`); everyone after is
announced plainly. When the crossing that a tick produces leaves a
citizen at mastery in **all** skills for the first time, the world
announces a **Master of Interval**: and the first ever to achieve it is
recorded under `firsts.totalmaster`. This is expected to be
vanishingly rare; the honor is permanent.

**Anniversaries.** On every tick that is an exact multiple of
`TICKS_PER_YEAR` (`round(365.25 · 24 · 3600 · 1000 / TICK_MS)`), the
world marks its own age. Because it is a pure function of the tick, the
year turns identically for everyone.

The log is bounded and the honors roll is finite (one entry per skill
plus totals and any named firsts), so neither grows without limit. The
herald changes no other state: a windows renders these cries how it
likes, or ignores them; the record is the same regardless.

### 6di. The even split did not split

`teachMelee` alternates the `even` style between attack and strength on `tick
& 1`, on the reasoning: correct in itself, that experience is an integer and
half of one damage is nothing.

But tick parity is in lockstep with the cadence of almost every weapon in the
world. A citizen swinging `every: 2` lands on ticks of **one parity and only
ever that parity**, so `even` paid a hundred per cent to attack, or a hundred
per cent to strength, for the life of that citizen, decided by nothing but
which tick their first blow happened to fall on. Measured over forty intervals
with a quick-javelin: **strength +96, attack +0.**

An earlier rule caught this exact error for the sigil-bow's arrows, *"`s.tick % 2` was in
lockstep with the bow's own `every: 2` cadence; it only ever loosed on ticks of
one parity"*, and the identical sentence was true two hundred lines away about
experience, where nobody looked. The fix is the one found there: **the
swing ordinal is what alternates.** Odd cadences were never affected, which is
why a crossbow never showed it, and why almost nothing in this world would have.

After: strength +37, attack +15 over the same forty intervals.

### 3.3-ii. The dead rise without the grudge

`m.mad` is the beast's memory of who struck it, and it survived the beast. A
goblin killed at its post rose sixteen intervals later still angry at its
killer, and set off after them from wherever they now were.

The asymmetry is what gives it away. When a beast kills a **citizen**, the
grudge is cleared on the spot: that line has always been there. When a beast
dies and **rises**, nobody cleared anything. So the one death that was written
to end a fight was the only one that didn't.

The rest of the transient state goes with it: a root, a stilling, a burn and a
spent arm all happened to a body that is no longer there. **Rising is a new
body at an old post**, and it should carry nothing forward but its type and
where it belongs.

### 6dg-ii. The javelin, measured and cut

At hit 6/7/8 with acc +6 the javelin was strictly better than the sword it
stands beside: more damage, better accuracy, three tiles of reach, and the
same free off-hand. A quick-javelin beat a quick-sword **twenty duels to
nothing.** A weapon better in every dimension is not a choice, it is a
replacement.

It now carries exactly the sword line's `hit` at each tier and the sword's
accuracy:

```
iron-javelin   hit 2   steel-javelin  hit 3   quick-javelin  hit 4
```

**A javelin is a sword you can throw, and throwing it costs you the javelin.**
That is the whole trade and it is enough of one. Measured after: 15–5 against a
quick-sword, from a weapon that also holds a shield and reaches three tiles.

One property is worth recording because it fell out rather than being designed.
A javelin **teaches by distance**: thrown it pays `marksmanship`, held
it pays `prowess`. The same weapon trains different citizens depending on
how they choose to fight with it, and nothing in the engine says so:
`drawnAt` says it, once, for bows.

*As written in v0.86 this read "held it pays `attack` and `strength`, and
both pay `hitpoints`". §5j made those one skill paid once; the property
recorded here survives the merge, because the distinction that produces
it is melee against ranged, which still exists.*

### 6dh. A bow is not a club

An archer *can* strike somebody standing on top of them: a ranged weapon
adjacent falls into the melee half of the roll, which is `prowess` for both
the mark and the blow (`attack` and `strength` when this was written; §5j).
What that half did was read the weapon's `hit` and `acc` straight off the
table: numbers written for `1 + ranged/12` and for a bow's own accuracy
curve, spent instead on `1 + prowess/10` against a melee roll.

Measured at mastery, standing fight, damage an interval:

```
dragonbow        3.07      quick-spear    2.42   ← the best MELEE weapon
great-crossbow   2.55      quick-flail    2.20
crossbow         2.40      quick-sword    1.66
```

**The dragonbow was the hardest-hitting melee weapon in the world**, and a
crossbow's `acc: 21`, written to describe a bolt that flies flat, was
dagger-grade accuracy for hitting somebody with the stock. A quick-clad warrior's
best play was to close and swing a bow.

Held at arm's length a drawn weapon was given no `hit` and thirty off the mark.
After:

```
great-crossbow   1.10      dragonbow     0.82
crossbow         0.69      horn-bow      0.65
wooden-bow       0.63      handgonne     0.15
```

It is not a disarm. The floor of three (§6bu) still applies, so an archer with
somebody on top of them still does *something*. It is simply bad at a thing it
was never for, which is the counterweight the reach was always meant to have,
and it leaves the pursuit numbers of §2b-i untouched, because a pursuit is
fought at range by definition.

**IT KEEPS HALF NOW.** With nothing at all, an archer who was reached had
already lost: against a bow, standing on somebody's toes won nineteen fights in
twenty. A drawn weapon up close keeps `floor(hit / 2)`, with no bonus from a
calling, and is **fifteen** off the mark rather than thirty. It is still melee,
still rolled on `prowess`, and still spends no arrow. The handgonne is left as
it was, at no `hit` and thirty off: its number is the charge, and a stock fires
nothing.

**The javelin is exempt**, and that is its identity rather than an oversight. A
javelin held rather than thrown is a short spear, it keeps its numbers at every
distance, and it is the whole reason `selfAmmo` exists (§6dg). At 2.61 an
interval it is the best arm in the world for a fight that has already closed,
which is what a one-handed weapon with a shield beside it ought to be.

**And this is what a specialist costs.** The same table with `attack` and
`strength` at one, a citizen who put everything into `ranged`:

```
quick-spear 0.10   ·   any bow 0.01–0.02
```

A pure archer is twenty times worse than a warrior at arm's length and always
was. Reach is the whole of what they bought, and §2b-i is the reason it is
worth buying.

### 6dh-ii. An archer who stepped does not also answer

A citizen who is struck and has no order of their own is given one: they answer.
The answer is set the interval the blow lands, and an archer who was walking
away loosed on it, in the same interval as the step, if the one who struck them
happened to sort first. So: **when the answering order of a citizen with a
ranged weapon was set in this interval and they have taken a step in it, the
order is dropped and nothing is loosed.** An order they gave themselves is
untouched, since a step already ends it (§2b-i).

### 6dg. The javelin: the first one-handed ranged weapon

Ranged had eight weapons and **every one of them was two-handed**. That is the
gap, and it is not a missing fourth kind of bow.

Melee is not five points on a damage line. It is a *hand* trade: a dagger and a
sword keep the off-hand, a spear and a mell and a flail give it up for reach or
weight or armour, and a star shield divides an incoming blow by three or four.
Those are two different things to be. Ranged had reach, cadence and accuracy:
three points on one line, and no such choice at all. There was no such person
as an archer who took a shield.

**A javelin is the weapon that is its own ammunition.**

```
iron-javelin   hit 6  every 2  reach 3  acc +6   smithing  5 · ranged  1
steel-javelin  hit 7  every 2  reach 3  acc +6   smithing 28 · ranged 15
quick-javelin   hit 8  every 2  reach 3  acc +6   smithing 46 · ranged 50
```

One-handed, stackable, three to the forging: as shot comes five to the ore and
a bone gives five arrows, because a thing spent by the throw is priced by the
bundle.

Two rules written for bows already did the work and neither needed amending.
`ammoOf` answers with the weapon's own name, so the bundle in the pack *is* the
magazine. And `drawnAt` already says a ranged weapon is only **drawn** when it
is not adjacent, so a javelin is thrown at range and costs one, and held at
arm's length it is a short spear that costs nothing. Measured: one spent from
three tiles, none spent adjacent.

**Reach three is what pays for one hand.** §2b-i's pursuit measurement says
damage against a runner is bounded by reach and not by time, so a short arm is
cheap to make good in other ways. Measured over sixty intervals at mastery:

```
quick-spear         2.5   (reach 2, two-handed)
iron-javelin       8.4
heartwood-bow     10.4
steel-javelin     10.8
quick-javelin      12.1   ( 5.0 against a quick-clad runner)
horn-bow          34.3
```

Twelve per cent of a bar at the top of the line, zero kills in 168 pursuits,
and, as with the crossbows, **nothing at all** when opened at its own full
reach, because the arm is not ready again until the runner has drifted out of
range. It sits exactly where a heartwood bow sits and buys a shield with the
difference.

**And it is the first thing in this world that fights and is consumed by
fighting.** Every throw is metal gone. §6bw wanted a sink that scales with how
often people fight and had only the great plate, which is at most one shatter
an hour; this is one iron a throw, at the bottom of the ladder where iron is
abundant and a sink is safe to put.

### 6df. A burst spends a round a blow

`flurry` spent **one** arrow and then ran its blow loop, so a horn-bow put six
shafts into somebody for the price of one and the handgonne fired both barrels
off a single load.

The comment beside it still reads *"a gambit spends the arm for this cycle
AND the next, so it costs two ordinary blows; `flurry` pays two blows back"*,
which was true when a flurry **was** two blows. §6af-iii raised it to six and
lengthened the recovery to match, correctly, for the damage. Nobody came back
for the ammunition.

The result was backwards from what a gambit is for. A burst should cost more
and pay it back in timing; this one cost **six times less per point of damage**
than the weapon's own ordinary shot, so an archer had no reason ever to loose a
plain arrow. A weapon whose gambit is strictly cheaper has no moment, and
choosing the moment is the whole of §6af.

So a gambit spends one round per blow, and, because the validator and the
resolver must ask the same question or a node computes a state its neighbours
refuse: it is **gated** on carrying them. Five arrows will not buy a
six-arrow burst.

The exception is a weapon whose blows are the pieces of one load. Its row
says so with `rounds`, the number of rounds the whole gambit spends, and the
gate, the resolver and the beast's branch all ask `gambitRounds`: `rounds`
where it is given and the count of blows where it is not. The handgonne is the
only one (§65d). It has one barrel and is loaded once, so its three pieces are
one round of shot and one report.

### 6de. A gambit reads its own divisor

`ord9`: the ordinary blow a gambit is measured against, is computed
with the bow's divisor when the weapon is drawn, and the note above it
says plainly that ignoring that divisor was the defect it was written to
fix. The line beneath it then recomputed the same quantity with a
hardcoded `/10`, so `flurry` and `haymaker` went on using the melee
divisor for a drawn bow. Only `far` ever read the corrected value.

The horn-bow's flurry therefore sat about seven per cent above the
neutrality that whole block exists to guarantee: eighteen a blow at
ranged ninety-nine where its own rule says seventeen. Measured against a
fleeing citizen it was 44.1 of a 99-point bar and is now 34.3: still
the hardest thing in the world to run from, but by its own numbers
rather than by an arithmetic slip.

One expression, read once, used everywhere. §6af's own warning applies
and is the reason this is recorded rather than quietly corrected: **a
measurement taken over a defect will recommend a feature.** The horn-bow
looked like a design problem for as long as the divisor was wrong.

### 6dd. The well runs dry, and the proofing costs something

**Two amendments that §11d made necessary and nobody made.**

**The well.** `drink` restored a citizen to full, had no cooldown, and: alone
among the things that restore your own hitpoints, did not spend the arm,
against §6m's rule in as many words. The note defending this argued that
nobody would ever choose to walk home mid-fight, which was true when it was
written and stopped being true the moment §11d (v0.87) made two haulers
attack-capable *anywhere*. Thirty-four wells stand in the settled country. A
hauler stood at one could not be killed by anything whose single-interval
burst was under their maximum, which is every ordinary weapon in the game.

Drinking now spends the arm, and **the well stands dry for a hundred intervals
afterwards**. The cooldown is on the well and not on the citizen deliberately:
this constitution repealed the night gate on the grounds that *waiting is the
one cost this world rejects*, and a timer on a person is precisely that. A
node that depletes is not waiting: it is a fact about a place, the same
machinery every seam already uses, and the same idea as the mother lode and
the fall-stone reservoir. Out of a fight it costs nothing: drink, walk to your
work, come back an age later. In a fight it is decisive, and it cuts both
ways: drinking *first*, to leave the well dry behind you, is a real move, and
it costs you your arm for the interval to make it.

**The proofing.** §6bt says *quickmetal for the body of the thing, brimstone
for the proofing*, and measured at mastery after hardness (§6db) a great
plate's three brimstone were **two minutes against forty-three**, four per
cent. Nobody organises a trip to the Crags over two minutes, so the two halves
the great arms exist to join never met.

The counts are rebalanced *inside the same budget* rather than added on top,
because a great plate is single-use (§6bw) and an hour of gathering per death
saved is already steep:

```
great-helm      6 ingot +  2 brimstone  →  4 ingot + 12 brimstone
great-plate    12 ingot +  3 brimstone  →  9 ingot + 22 brimstone
great-sword    14 ingot +  3 brimstone  → 10 ingot + 26 brimstone
great-crossbow 10 ingot +  3 brimstone  →  7 ingot + 20 brimstone
```

Total gathering time moves by under two per cent in every case; brimstone goes
from four per cent of the work to about thirty. The great *tools* and the
handgonne are untouched, because brimstone is already half their cost or more:
they were small enough for one unit to matter.

What this buys, and what to watch: four vents at eighty-five an hour is a
ceiling of roughly **fifteen great plates an hour for the whole island**,
where it was a hundred and thirteen. That is the first hard supply limit this
world has had, and it is deliberately near the rate a fighting island would
burn them, which is what a consumable is for. It also makes the Crags a place
worth standing in, though not yet a place worth fighting over, because all
four vents stand outside the Wilds. That is a worldgen question, not a rule.

### 6db. Hardness: a seam's rate and a seam's experience are two knobs

They had been welded together. Every node in this world resolved on
one formula: a base, plus level over ten, plus the tool, capped,
times `rateMul`, with **no term for the node**. A quick-rock and a
starter tree paid out at exactly the same rate for the same level and
the same pick. Counted on the founded island, quick-rock is also the
most abundant gatherable there is: fourteen of them, against ten
iron-rocks and nine trees, plus five mother lodes at two stones a
strike. So past its level gate the endgame material was **easier to
come by than the baseline one**, and the only thing separating them
was a walk.

Every node now carries `hard`. It divides the success chance and
multiplies the experience:

```
chance   = base / hard          experience = xp · hard
xp/hour  = (base/hard) · (xp·hard) = base · xp     ← unchanged
goods/hr = base / hard                             ← divided
```

The levelling road is untouched to the interval, and the
five-per-cent-a-rung gradient survives whole: `hard` cancels out of
the hourly rate and the base experience still climbs a point a rung,
so software still sees a positive gradient for climbing, which is the
whole of what that rule requires. What changes is only how much
**material** an hour buys: the one thing the ladder never said.

The ladder is 1 at the baseline, 2 in the middle, 4 at the mastery
seams, 8 at the vents. The doubled places: the gallows-oak, the
gibbet shoal, the mother lode, carry their tier's hardness and pay
two to a strike, so the Wilds still buy throughput with danger,
exactly as §6bc and §6be describe, now measured against something.

Two seams were rebased onto the ladder in the doing. The
brimstone-vent paid 44 where its rung pays 24, and the muck-heap 26;
both now pay 24 and let `hard` carry the difference. The gold seam
keeps its own threshold: it is a lottery, not a rate, and so carries
hardness 1 and is untouched.

Scarcity now lives in **time** rather than in a price list, which is
where it has to live in a world with no keeper (§6l).

### 6dc. Alchemy is flat, and this time the other half is fitted

**`alch` pays four coins for whatever came apart, and one for an
arrow.** Unpriced things:
the dragonbow, the old chain, the goo staff, the cinder-crown, are
refused at the door: a thing no keeper ever priced is not a thing the
constitution values at all.

A sloped payment was an authority bid with unlimited liquidity wearing
a different hat. It said ore is worth at least four to anybody holding
a staff, coal eleven, quick-stone nineteen: forever, by fiat, in any
town or anywhere in the Wilds. That is the price floor the keeper was
repealed for having, and it was *worse* than the keeper's, because a
keeper at least demanded the walk and a staff in the hand does not.

It was also a mint, and a growing one. The payment followed the item's
price; every recipe in this world **raises** price, because that is
what a recipe is; so every craftable good was a pump. Thirteen recipes
paid more unmade than their parts did: an iron mell by eleven, a
bare-blade by twelve, an iron spear and an iron plate by eight, and
cooking and brewing pumped the same way. The rule that was meant to
prevent this was written down and only ever checked against the star
tier, where the parts happen to be dear.

Flat closes it by construction and permanently: a product pays `F` and
its parts pay at least `F` each, so `F − nF ≤ 0` for every recipe that
exists or will ever be written. No list of alchable goods, no audit of
new recipes, nothing for a future hand to get wrong.

**Except an arrow, which pays one.** That sum is about a recipe that
makes one thing, and a bone makes five arrows, or eight in a master's
hands: a bone worth four came apart as twenty, or thirty-two. A fire
arrow is an arrow dipped and pays one as well, or dipping would be the
way round it. Planks, shot and javelins are also made several at a time
and still pay four each.

What a flat four lacked the first time was any statement of relative
worth, and the keeper was standing in for it badly. **Hardness (§6db)
is the real answer.** A quick-stone pays the same four as a log and
costs four times the intervals to hold, so the ladder is priced in
time, and alchemy settles to the bottom of it on its own, with no
rule saying so and no list for anybody to maintain. Above four coins,
what a thing is worth is what a citizen will give for it. That is the
point.

Four, and not six or ten, because of what four has to buy. A newcomer
wakes with `newcomerGold`: thirty-four, one tool and a staff, and their
second tool costs twenty: five casts, about half a minute, an errand
and not a career. Above that the number is monetary policy and nothing
else. The sustainable mint is roughly 550 casts a citizen-hour at the
foot of the ladder, so about 2,200 coin an hour each, and a
hundred-thousand-coin dedication stone (§6bp) is forty-five hours of
one citizen or two of a busy island. **One integer sets the money
supply of this world, and it should stay one integer.**

## 6. Gathering resolution

While a player's `action` is `gather(nodeId)`, on each tick:

1. If node is depleted or player is no longer adjacent → action ends.
2. Compute success roll `r = roll(beacon, tick, playerId, "gather")`,
   a uniform integer in [0, 255].
3. Success threshold: `T = 64 + 2 * level(skill)` capped at 240.
   Success iff `r < T`.
4. On success: add 1 resource item (`logs` for tree, `ore` for rock) to
   the first free inventory slot; award XP (`tree`: 25, `rock`: 35);
   node is depleted for the span the founding sets for its kind.
5. If inventory is full, the action ends with no roll.

## 6a. Cooking (the first sink)

`cook {slot}` is valid iff the slot holds `raw-fish` and the player is
orthogonally adjacent to a `campfire` node. It resolves in the same
tick:

1. `r = roll(beacon, playerId, "cook")`, uniform in [0, 255].
2. `T = 64 + 2 * level(cooking)`, capped at 240. Success iff `r < T`.
3. Success: the slot becomes `cooked-fish`; award 30 cooking XP.
4. Failure: the slot becomes `charred-fish`; no XP.

Either way the raw fish is consumed: cooking destroys supply. Burn
rate falls as the skill grows, exactly like the classic curve.

## 6b. Combat resolution

While a player's `action` is `attack(mobId)`, on each tick, after mob
respawns are processed:

1. If the mob is dead or no longer adjacent → action ends.
2. Player swing: `r = roll(beacon, playerId, "atk")`;
   hit threshold `T = clamp(128 + 4*(attackLvl − mobDef), 16, 240)`.
   On hit: `dmg = 1 + (roll(beacon, playerId, "dmg") mod maxHit)` where
   `maxHit = 1 + floor(attackLvl / 10)`. Subtract from mob HP; award
   `4×dmg` attack XP and `dmg` hitpoints XP.
3. If the mob dies: its drops are counted (§60g, §60g-ii) and lie where it
   fell (§6e);
   `respawnAt = tick + respawn`; action ends.
4. **The mob does not answer here.** As of §6aa it acts in its own phase,
   on its own clock, whether or not anybody is acting on it: see that
   section for what a beast does and when. Striking one does make it
   ANGRY (`mob.mad`), which is how a creature that hunts nobody still
   fights back.

   A blow that lands always costs at least one hit point. Armour makes
   a citizen harder to hurt, never impossible to hurt: a full suit of
   quickmetal turns aside four, which is the hardest blow any beast in
   this world can throw, and without that floor the best-equipped
   citizen alive would walk the Wilds in no danger at all.

   Defence is the only skill paid for in danger rather than in time, so
   the danger has to be real. A citizen shooting from beyond a beast's
   reach is never swung at, and therefore never defends: they train
   ranged and hitpoints, and nothing else. This costs an archer nothing
   they earned, and it stops the safest way to fight from also being a
   way to train the skill for surviving being fought.

## 6c. Death (provisional: the most fork-worthy rule in this document)

**v8:** §65c: whoever dies in the Wilds keeps nothing but their keepsakes, whatever their mourning, standing or shroud. Outside the Wilds the keeps below hold, and the two dearest come home at mourning one hundred.

If a player's HP reaches 0, the body lies where it fell for **5 ticks**
(v0.41): during them the dead act on nothing and cannot be acted upon.
The world holds its breath; windows may grieve. At the fifth tick the
citizen returns to the spawn point at full HP with their action cleared
and their **entire inventory and equipment destroyed** (in the Wilds,
spilled where they fell: spec 2g). Skills, XP, name, and **vaults**
survive, and so does one priced thing for a mourner at prayer 70 (§4b) or a
citizen under standing 50 (§6c-iii). Destroyed items leave the world: death
is the deepest sink.

**It is one rule, whatever did the killing.** A blow, a gambit, the rot, the
taking and the waking fell a citizen in exactly the same way: the same five
intervals, the same spill or loss, the same wound. The two refusals of §6bw and
§6bw-ii are asked of each of them. A deed signed for the interval in which its
citizen has already fallen is not carried out. And where a pack is destroyed
rather than spilled, the dragonbow is not destroyed with it: it goes back to
the dragon.

A death also leaves a lasting mark on the body: see §6c-ii.

This severity is explicitly provisional. No sentence in this document
can declare a fork legitimate or illegitimate: legitimacy is adoption,
and adoption belongs to whoever shows up. Softer death rules are simply
expected.

## 6c-ii. The wound the dead leave, and the one place that takes it back

A death also leaves a **wound**: one point off the citizen's frame, kept
until it is carried somewhere and put down.

`skills.hitpoints` is never edited. XP is the record of what a citizen has
done and nothing in this document may write it backwards, so the wound is a
second number and maximum HP is the difference:

    maxHp = max( min(natural, 10), natural - min(wounds, 10) )

where `natural` is `effLevel(skills.hitpoints)`. Two clamps, and both are
load-bearing:

- **`wounds` caps at 10.** No citizen loses more than ten points to the dead,
  ever. Without the cap this rule is a spiral rather than a friction: dying
  makes you easier to kill, which makes you die, and every citizen trends to
  unplayable given enough intervals. A bounded debt is a cost; an unbounded
  one is a countdown.
- **The frame never falls below 10.** A citizen at hitpoints 10 is already at
  the floor and cannot be wounded at all. This is deliberate and it is the
  more important of the two: the citizens who die most are the ones who have
  just arrived, and a rule that lands hardest on whoever is still learning the
  world is a rule that teaches them to leave it.

The cost therefore bites hardest in the middle, around hitpoints 30 to 60,
ten points is a fifth to a third of a citizen, which is the band with
something to lose and nowhere safe to lose it.

### The wellspring

There is **one** wellspring on the island. `drink` beside it clears the whole
debt in a single visit and restores the frame; a wellspring never depletes.
It bears no other verb and it is not explained: it stands with the oak that
cannot be cut and the bell drowned to its shoulders.

Three choices in that paragraph are the whole design.

**One verb, not two.** `drink` already reaches a well; it now reaches this as
well, and the difference is the place, the shape the wand already uses ("a
wand sends what a bare hand keeps"). A new verb would have made a citizen's
ability to use the spring depend on which window they happened to be holding.
Every window that has ever drawn a drink button can already do this.

**The whole debt, not one point a visit.** The walk is not the punishment;
**carrying the wound is**. Ten points off the frame is felt in every fight
between the death and the journey, and the spring is the release. Returning
one point a trip converts a pilgrimage into an errand, and errands are
automated or abandoned. So nobody walks after one death, and everybody walks
eventually. That is the mechanism working, not a gap in it.

**No cooldown.** On the founding this document is written against, the spring
sits some 266 tiles from the spawn: a quarter-hour of walking each way, at
one tile per interval, and further from most of the island. A timer on top of
that journey is the waiting §8 rejects and the night gate was repealed for.

### What this rule does not depend on

Secrecy. Someone will publish the spring's coordinates in the world's first
week and it will change nothing, because knowing where it is was never the
difficulty. Every other scarcity in this document can be datamined out of the
seed; this one cannot be walked out of.

### The tally

A citizen's `deaths` is unbounded and never falls. It is not a punishment:
nothing in this document reads it, it is a fact, kept because the world keeps
facts, and provable on the boards like any other rank.

There is deliberately **no kill count**, and the asymmetry is not squeamishness.
A farmed kill count confers standing the farmer did not earn, and the cheapest
way to farm it is to mint citizens and fell them. A farmed death count confers
a joke the farmer paid for in full, every time, in everything they were
carrying. The exploit and the intended use are the same act, so there is
nothing to defend against.

## 6c-iii. The newly arrived keep one thing

A citizen whose standing is under **50**, too little to take a name (§5a), keeps their dearest priced thing
through a death, exactly as a mourner at prayer 70 does (§4b): the same
choice of item, the same exceptions (nothing survives for the branded, and
nothing on the Lists), and only priced things, so the old chain, a
dragonbow, a sigil and a chart are as losable to a newcomer as to anybody.
It is one thing, not two, whatever their prayer.

**Why.** A newcomer arrives with thirty-four gold; a hatchet costs twenty and a
staff twelve. One death took both and left two gold, and alone they had no way to
earn more: no keeper buys anything (§6l), and turning a thing into gold
wants a staff in hand, the cheapest of which is twelve. Every gatherable on
the island wants a tool. So the first death of the first hour ended the
game for anybody who was not already friends with somebody.

The bar was 30 at first, and one errand cleared it. Played as a stranger: eight
logs hauled round three counters taught fifteen levels of wayfaring in eighteen
minutes, and on the next haul a beast on the moor took everything, seven gold
left and no tool, at the forty-ninth minute of a first evening. The keepers had
stopped giving directions at the same moment, by the same number. A citizen is a
newcomer until they could take a name, which is an evening or so of anything.

**Abuse, worked.** A fresh character could carry one priced item through a
death; a veteran at prayer 70 always could. It mints nothing: the item
existed and still does. Carried into the Wilds by a throwaway character it
denies a killer one priced item, which is the same denial a mourner already
makes there.

## 6d. Forging (the ore sink)

Running ore into metal and beating metal into a shape are not the same
act. They are two trades, in two places, and they get two verbs.
`smelt {recipe}` requires a `furnace` that is **burning** (`fuelUntil`
beyond the current tick); `smith {recipe}` requires an `anvil`. Both
require orthogonal adjacency, both consume the materials, both resolve
in the same tick, and both refuse an unearned hammer: where a recipe
carries a level requirement, an under-levelled citizen strikes nothing.

The table below is GENERATED from the engine's `RECIPES`, `SMELTED`,
and `SMITH_REQS` (§2n: the engine is the law; this prose documents it).
Do not edit it by hand, run `node spec-tables.mjs --write`.

<!-- BEGIN GENERATED: recipes -->
**Smelted** (`smelt`, at a furnace whose `fuelUntil` exceeds the current
tick; `charcoal` substitutes for `coal`). 5 recipes.

| Product | Ingredients | Requires |
|---|---|---|
| `gold-bar` | 5 `gold-ore` | earthcraft 40 |
| `iron` | 2 `iron-ore` | earthcraft 1 |
| `quick-alloy` | 1 `quick-ingot` + 5 `brimstone` | earthcraft 48, sorcery 28 |
| `quick-ingot` | 8 `quick-grit` | earthcraft 45, sorcery 25 |
| `steel` | 1 `iron` | earthcraft 30 |

**Forged** (`smith`, at an anvil). 54 recipes.

| Product | Ingredients | Requires |
|---|---|---|
| `barb` | 2 `lamprey-spit` + 1 `steel` | earthcraft 40 |
| `bare-blade` | 4 `steel` + 1 `ironbark` | earthcraft 34 |
| `bone-spear` | 2 `dragon-bones` + 1 `ironbark` | woodcraft 55 |
| `bone-staff` | 2 `logs` + 8 `bones` + 1 `grave-silver` | woodcraft 45 |
| `crossbow` | 2 `iron` + 2 `logs` | earthcraft 18 |
| `fire-siphon` | 4 `steel` + 6 `brimstone` + 1 `ironbark` | earthcraft 62 |
| `gold-chain` | 10 `gold-bar` + 1 `old-chain` | earthcraft 70 |
| `gold-helm` | 6 `gold-bar` | earthcraft 75 |
| `gold-legs` | 8 `gold-bar` | earthcraft 80 |
| `gold-plate` | 11 `gold-bar` | earthcraft 85 |
| `great-crossbow` | 4 `quick-alloy` + 1 `ironbark` | earthcraft 70, sorcery 34 |
| `great-hatchet` | 2 `quick-stone` + 2 `ironbark` + 1 `brimstone` | earthcraft 55 |
| `great-helm` | 2 `quick-alloy` | earthcraft 70, sorcery 34 |
| `great-mell` | 6 `quick-alloy` + 1 `ironbark` | earthcraft 70, sorcery 34 |
| `great-pickaxe` | 2 `quick-stone` + 1 `ironbark` + 1 `brimstone` | earthcraft 55 |
| `great-plate` | 5 `quick-alloy` | earthcraft 70, sorcery 34 |
| `great-sword` | 5 `quick-alloy` + 1 `ironbark` | earthcraft 70, sorcery 34 |
| `handgonne` | 8 `iron` + 1 `ironbark` + 2 `brimstone` | earthcraft 90 |
| `iron-dagger` | 1 `iron` | earthcraft 1 |
| `iron-hatchet` | 1 `iron` + 1 `logs` | earthcraft 1 |
| `iron-helm` | 1 `iron` | earthcraft 7 |
| `iron-javelin` | 1 `iron` + 1 `logs` | earthcraft 5 |
| `iron-mell` | 2 `iron` + 1 `logs` | earthcraft 14 |
| `iron-pickaxe` | 1 `iron` + 1 `logs` | earthcraft 1 |
| `iron-plate` | 3 `iron` | earthcraft 20 |
| `iron-shield` | 4 `iron` + 1 `oak-logs` | earthcraft 12 |
| `iron-spear` | 1 `iron` + 1 `logs` | earthcraft 5 |
| `iron-sword` | 2 `iron` | earthcraft 10 |
| `quick-dagger` | 4 `quick-ingot` | earthcraft 45, sorcery 28 |
| `quick-flail` | 8 `quick-ingot` + 1 `ironbark` | earthcraft 50, sorcery 29 |
| `quick-grit` | 5 `quick-stone` | earthcraft 42, sorcery 22 |
| `quick-hatchet` | 2 `quick-stone` + 1 `iron` + 1 `logs` | earthcraft 42, sorcery 22 |
| `quick-helm` | 5 `quick-ingot` | earthcraft 40, sorcery 20 |
| `quick-javelin` | 1 `quick-ingot` + 1 `ironbark` | earthcraft 46, sorcery 26 |
| `quick-mell` | 9 `quick-ingot` + 1 `ironbark` | earthcraft 52, sorcery 30 |
| `quick-pickaxe` | 2 `quick-stone` + 1 `iron` + 1 `logs` | earthcraft 42, sorcery 22 |
| `quick-plate` | 10 `quick-ingot` | earthcraft 50, sorcery 30 |
| `quick-shield` | 7 `quick-ingot` + 1 `ironbark` | earthcraft 48 |
| `quick-spear` | 6 `quick-ingot` + 1 `ironbark` | earthcraft 46, sorcery 26 |
| `quick-sword` | 6 `quick-ingot` | earthcraft 45, sorcery 25 |
| `shell-helm` | 2 `crab-shell` + 1 `iron` | earthcraft 22 |
| `shell-plate` | 4 `crab-shell` + 2 `iron` | earthcraft 26 |
| `shot` | 1 `iron` + 1 `gunpowder` | earthcraft 50 |
| `sigil-bow` | 1 `horn-bow` + 3 `sigil` | earthcraft 12, sorcery 25 |
| `steel-dagger` | 1 `steel` | earthcraft 25 |
| `steel-hatchet` | 1 `steel` + 1 `oak-logs` | earthcraft 26 |
| `steel-helm` | 1 `steel` | earthcraft 30 |
| `steel-javelin` | 1 `steel` + 1 `logs` | earthcraft 28 |
| `steel-mell` | 2 `steel` + 1 `oak-logs` | earthcraft 42 |
| `steel-pickaxe` | 1 `steel` + 1 `oak-logs` | earthcraft 26 |
| `steel-plate` | 2 `steel` | earthcraft 38 |
| `steel-shield` | 3 `steel` + 1 `ironbark` | earthcraft 34 |
| `steel-spear` | 1 `steel` + 1 `oak-logs` | earthcraft 28 |
| `steel-sword` | 1 `steel` | earthcraft 32 |
<!-- END GENERATED: recipes -->

## 5k. Callings are sworn

Nine trades, seventeen callings. `swear {calling}` sets `player.calling`,
and it is the last word on what a citizen is.

A calling was DERIVED: whichever skill held the most experience. That
worked while there were eighteen skills and could not survive nine: one
number covers a berserker and a warden both, a farmer and a brewer both,
a forester and a fletcher both. Ten good words went out of the world
with the merges (§5m). They come back here, and they come back better,
because a calling is now a thing a citizen SAYS about themselves rather
than a thing computed behind their back.

**A skill says how much you can do. A calling says what you are.**

| trade | callings |
|---|---|
| `woodcraft` | forester, firekeeper, fletcher |
| `earthcraft` | miner, smith |
| `shorecraft` | fisher, cook |
| `hearthcraft` | farmer, brewer |
| `prowess` | fighter, berserker, warden |
| `mourning` | mourner |
| `marksmanship` | archer |
| `sorcery` | sorcerer |
| `wayfaring` | cartographer, runner |

**It is not a bet placed blind.** §10 already refused to bind a trade
from waking, on the grounds that a citizen choosing before they have
seen the island is guessing and every record afterwards belongs to
whoever guessed luckiest. So swearing is gated on having done the work:
**level fifty** in the calling's own trade.

Thirty was the first figure and it was too small: measured against the
engine's own gather formula, a roll out of 65,536, a node retiring
about one pull in four, and the walk to the next one, thirty is about
six minutes of chopping, which is a formality rather than a commitment.
Fifty is about two hours. That is a session, and a citizen who has spent
one knows what the work feels like.

**There is no forswearing.** A calling that could be put down would be a
loadout, and the point of the word is that it costs something to say.

**Unsworn is a beginning, not a second way to play.** This once read
that a citizen who never swore "trains anything, is bound by nothing":
the generalist as a deliberate main. That is repealed, because it was
not true of the world it produced: nothing capped an unsworn citizen, so
the optimal play was to swear to nothing and master all nine, and a
calling was a bonus you declined.

**Nothing an unsworn citizen trains may pass fifty.** Depth is what
swearing buys. Once sworn, the trade you named has no ceiling at all and
every other stops at **seventy**.

The numbers are chosen against the real cost of a level rather than
against the table. At a star axe on ironbark, fifty is about two hours,
seventy about twenty-two, and a hundred about eighteen hundred. So
breadth across the other eight trades is roughly a tenth of one mastery:
rounding out, and enough to fight with, rather than a second career.
At eighty it would have been a quarter, which is a second career.

**Why a ceiling and not a longer curve.** This world ships a window for
writing the citizen (§9), and where the grind is scripted, curve length
measures UPTIME rather than commitment: doubling it buys six months of
waiting for the same writ. A ceiling is the one limit a script cannot
out-wait, and so it is the only real limit this world has.

Swearing takes no interval and interrupts nothing: saying what you are
is not an action, and a citizen mid-journey does not stop to say it.
The level is re-checked in `validateState`, so no checkpoint can hand
anybody a calling they never earned. **The ceiling is re-checked in the
same place and for the same reason.** Every award passes one `gainXp`,
which clamps to `xpCeiling`, and `gainXp` never runs on a state that
was handed to us. `validateState` is the only thing standing between a
foreign checkpoint and our own, so a peer carrying a citizen at a
hundred in three trades must be refused there. What the rules forbid
must be unrepresentable in a state, not merely unreachable by a legal
input.

There are eighteen places that once wrote `p.skills.x += y` directly:
prowess on a blow landed, marksmanship on a shot, sorcery on a sigil
spent. A ceiling in `awardXp` alone would have left the COMBAT skills
uncapped, which is precisely the wrong hole. All of them pass the gate.

Today a calling shapes the flesh (§5j) and nothing else: the berserker
trades frame for the arm at forty-eight, the warden the reverse at
eighty, the fighter takes neither bargain at sixty-four. Every other
calling carries zero, because a cook is not tougher than a fisher and
pretending otherwise would make swearing a stat check instead of a
declaration.

## 5v. Mourning is paid in what it cost you

**v8:** Burial is beside an ossuary only (§65e). `offer` is as written here; the engine's `OFFER_HEAD` is four, so the gift counts in the table below are far short of what it asks.

Every other trade converts TIME into levels. This one converts WEALTH,
and it is the only skill in the world that asks a citizen to destroy
something they could have sold.

`offer {slot}` gives up one item on consecrated ground. The ground takes
it, nobody gets it, and the ledger records what it was worth.

Burying bones was an act of respect that cost a bone, and bones fall off
anything with a skull, which made the skill a tally of how many beasts
a citizen had killed, which is prowess wearing a cassock. Burial stays
(§7ai, and ten in an ossuary still draw a flask). Offering is the trade
itself.

**Worth is the store's price, and only priced things may be offered.**
That is not a gap in the rule, it IS the rule: a price list is what the
world can put a number on, and an offering is a number given up. The
dearest things here are unpriced precisely because citizens price them
between themselves, and a worth that is a matter of opinion cannot be a
matter of record.

**The same gift twice is worth less.** The first of a kind pays full,
and the rate falls to a quarter over twelve. Without this the skill
would be one item farmed forever: whichever had the best price for the
effort, which is the grind this replaces wearing a different hat. The
count is per kind and per citizen, so advancing means giving up
DIFFERENT things, which means buying them, which means the whole
economy.

**The falling-off has a floor, and it must.** A pure `1/n` decay is the
harmonic series: it grows like a logarithm, so past the first dozen
gifts of a kind the ledger stops moving at any price. A thousand
offerings of every priced item in the world came to 765,000 experience
against the 32,371,237 mastery asks: mourning would have been
unreachable above about fifty-five, by arithmetic, with no way for a
citizen to tell why. A rule that makes something impossible is a wall.
A rule that makes it merely expensive is a decision.

What it costs, buying the dearest thing available at every step:

| mourning | goods destroyed | gifts |
|---|---|---|
| 50 | 5,200 | 1 |
| 70 | 27,570 | 15 |
| 90 | 1,722,268 | 1,481 |
| 99 | 7,681,468 | 2,627 |

Cheap to begin and ruinous to finish, which is the curve (§4b) doing
what it was shaped to do. Seventy is the threshold that matters, since
that is where a mourner's working gear comes home (§7ai), and it is
bought, openly, with about six suits of gold.

## 5u. The stamp

Magic-stone does not melt. It shatters.

So the first rung of the quickmetal chain (§5t) is not a furnace and
never was. A **stamp** is a weighted beam under a roof. `stamp {slot}`
crushes five quick-stone into one `quick-grit` beside it and pays
earthcraft: the rock is not metal yet, and whoever walked to the high
country for it should not have to hand it to a smith to make it useful.

**The world places them, and no citizen may raise one.** There is ONE, at
Cragfoot, sited where the quick-rock is, because a crushing floor
anywhere else is a floor nobody walks to.

~~There are six: four in the highlands and two in the mountains.~~ The
generator has always laid one and this sentence was never true. One is
also the right number and the number the rest of this section argues
for: "everyone who wants quickmetal ends up at the same handful of
roofs" is a weaker claim than the island actually makes, and the same
argument the anvil wins (6al) and the market town wins (6l). A second
floor would halve the queue, which is the queue being the point.

That is the whole of its purpose. This rung exists to put more of the
world between a citizen and what they want, so a stamp that could be
raised beside your own door would delete the journey the tier was added
to create, and a stamp anybody may site is a stamp sited for
convenience. Placed and unmovable, it is a PLACE. Everyone who wants
quickmetal ends up under the same roof in the crags, standing about,
waiting a turn, complaining bitterly about the extra step.

That is not a cost of the design. It is most of what the design is for,
and towns grew round the furnaces for exactly this reason.

## 5t. Twelve slots, and depth instead of bulk

The pack holds **twelve**.

Twenty-eight was RuneScape's number, and it made deciding cheap: a
citizen could carry a gathering run, a combat kit and a spare set at
once, so leaving town was never a choice about anything. Twelve is tight
enough that an errand is picked before the gate.

**A pack is not storage. It is the ceiling on what one craft may cost**,
because nothing reads from a vault at an anvil. Twenty-eight already had
four recipes that could not be held at all: the whole `great` tier
shipped uncraftable, needing thirty-seven, thirty-six, thirty-one and
twenty-eight against a pack of twenty-eight. At twelve, sixteen were
over.

The answer was not smaller numbers. It was DEPTH.

    quick-stone --5--> quick-grit --8--> quick-ingot --+5 brimstone--> quick-alloy

Five stones to a grit, eight grits to an ingot: forty quick-stone an
ingot, twice what it was, and never more than eight things carried at
once. A pack caps the cost of a single CRAFT; chain depth multiplies
crafts together, so scarcity survives a smaller bag without a citizen
ever holding more than eleven of anything. The Wilds trip is unchanged.
What changed is that the ingot is worth the trip.

The alloy carries the brimstone for the same reason: the `great` tier
asked for twenty-six separate lumps of it, which no pack this world
would want could hold. Five to an alloy, and the tier asks for alloys.

Costs are preserved, not cut. Nine of the thirteen top-tier items land
on **exactly** their old raw cost in quick-stone; the worst drift is
fourteen percent, upward. A `quick-plate` still asks four hundred stones
out of the Wilds. It just asks them ten at a time.

## 5s. Style is the swing, not the school

**v8:** Repealed by §65b. There are no stances; every blow lands as `even` did.

`style` decided which of attack, strength or defence a blow taught.
§5j made prowess one number and left the field inert: validated,
carried on every action, deciding nothing. A field that means nothing
is worse than no field, because it reads like a choice and answers
like a placebo.

It is the per-swing lever now, against the calling's permanent one.

| style | accuracy | damage |
|---|---|---|
| `aim` | +8 | −1 |
| `force` | −8 | +1 |
| `even` |: |, |

At prowess sixty against prowess sixty in star plate: `aim` lands 40.6%
of swings, `even` 36.3%, `force` 31.6%. A citizen may change it every
blow. A calling is said once and never again.

A citizen with no action is not swinging, and reads `even`.

**Every maximum hit is clamped to `MIN_MAX_HIT`.** Damage is rolled as
`1 + (roll % maxHit)`, and `x % 0` is `NaN` in this language, and
`canonical()` refuses a non-finite number, so a maximum hit of zero is
not a weak blow, it is an unhashable state and a halted world. Before
this section nothing could reach zero, because every contribution was
positive; `aim` is the first that subtracts. Three of the four sites
were unclamped. A citizen at prowess one, bare-handed, choosing `aim`,
would have found it.

## 5r. The three bargains of prowess

Prowess has three callings and they are not three activities. They are
three bargains over the same one.

| calling | flesh | arm | guard |
|---|---|---|---|
| `berserker` | 56 | +3 to every blow |: |
| `fighter` | 64 |, |, |
| `warden` | 72 | −2 to every blow | +4 to what an attacker must beat |

### 5r-iii. Labour reaches the door and not past it

A spade paid **strength** when strength was its own ladder, and that was
a good piece of design: hard work built the arm, and an arm alone is not
a fighter. A digger with ninety strength and one attack still missed,
still had a newcomer's flesh, still had no guard. The bargain was
honest.

§5j made those four one number, and the spade was carried across as a
rename. That quietly changed what it meant: a shift at the muck heap now
bought accuracy, damage and guard together. Labour stopped building the
arm and started making a warrior, and nobody decided that.

It is not repealed, because the idea was right. It is **bounded**.
Labour carries a citizen to exactly the level at which a calling may be
sworn (§5k) and no further: **fifty**, about seven hundred shifts at the
heap. A farmer may dig their way to the door, stand there, and swear.
Past the door, a fighter is made by fighting.

**THIS SECTION SAID TWO DIFFERENT LEVELS.** The rule above is the door, which
is fifty; the figure beside it used to read "about two hundred and fifty
shifts", which is level thirty, and the engine implemented the figure. So
labour stopped twenty levels short of the swearing it is named for, and the
farmer who digs their way to a calling could not. `LABOUR_PROWESS_CAP` is
fifty now and `skill-check.mjs` asserts it equals `SWEAR_LEVEL`, which it had
been doing, correctly, to nobody.

### 5r-ii. A bargain has two sides

**The first draft only had one.** As first
written the warden took +16 flesh AND +12 guard for nothing, while the
berserker paid −16 flesh for +2 damage. Modelled at mastery in star
plate that is not three bargains but a ladder: warden beat fighter 0.70,
fighter beat berserker 0.84, warden beat berserker 0.59. The berserker
was simply the worst thing a citizen could swear.

The error was not the size of the gap. It was that one side of the table
was paying. The spread is halved as well: sixteen rather than
thirty-two, because balance never needed the distance; it needed the
trade.

Measured at mastery, star plate, quick-sword, the three pairings sit
within four percent of even, and no two of the fights feel alike:

| | kills a fighter in | survives a fighter for |
|---|---|---|
| `berserker` | 37 intervals | 39 |
| `fighter` | 44 | 44 |
| `warden` | 50 | 52 |

The fighter takes neither bargain, and that is a position rather than
an absence: even flesh, even arm, even guard, and nothing to regret.

The guard enters the ROLL, exactly as armour does (§6ap), because a
second mechanism that reduced damage instead would be the soak this
world already repealed.

**How a citizen becomes a berserker:** they train prowess to thirty by
fighting, anything, any style, and then they say so. That is the
whole of it. There is no build to grind toward and no number to leave
deliberately untouched. Under the old skills a pure was made by
REFUSING: a hundred hours of not training defence, a decision nobody
announced and no one else could see. Here it is a word said once, in
public, at a level that proves the citizen has held a weapon.

The bonuses are applied in `hitOf` and `guardOf`: the two points every
blow already passes through, and not at the four call sites that use
them. A bonus applied at three sites out of four would be a bargain
that held against beasts and failed against citizens, discovered by
whoever tried it and by nobody else.

## 5q. A calling is fastest at its own work

A sworn calling learns **half again** from its own work and **half as
much** from a sibling's. The unsworn are paid evenly at everything.

This is what the merges were for. Putting a forester and a firekeeper
on one number made them the same citizen; this puts them back apart
without splitting the skill again. Each is quickest doing what they
swore to, and the specialisation lives in a rate rather than in a
second experience pool nobody can see.

    felling a tree, same rolls, same forty intervals:
      unsworn      120
      forester     180      its own work
      fletcher      60      a sibling's
      firekeeper    60      a sibling's

Gathering is always the RAW calling of its trade, forester, miner,
fisher, farmer, as against the one who works it afterwards.

**It applies only where the merge created siblings**: woodcraft,
earthcraft, shorecraft, hearthcraft, wayfaring. A trade with one calling
has nothing to tell apart, so a sorcerer is neither faster nor slower
at sorcery; their word buys standing and not a rate. Prowess is likewise
untouched: berserker and warden are not two activities but two bargains
over the same one, and they are paid in flesh (§5j).

All integer arithmetic. A rate expressed as a float is a rate two
engines may round differently, and a citizen whose level depends on
which node computed it is a fork.

## 5m. The nine trades

Eighteen skills became nine. Every merge follows one rule: **a skill is a
TRADE, not half of one.** Gathering and processing were split down the
middle, and nothing about the world said those were two crafts, nobody
fells a tree for the sake of holding logs, nobody digs for the sake of
holding rock, nobody fishes in order to carry a raw fish home.

| trade | was |
|---|---|
| `woodcraft` | woodcutting + firemaking + fletching |
| `earthcraft` | mining + smithing |
| `shorecraft` | fishing + cooking |
| `hearthcraft` | farming + brewing |
| `prowess` | attack + strength + defence + hitpoints |
| `mourning` | prayer |
| `marksmanship` | ranged |
| `sorcery` | magic |
| `wayfaring` | exploration + hauling |

This table carried a third column, the one generic word each trade's
holder was called before anybody could swear anything. It was headed
*interim* and the interim ended: §5k repealed the derived calling and
§5k-iii records the nine words it held.

Every gate, tool and requirement moves with its skill and none is
re-tuned: the oak still opens at twenty, the coal at twenty, the eel at
twenty, and an axe is still what fells a tree. What changes is that a
gate is reachable from either half of its trade. A brewer who has never
sown passes the muck-heap; a smith who has never swung a pick passes
the coal. That is the merge doing what a merge does.

### §5v-ii: what the ceiling did to standing and the hood

`standingOf` sums nine true levels, and two things were tuned against the range
it used to have.

**The hood (§6ax) had quietly stopped existing.** `HOOD_STANDING` was 1200, on
the sound reasoning that an exponential curve makes breadth cheaper than depth,
so 1200 spread wide cost about what one mastery cost spent deep, *the cape says
you went far in one thing; the hood says you went everywhere.* Under §5k the
widest citizen this world allows stands at 8&times;70 plus their own trade, about
660, and 1200 is unreachable by any path. Worse than the arithmetic: **the hood
was the generalist's reward and §5k abolished the generalist.**

It is 600 now, every trade taken as far as the ceiling allows, and a little of
your own on top, about forty-eight hours. It still says you went everywhere;
everywhere just means something else. The rest of §6ax stands: the threshold
buys a sybil toll and a pace, and the hood's scarcity comes from each one being
a different object.

**And standing is no longer the generalists' board.** Once a citizen is sworn,
560 of their standing is a constant, so it reads as their own trade's level plus
a fixed number, a slower way of saying what the trade board says. It is kept
because the waystones and the hood are tuned against it, not because it ranks
anything the nine do not.

**The standings gain a `raised` board.** It is the only number in this world that
measures a thing a citizen did for somebody else, it is minted only by an
apprentice finishing (§5w), and every entry on it is backed by signatures anybody
may replay. No other world can offer that ranking.

### §5w: teaching, and a mark only finishing can mint

A citizen at `MASTERY` in the trade they swore to may **take an unsworn
citizen on**, and the swearing that follows may name them. The mark goes
into the record for ever.

It buys no rate, no level and no ceiling. The reward is entirely
reputational, and it is the one kind of reputation that cannot be
faked, because it is a signature in a replayable log rather than a
claim. Everywhere else "I trained under her" is something a person says;
here it is something anyone can check.

| input | what it does |
|---|---|
| `teach { to }` | a master takes a citizen on. Consent is a signed input of its own: a master cannot be volunteered. |
| `swear { calling, attester }` | the student may name a master whose apprenticeship is live and who is standing here. |
| `part { who }` | either party may end it. |

**The mark is minted by finishing, and only by finishing.** Taking
somebody on writes nothing but the tick it happened. A master cannot
collect lineages by taking on forty people and walking away: each one
holds a slot until they swear, and only the swearing writes `sworn_by`
and raises `raised`.

**The apprenticeship does not so much end as turn into the permanent
thing.** The swearing closes it in the same breath that mints the
lineage. Which is why the only clock this needs is for the student who
drifts off and never comes back: `APPRENTICE_LAPSE`, twelve hours of
intervals, after which the slot is free.

**A swearing ends every apprenticeship it was in**, whoever attested it
and whatever trade it was to. An apprentice is by definition unsworn, so
the moment they swear none of it can still be live. In particular a
citizen taken on by a forester may walk off and swear miner, unattested,
and that is entirely their right: an apprentice promised nothing. The
master consented to teach, not to be owed. It costs the student only the
mark they would have had.

Three rulings:

* **The same trade, not the same calling.** A master forester may raise
  a fletcher. The trade is what is taught; which calling within it they
  choose is theirs.
* **The lineage carries the calling, not only the person.** *Raised by
  Verity, forester.* It survives Verity changing name, and it says what
  was actually passed on.
* **Unattested swearing stays legal.** The first forester has nobody to
  attest them, and anyone playing at an empty hour would otherwise be
  stuck. The mark is the reward; its absence is not a wall.

**And the grades moved with it.** `apprentice` used to mean *below
fifty*, which is a number, and everybody was one by default: a word
that applies to everybody describes nobody.

| grade | what it means |
|---|---|
| newcomer | unsworn, unattached: what everyone starts as |
| apprentice | unsworn, but taken on, a state another citizen consented to |
| journeyman | sworn |
| master | at `MASTERY` in their trade, **and admitted** (§5x) |

`gradeOf(state, p)` is the engine's, and exported, so no window invents
the words.

### §5x, the ritual: you are not a master until you have made one

Reaching `MASTERY` makes a citizen **eligible**. What admits them is
having raised somebody to their own swearing: the old guild rule, where
a journeyman stayed a journeyman until the craft accepted a piece of
work laid before it. Here the piece of work is a person.

Why this and not a quest:

* **It is uniform.** Nine trades, no hand-authored tasks, nothing to
  keep in step with the tables. Five of the nine have no deep node and
  no dear recipe to build a quest around at all: measured, not assumed.
* **It cannot be ground.** It needs another citizen to reach fifty and
  swear, which is theirs to do and not yours.
* **It is done once, ever**, so there is no point automating it: writing
  a script for a thing you do once costs more than doing it. The defence
  is not that it cannot be automated; it is that automating it is
  pointless.
* **It makes the endgame social by construction.** A master of Interval
  is not a person with nine hundred hours. It is a line of people.

An alt can do it: two hours to fifty and a swearing before yourself,
and that is the correct price rather than a hole. It is also
**legible**: the lineage is signed and public, and a master whose only
apprentice appears nowhere else has told everybody what they did. This
world does not prevent that; it records it, which is the more useful of
the two.

**Nothing new is stored.** `raised` is already minted only by finishing,
so proof is derived: `isProven(p)` is `raised >= 1`. There is no field to
migrate and no citizen can be handed it.

### §5y: what the tail past a hundred is for

A citizen's own trade has no ceiling and `XP_TABLE` runs to 210, so
there is **no completion state**: you finish becoming who you are in
about a month, and then you compete for ever against everyone else who
chose the same trade. The standings already hold that.

The levels themselves did nothing but count. Measured from the gather
formula, **105 is a month past mastery, 110 is three, 120 is sixteen**,
so milestones live at 100 / 105 / 110 and nothing lives past 110 where
nobody would see it.

They must not multiply throughput: the same argument as §5k, and
stronger here, because past-mastery play is the most automated play
there is. So the tail buys **capacity for other people**: one apprentice
slot at each milestone. A very deep master is visibly a school.

Teaching itself stays at `MASTERY` rather than moving up. Gating it at
110 would starve the early world of teachers and the mechanic would
never be used. `teach` checks MASTERY *xp*, not the master *grade*, so
there is no deadlock: reach a hundred, take somebody on, raise them, and
the craft admits you.

### §5z, what a mastery is worth, in every trade

A mastery that pays in four trades and pays a word in five is not a
mastery. Mourning has no seam, prowess no recipe, and marksmanship,
sorcery and wayfaring produce no stack of things to double.

| trade | what a mastery pays |
|---|---|
| woodcraft, earthcraft, shorecraft, hearthcraft | two where others take one |
| marksmanship | an arrow that hits is an arrow you keep |
| sorcery | three stones press two sigils |
| mourning | an offering counts double |
| prowess | the gambit is ready a quarter sooner |
| wayfaring | a consignment is not spilled on death |

Every one passes the same test: **no multipliers on throughput, and
nothing that merely rewards uptime.** Where a trade has an output a
master gets two of it; where it does not, the boon is rhythm or
protection.

Three judgements worth recording, because each has an obvious wrong
answer:

* **Not two arrows, and not dual wielding.** Both are multipliers, and a
  multiplier in a fight is a balance problem before it is a reward: it
  changes what a master does to another citizen rather than what a
  master is worth. Arrow recovery is a *material* saving, the same shape
  as the double yield, and bounded: you can never end a fight with more
  than you began with.
* **Not "a master casts without spending the sigil."** Sorcery's
  experience comes FROM spending sigils, so a master who stopped
  spending would stop earning and be quietly frozen out of the tail that
  §5y just gave a purpose. Pressing two keeps the spending and the
  earning.
* **Wayfaring's is a protection, not a reward**, because its output is
  arriving rather than a stack. Death already costs the walk back; for a
  runner it also cost the load, which is the one trade where dying
  undoes hours of *somebody else's* goods.

All of them go through one `masterOf(p, skill)`, which asks all three
questions: sworn to that trade, at `MASTERY`, and admitted by §5x. **A
boon nobody was admitted for is a number rewarding itself.**

**And a calling does not multiply the gather rate.** It did briefly, on
the argument that thirty levels of mastery otherwise bought an eight per
cent rate while a better axe bought thirteen times that. Two things
killed it. Keepers buy nothing (§6l), so every price here is set by a
citizen selling to a citizen: more supply is undercut supply, the price
falls until the advantage is competed away, and all that is left is
cheaper logs. And a rate **scales automation**: a writ collects a
multiplier better than a person does, because it never stops. One lever,
not two, until a real market says otherwise.

**The words that were lost are parked, not discarded.** `forester`,
`firekeeper`, `fletcher`, `miner`, `fisher`, `cook`, `farmer`, `brewer`,
`berserker` and `warden` all named real work, and a derived calling
cannot tell them apart once one number covers both halves. They return
in §5k as things a citizen SWEARS. Until then each trade renders the
word for the whole of it, which is honest: nothing in the state
currently distinguishes a berserker from a warden.

`player.brewing` is not a skill and keeps its name: it is the batch in
the pot.

## 5l. Hearthcraft

Farming and brewing were a field and a pot, and a citizen who did both
was two trades wearing one apron. They are one skill: the grain ends up
at the hearth either way, and nothing about the world said those were
two crafts.

Every gate moves with the skill rather than being re-tuned: the
muck-heap still opens at twenty-five, the fuller sheaf at `FARM_MASTER`,
the deep broth at `DEEP_BROTH_BREW`. What changes is that they are now
reachable from either half of the trade: a brewer who has never sown
can pass the muck-heap gate, and a farmer who has never lit a pot can
make a deep broth. That is the merge doing what a merge does, and it is
stated here so it is not later mistaken for a bug.

`player.brewing` is NOT this skill. It is the batch in the pot: a
`{kind, readyAt}` on the citizen, unrelated to any level, and it keeps
its name.

The calling is `hearthkeeper` until callings are sworn (§5k), when
`farmer` and `brewer` return as declarations.

## 5j. Prowess, and the end of hitpoints

Attack, strength, defence and hitpoints were four numbers rising off
the same event. A landed blow paid the aim OR the arm, and paid the
flesh as well, so one blow taught twice; being hit paid the guard. They
are one skill, `prowess`, and a blow is paid once.

`style` no longer decides where experience goes. It decides how the
blow lands and nothing else. Choosing what to become is what a calling
is for, and a calling is a thing a citizen SWEARS, not a thing derived
from whichever of their numbers happens to be highest.

**Hitpoints is not a skill, and flesh is not an achievement.** It rose
off damage DEALT, which meant a citizen who had never been in danger
was harder to kill than one who had, purely for having swung more. The
frame is FLAT: sixty-four for everyone.

Survivability still scales, through the thing that should carry it.
§6ap put armour in the ROLL and not the damage, so a citizen in star
plate is missed almost always and a citizen in nothing is hit almost
always. That is the progression. A second, additive one stacked on top
of it was why a mastered fighter could stand in the open and read.

Sixty-four is chosen against the top of the bestiary rather than from
nothing: the dragon hits twenty-eight, so three landed blows fell an
unwounded citizen and two fell one carrying a full ten of wounds.
Enough margin to react, not enough to be careless. A wound is still
subtracted from the frame (§6c) and is still a second number, for the
same reason it always was: experience is a record of what has been
done and nothing may edit it backwards.

Until callings are sworn (§5k), every citizen carries the same flesh.

## 5i. Walking (a journey is one deed)

`walk {dx, dy, steps}` is valid iff `dx` and `dy` are each `-1`, `0` or
`1` and not both zero, `steps` is `1..512`, and the first step is one a
`move` would be allowed to make. It takes that first step immediately,
in the same phase a `move` takes its step, and sets
`player.action = {type, dx, dy, remaining}` when more steps are owed.

Every interval thereafter the world asks the SAME question again,
through the same rule a single `move` is judged by: the hedge, the
water and its fords and finished spans, this citizen's own right to
make this crossing, a living beast holding its tile, a toll gate and
whether it has been paid, and any other node, which are impassable.
A journey is not a right of way. The first refusal ends it where the
citizen stands and the action clears, exactly as a gather clears on a
seam run dry. Nothing is owed to a citizen who is no longer walking.

**A walk is not a path.** There is no search here, no heuristic and no
tie-breaking to agree on between implementations: a direction and a
count, one tile per interval. A journey with two turns is three deeds.
This is deliberate: pathfinding inside a deterministic state machine
must be byte-identical everywhere forever, and buys nothing this does
not.

**It makes nobody faster.** Everyone still walks one tile per interval.
What it changes is the price in DEEDS, not in time: crossing to
Thornbury cost two hundred and thirty-eight signed inputs and now costs
one. Travel is the commonest thing anybody does and it was the only
thing in this world still billed by the interval, while gathering,
swinging and raising a stall had all long since been actions that run
on by themselves. Against a cap that cannot be raised after a founding,
that single asymmetry was consuming an order of magnitude of the
world's possible population.

**The flight rule (§2b-i) is untouched.** A citizen has exactly one
action slot, so beginning a journey ends a fight for the same reason a
step does: there is nowhere for the swing to be kept. No separate
enforcement is needed and none is added.

All journeys advance in a single pass, before any blow of that interval
lands. Run inside the ordinary action loop a traveller sorted before an
attacker would move first and one sorted after would be struck first,
making §2b-i turn on identity; a separate pass gives every traveller
their step first, which is what the input phase already does for a
single `move`, and keeps the two verbs indistinguishable in effect.

A citizen held in place by the quick-dagger keeps their journey and
spends the interval standing:
being held in place is not the same as being turned back. The dead and
the stilled keep neither.

## 5d. Equipment

<!-- BEGIN GENERATED: equipment -->
The constitutional equipment slots are `weapon`, `head`, `body`, `offhand`, `legs`.
Every slot is present on every player at all times; an empty slot is
`null`, never absent. `slotOf()` is the single shared rule deciding where
an item belongs: an item worn in the wrong slot is as malformed as an
unknown one.

| Slot | Items |
|---|---|
| `weapon` | `barb`, `bare-blade`, `bone-spear`, `bone-staff`, `crossbow`, `dragonbow`, `fire-siphon`, `gold-bar`, `gold-chain`, `goo-staff`, `great-crossbow`, `great-hatchet`, `great-mell`, `great-pickaxe`, `great-sword`, `handgonne`, `heartwood-bow`, `heartwood-rod`, `heartwood-staff`, `hollow-bow`, `horn-bow`, `iron`, `iron-dagger`, `iron-hatchet`, `iron-javelin`, `iron-mell`, `iron-pickaxe`, `iron-spear`, `iron-sword`, `ironbark-rod`, `oak-rod`, `old-chain`, `quick-alloy`, `quick-dagger`, `quick-flail`, `quick-grit`, `quick-hatchet`, `quick-ingot`, `quick-javelin`, `quick-mell`, `quick-pickaxe`, `quick-spear`, `quick-sword`, `rod`, `shot`, `sigil-bow`, `spade`, `staff`, `steel`, `steel-dagger`, `steel-hatchet`, `steel-javelin`, `steel-mell`, `steel-pickaxe`, `steel-spear`, `steel-sword`, `torch`, `wand`, `wooden-bow` |
| `head` | `candle-crown`, `cinder-crown`, `gold-helm`, `great-helm`, `hare-mask`, `hart-mask`, `holly-crown`, `iron-helm`, `quick-helm`, `raven-mask`, `red-wool-cap`, `shell-helm`, `steel-helm`, `wolf-mask` |
| `body` | `gold-plate`, `great-plate`, `iron-plate`, `king-shroud`, `knitted-jumper`, `quick-plate`, `shell-plate`, `steel-plate`, `winter-cloak` |
| `offhand` | `horn`, `iron-shield`, `midwinter-lantern`, `quick-shield`, `singers-star`, `sleigh-bell`, `steel-shield`, `straw-goat` |
| `legs` | `felt-boots`, `gold-legs` |
<!-- END GENERATED: equipment -->

`equipment.weapon` holds at most one wielded item. Wielded gear is
destroyed on death along with the inventory (§6c): the sink spares
nothing. Tool bonuses apply only when the wielded tool matches the node
type; the sword bonus applies only in combat.

## 6f. Lighting a fire (the logs sink)

`light {slot}` is valid iff the slot holds `logs` and the player's own
tile carries no node. It resolves in the same tick on the beacon:
`T = 64 + 2*level(firemaking)`, capped at 240. On success the logs are
consumed, 40 firemaking XP is awarded, and a `fire` node appears on the
player's tile with `expiresAt = tick + 100`: light that cooks, made by
hand, gone in a minute. On failure the logs survive for another try.
On success the maker **steps aside** to the first free orthogonal tile
(west, east, south, north, in that order); only if all four are blocked
do they remain standing amid their own flames. Nobody builds a fire to
stand in it.

## 6g. The vault is a place

**A vault belongs to a counter, not to a citizen.** `player.vaults` is a map
from vault NODE ID to that counter's shelf. Ore banked at Cragfoot is at
Cragfoot. Logs banked in the Folds are in the Folds. There is no counter
anywhere on this island from which a citizen can reach the whole of what
they own.

It was one map readable at every vault in the world, and §11e called that
what it was: *already a teleport for goods, and that is the generosity this
world chose.* That generosity is the single rule that made hauling an errand
nobody needed and the `runner` a calling with nothing to run. A world cannot
have both a geography and a vault that ignores it.

**Keyed by node id**, because a vault must be the same vault tomorrow and node
ids are pure functions of the seed (§9b). Coordinates would move if a town
were redrawn; a name would collide across countries.

**Thirty-two vaults to a citizen**, which is what a citizen accumulates by
TRAVELLING, and §5's argument bites on it: state that grows with participation
eventually stops the world. There is no bound on KINDS beyond the item table
itself: a vault holding every item in the world is ninety-one keys, so the
five hundred and twelve this once carried could never fire, and a bound that
cannot fire reads as protection while being furniture.

**And eight thousand of any one kind, which is what a shelf holds** (§6al).
This is the half of the rule that makes goods CIRCULATE rather than merely sit
somewhere specific. Four hundred quick-stone is a quick-plate (§5t), so a full
counter is twenty plates: enough to bank a long campaign in the Wilds, not
enough to mine for a year into one counter and never move. A career miner at
Cragfoot fills it and then has three choices: haul it, sell it at a stall, or
walk it somewhere else, and all three are the economy.

It is not a patience tax (§8). A cap cleared by making more trips would be
exactly that, and a script does not mind trips. This one is not cleared by
trips. It is cleared by the goods LEAVING.

**A deposit takes as much as fits** and the remainder stays in the pack, because
withdrawal already takes the least of what was asked, what is banked and what
will fit, and one question should not be answered two ways.

**The depth cap is a rule about depositing, not about the state.** A crossing
sums the shelves of a world that no longer exists and may seat more than a
deposit could add; destroying that excess would contradict a crossing carrying
a citizen whole. An over-full vault is lawful, refuses further deposits of that
kind, and drains back under the cap by being used.

**An emptied vault is deleted.** A citizen who cleared a counter does not carry
a permanent record of having stood at it.

**A crossing carries goods, not geography.** The ids of a world that no longer
exists name nothing, so a founding record's `vaults` is FLAT: the shelves summed
into one map, and the whole of it is seated at the counter nearest where the
citizen wakes. Founding data does not expire with the world that held it; the
building it sat in does.

## 6m-vii. Food is a rate

**A food is a TOTAL and a RATE.** `healOf` is what it is worth, unchanged;
`FEED_RATE` is how fast it arrives. `eat` records a debt in hitpoints and pays
it down at the rate, so a cooked deep fish is ten at three an interval and a
mug of ale is four at one. Nothing is restored in the interval it is swallowed.

| rate | what | why |
|---|---|---|
| 3 | the deep catch | deep water is the master's water (§6ad); the fish out of it is the fastest mending in the world |
| 2 | the cooked | hot food off a fire, prepared for the fight it is for |
| 1 | the preserved and the brewed | salted fish, smoked eel, ale, broth: what a citizen carries because it stacks or keeps, sustaining the whole while |

**A debt, not a window**, because a rate that does not divide its total evenly
would lose or invent a hitpoint at the last interval. Cooked eel is seven at
two: two, two, two, one, done.

Eating restored the whole of it at once, so a fight was a contest in clicking
fish: damage landed and was undone at the same speed and the winner was
whoever brought the larger pack. §6m-ii already noticed the shape of this and
answered it with a rhythm: *the only thing stopping food from out-healing
damage*, which is a rate limit bolted onto a burst. The burst was the part
that was wrong.

**Nothing is rebalanced by this.** The rhythm already bounded how often a
citizen could eat, so the sustained healing was always `healOf` over the
rhythm. A window of the same length leaves that number exactly where it was.
The PEAK falls from six in one interval to one, and that is the whole change.

**More wins, and debts do not add.** Eating again takes the LARGER remaining
debt, or twelve slots of fish would be a burst again with extra steps. The rate
travels with whichever won: a rate without its food is nobody's food.

**Healing that would overflow the frame is still spent.** A citizen who eats at
full health has eaten; the alternative is a food that hangs unspent for ever
and mends at the exact moment of the next blow.

**A withering does not eat the food** (§7ck). The door is shut to this as it was
to the burst, and the debt is not spent while it is shut: the mending resumes
when it opens.

**The withered door is shut to this too** (§7ck). A rate that ignored it would
be the same healing arriving through another door.

What this leaves standing is the shape of a fight. Damage accumulates,
disengaging is the counter rather than swallowing, `anchor` has a job, and the
well (§6dd) is the only burst in the world, which is a PLACE, with a cooldown
on the well and not the citizen, so drinking first to leave it dry behind you
stays the move it was.

## 6m-viii. The larder is a table

**What a citizen may eat is a TABLE, not a chain of comparisons.** `HEALS`
names every food in the world and what it restores; `healOf` reads it. The
numbers are unchanged and nothing is rebalanced: this is about what the table
can be ASKED.

A chain of `item === 'cooked-fish' ? ... : item === 'ale' ? ...` answers one
question perfectly -- what does this heal -- and cannot answer the question a
window actually has, which is *which things in this pack are food*. So both
windows carried a guess, and both guessed the same three: the cooked fish, the
ale and the broth. A citizen holding bread, a salted fish, a salted deep fish,
a smoked eel, a cooked eel, a cooked deep fish or a deep broth had seven foods
they could not eat, and the capstone of shorecraft was among them.

**The same applies to raw food.** `isRawFood` names the three a fire turns
into a meal, and a window that looks only for `raw-fish` leaves a fisher
standing at a fire with a pack of eels being told they have cooked everything
they had.

**A window may not keep its own larder.** It may copy this one, and
`test/tables.test.mjs` holds the copy to it on every run.

## 6g-i. The vault

`player.vaults` is a map of counter → item → quantity: goods vaulted outside
the world's dangers, at the counter they were put into and no other. `deposit {slot}` and `withdraw {item}` are valid only
orthogonally adjacent to a `vault` node (withdraw also needs a free
inventory slot). A deposit moves a whole slot in an interval.
**The vault survives death** (§6c): what you carry can burn; what you
vault endures. This is the world's memory, and the foundation of wealth.

**A full pack never destroys what a citizen has made or caught.** Where a deed
turns one thing into another that needs its own slot, the deed is refused while
there is no slot: `grind` and `cook` for flour with more than one measure in the
stack, `harvest` with no room for grain, `lift` unless the whole catch fits.
Where the world hands something back (a pot or a stall taken down, the log of a
lifted buck, a stone fallen from the sky), what does not fit lies at the
citizen's feet as an ordinary dropped thing. The seed a harvest returns is the
one exception, and is lost.

## 6k. Sorcery (the dark half of the interval)

Mining a `quick-rock` yields a `quick-stone` (30 mining xp; the rock
rests long after). **The night gate is repealed (v0.40).** Invoking a
sigil requires three quick-stones and nothing else: any tick, any sky.
The old rule (`invoke` valid only while the shared day-cycle read
night) was deterministic arithmetic, not wall-clock authority: but its
only effect was mandatory waiting, and waiting is the one cost this
constitution rejects. The stones price the sigil. **Sigils stack**, and a
spell takes its own cost from the heap and leaves the rest. The day cycle
remains in the spec as shared cosmology for the windows to paint:
it decides nothing.

`cast {spell}` spends sigils.

**`anchor` IS REPEALED.** ~~The first spell is `anchor` (1 sigil, 30 xp): the
caster is returned instantly to the plaza beside the well of Anchor, the fixed
point every genesis carries.~~ It went for the same reason the waystones did
(§2k): a world built on the length of the road cannot also hand out a way of
not walking it, and the anchor was the last one left. `cast` takes `mend` and
nothing else; the engine's validator refuses any other word.

Death does not return a citizen to Anchor either. There is no fixed point a
citizen is carried to, by a spell or by dying.

What a caster does is written at §6k onward and in the two books: this section
is the first statement of `cast` and not the whole of sorcery, which is one of
the nine trades and not a twelfth skill.

## 6i. Armour (the deeper ore sink)

Equipment gains `head` and `body` beside `weapon`; `wield` routes each
item to its slot by the shared `slotOf()` rule. Death destroys all of
it. The sink spares nothing, and now it eats plate.

**Soak is repealed (v0.87).** Armour once took a flat amount off every
blow, against a maximum hit that never passes about fourteen, which
halved damage at ninety-nine, approached immunity below it, and made a
quick-clad duel a minute of uninterrupted single-digit swinging. A miss
is dramatic; a two is not. Armour now makes a citizen **harder to hit
rather than harder to hurt**: the same duel runs about as long and
reads as "miss, miss, THIRTEEN", which is a fight. It also repaired the
mell without touching the mell, whose whole problem was being punished
twice: once in the roll, again by a soak its slow cadence could not
out-pace.

The values and the roll are GENERATED from the engine's `ARMOUR` table
and `hitChance256()` (§2n). Do not edit by hand: run
`node spec-tables.mjs --write`.

<!-- BEGIN GENERATED: armour -->
`armourOf()` sums **head and body only**. A shield, legs, a mask or a
hood is not in this table, so it reads as zero armour however it is worn.

| Item | Slot | Armour |
|---|---|---|
| `gold-helm` | head | 16 |
| `gold-plate` | body | 24 |
| `great-helm` | head | 12 |
| `great-plate` | body | 18 |
| `iron-helm` | head | 8 |
| `iron-plate` | body | 12 |
| `king-shroud` | body | 22 |
| `quick-helm` | head | 16 |
| `quick-plate` | body | 24 |
| `shell-helm` | head | 10 |
| `shell-plate` | body | 15 |
| `steel-helm` | head | 12 |
| `steel-plate` | body | 18 |

Armour does not reduce damage. It reduces the chance of being hit:

    A = (attack + 8) × (weaponAcc + 64)
    D = (defence + 8) × (armour + 64)
    hit256 = A > D ? 256 − floor(128(D+2) / (A+1))
                   : floor(128A / (D+1))
    clamped to [8, 250] out of 256

Two-handed weapons occupy the off hand: `bone-spear`, `bone-staff`, `crossbow`, `dragonbow`, `gold-chain`, `goo-staff`, `great-crossbow`, `great-mell`, `great-sword`, `handgonne`, `heartwood-bow`, `heartwood-staff`, `hollow-bow`, `horn-bow`, `iron-mell`, `iron-spear`, `old-chain`, `quick-flail`, `quick-mell`, `quick-spear`, `sigil-bow`, `staff`, `steel-mell`, `steel-spear`, `wooden-bow`.
A hand may not hold a shield while both are on the haft.
<!-- END GENERATED: armour -->

## 6v. The quick-dagger and the root

A fourth star recipe: `quick-dagger` (2 quick-stone, 1 ore; smithing 20,
magic 15; wield attack 20). It strikes for less than the quick-sword (a
+2 hit, not +4): its worth is not the edge but the **root**.

When a successful quick-dagger blow lands on a living target: mob or
citizen: and the wielder's root is ready and the target is neither
already rooted nor within its post-root immunity, three things happen
together: the target is **rooted** for `ROOT_TICKS` (3) ticks and cannot
move for their duration; the target gains **immunity** for a further
`ROOT_IMMUNE` (10) ticks, during which no dagger may root it again; and
the wielder's dagger goes on **cooldown** for `ROOT_CD` (120) ticks. A
rooted entity's move inputs resolve to no motion; a rooted mob does not
wander or pursue. Damage is unaffected by any of this: only the root
is gated. Roots never stack and never chain: at most one target is held
by one dagger at a time, and the immunity window forbids a second
dagger from seizing a body the instant the first releases it. The long
cooldown makes landing a root a decision, not a rhythm: a rare, earned,
expensive thing, as a frontier weapon forged from compressed night
should be.

## 59. Exploration: the world as profession

The fifteenth skill. Its verb is `survey`; its XP is paid in distance;
its goods are **charts**. Every value below is deterministic: markers,
rewards, and charts are pure functions of the beacon and the state, so
every node agrees without a word passing between them.

### 59a. Survey markers

`state.markers` holds `genesis.survey.k` points of interest, each a
`{ x, y, kind, bornAt }` (and a `ws` id when it is a rumor). Whenever
the world holds fewer than `k`, the top-up mints replacements. Marker
position and kind are drawn from `H(beacon || tick || index || salt)`,
rejected until the tile is in-bounds, outside every city, off every
node, and (v0.79) **off any ground the world's terrain bars** (the
sea, the ridge, the river away from its fords): a marker is a place a
citizen can stand, because `survey` is standing there. A world whose
generator registers no terrain replays bit-identically under this rule,
since nothing is barred. Placement is also **distance-weighted**, so
most markers land in the near and middle country and the deep-Wilds
ones are genuinely rare. A marker unclaimed after `MARKER_LIFE` (3000)
ticks relocates: the frontier never goes stale.

*Why v0.79 exists:* the rejection list above predates terrain-bearing
generators (v0.50 shipped when nothing but nodes barred the way). On
the third expanse's geometry, roughly half of all candidate tiles are
sea or stone; without this rule half the frontier minted unclaimable
and sat dead until staleness relocated it, silently halving the
effective `k`. The survey-simulation that founds a world's constants
(7c) must be run against this rule, not the old one.

Most markers are `ord` (ordinary). A minority are `ws` **rumors**,
minted beside a waystone; surveying one yields that waystone's chart.
And a minority are **findings** (7f): the traces of those who came
before, classed at birth and never after.

### 59b. `survey`

`survey` is valid when a living citizen stands on a marker's tile. It is
**instant**: the cost was the walk, not a channel. On resolution it
pays Exploration XP by distance (7c), yields a chart if the marker was a
rumor and the pack has room, records the first-ever surveyor in the
honors roll, and **relocates the marker**. First-come and single-claim:
reaching the deep one first is the race.

### 59c. XP paid in distance

```
xp = min( survey.max, survey.base + survey.perTile * chebyshev(marker, anchor) )
```

**These constants live in the genesis, not the protocol.** The classic
world founds itself with `{ k: 8, base: 40, perTile: 10, max: 1800 }`  
values *derived from a survey-simulation of its own geometry*. They
are not a universal curve. A larger world is free: indeed expected: to
found itself with a different `k`, `base`, `perTile`, and `max`, derived
from *its* geometry by *its* own simulation. One numerical curve does
not fit every world scale, and the constitution does not pretend it
does. What is constitutional is the *form* of the reward; the *numbers*
are a property of the founded world.

Why this reaches mastery on a finite map: it is not coverage that is the
grind but *journeys*. Markers relocate forever, so the XP is bounded
only by traversal time: exactly as a finite set of respawning rocks
supports mining to 99. A bot cartographer pays for it in the same walked
ticks a human does.


### 59d. Survey findings: the traces of those who came before

The world does not need an excavation profession; it needs a past. So a
minority of survey markers are classed as what earlier hands left
behind, a **burial**, an **old working**, a cold **camp**, a forgotten
**cache**, and surveying one yields the single item its class names:
bones, ore, logs, or seeds. One item, always one, and never
quick-stone: the one scarcity that is constitutional stays
constitutional.

The class is drawn at the marker's birth, from the same digest that
placed it, and never changes; no randomness survives to the claim. The
weighting is the country's: the generator that registered its terrain
(§2l) also names its countries, and the classer listens, the dead
outnumber the living out west in the Wilds, the Crags keep old
workings, the Greenwood cold camps, the fens keep what they take, and
the settled Heartlands are mostly just ground. A world whose generator
registered no countries keeps flat, modest odds; cities mint no
findings because cities mint no markers.

A full pack forfeits the finding and the claim stands, exactly as
charts have always behaved. Exploration XP is unchanged. Mining's
primacy over ore is protected structurally, not by tuning: `k` markers,
their lifetimes, relocation on claim, and the walk itself are the rate
limit, and Prayer gains what it always lacked, a peaceful source of
bones: the mourner need not first be a killer.
### 59e. Charts: knowledge as a portable capability

*(Recall is gone, and with it what `read_chart` granted: the verb is still in
the vocabulary and is never accepted. A chart is a good to be sold.)*

A chart is `chart:<waystoneId>`: an ordinary, stackable, **tradeable**
inventory item. Because canonical state is public, a chart is not secret
information: the waystone's location was always derivable. A chart is a
transferable **capability**: `read_chart` spent it to add that waystone
to the bearer's `attuned` set, granting recall access *without ever
walking there*. The explorer converts distance walked into charts and
sells recall access to citizens who would rather pay than walk. The
waystone set is fixed at founding, so charts are a small set of fixed
variants: no per-item payload, no change to the slot schema.

### 59f. Constitutional consequences

`SKILLS` gains `exploration`; **Master of Interval is now mastery in all
fifteen**, and the honors roll gains `master:exploration` and a first
`surveyor`. `genesis.survey` joins the founding record (and the worldId
it hashes to). `state.markers` is bounded to `k`. Two items
(`chart:*`) and two actions (`survey`, `read_chart`) join the
vocabulary. Bot indifference holds: a bot that walks the frontier and
sells charts is a load-bearing citizen, not an exploit.

## 60. Brewing: the profession the world waits for

The sixteenth skill, and the first whose passive part is genuine: the
*world* does the waiting. A brewer starts a batch, lives the rest of
their day, and returns to a finished, tradeable draught. It stays honest
the way every passive thing must: **the gain consumes a good that took
active effort to make** (grain, fish, and the logs and ore of the pot
itself), so a bot earns nothing it did not first gather.

### 60a. Brewpots

A brewpot is an owned, placed node (`type: 'brewpot'`, fields `by`, and
while fermenting `readyAt` + `brewKind`). `build_brewpot` raises one on a
free tile beside the founder, consuming `brew.buildPlanks` planks and
`brew.buildOre` iron ore: **but only adjacent to a `hearth`.** The protocol
knows nothing of taverns; it knows only "a brewpot must stand by a
roof." A brewhouse: a hearth ringed with brewpots and the people who
gather there: is a meaning *players* assign, the way they made trade
routes of waystones. A citizen may own at most `brew.potCap` brewpots.
The cap is flat: capacity is bought, not leveled: running four pots is
an act of supply and organization, not a reward the protocol hands out
for grinding.

A brewpot is **walkable**: a citizen may stand on or step through its
tile: so no arrangement of pots can ever wall a doorway or fence a
citizen in or out; the commons stays passable. A pot **abandoned** (not
built, brewed, or collected at) for longer than `brew.decayTicks`
crumbles and returns its tile to the world, so brewpots can never
permanently enclose the buildable space against newcomers: active pots
reset the clock, only neglect reclaims. And a founder may `dismantle`
their own pot, recovering half its makings and freeing the ground, so a
brewhouse can be moved rather than merely abandoned. Owned, yes: but
never a permanent private claim on the common ground.

### 60b. Brew, wait, collect

At an idle brewpot they own, a founder `brew`s, consuming one input  
`grain → ale`, `raw-fish → broth`: and setting `readyAt = tick +
brew.ferment`. Nothing more happens until the world reaches that tick;
fermentation is **deterministic**, so a brewer knows exactly when a
batch lands (Interval treats time constitutionally; a brewer should not
be made to guess). Pots ferment on world-ticks whether their founder is
present or not. When `tick >= readyAt`, the founder `collect`s: the
draught enters the pack, Brewing XP is paid **on the completed batch**,
and the pot returns to idle. Active at both ends, patient in the middle.

### 60c. The goods

`ale` and `broth` are ordinary, stackable, tradeable items that
**restore** on `eat` (broth a little more than a cooked fish, ale a
little less): restoration, not buffs, so Brewing stays inside the food
system without a layer of buff-management. Their point is the market:
farmer → grain → brewer → ale → everyone; fisher → fish → brewer →
broth. Brewing couples the professions that already exist.

### 60d. The constants are the world's

`brew: { ferment, potCap, buildPlanks, buildOre, xpPerBatch, decayTicks }` lives in the
**genesis**, part of the founding record. The classic world founds
itself with values derived from a brew-simulation of a brewer tending a
rotation of pots: sized so mastery is a matter of *regular brewing over
time*, not a number of hours anyone announces. A larger or busier world
tunes its own. What is constitutional is the *shape*: start, wait,
collect, at a flat-capped rotation: not the numbers.

### 60e. Watchfires: a great fire as public infrastructure

The public-light idea that first wore the name "Beaconry" belongs in
**Firemaking**, not in a skill of its own. A citizen is not "a
beacon-keeper"; they are an experienced firemaker tending a great fire.
Folded in, it enriches an existing profession and leaves the skill list,
and Master of Interval, honest.

A **watchfire** is an owned, placed node (`type: 'watchfire'`, fields
`by` and `fuelUntil`). At Firemaking `watch.level` a citizen may
`kindle` one on free ground, spending `watch.kindleLogs` logs at once. It
**burns** while `tick < fuelUntil`, and while it burns it lights the
country around it for every citizen who passes, not only its keeper. No
one owns the light.

**Fuel is the whole economy of it.** `stoke` feeds one log to any
watchfire and extends its burn by `watch.perLog` ticks, banking forward
from whichever is later, the present tick or the fire's remaining burn,
and never past `watch.cap` ticks ahead. A fire cannot be loaded with a
year of wood and abandoned; it must be *returned to*. Every log
delivered pays `watch.xpPerLog` Firemaking experience to **whoever
delivered it**, so feeding a neighbour's fire is not charity. While a
fire burns, its keeper earns a further `watch.burnXp` per tick: the light
is public, the vigil is theirs. Because burn time is bought only with
logs, that trickle is fuel-proportional, and no citizen earns anything a
forester did not first cut. A citizen keeps at most `watch.maxOwned`
watchfires, so the map cannot be carpeted for a passive wage.

Watchfires are **walkable**, as brewpots are: nothing a citizen builds
may wall a door or fence a neighbour in. A fire left cold for longer
than `watch.decayTicks` crumbles to ash and returns its ground to the
commons.

As with survey and brewing, `genesis.watch` lives in the founding
record, not the protocol: a larger, darker world may want longer burns,
cheaper fuel, or more fires to a keeper, and is free to found itself
that way. What is constitutional is the shape, logs in, light out,
never a wage without wood.

## 10. Standing and calling: who a citizen is

For a while every window invented its own idea of a citizen's "level" and
they disagreed about the same public state: one averaged three combat
skills, another averaged five and subtracted two, and computed the skill
levels themselves from a curve that was not the constitutional one. A
number shown beside a citizen's name was therefore a property of the
software someone happened to open, rather than of the person. In a world
whose windows are meant to be views of one truth, that is a category
error. Both are derived here instead.

**Standing** is the sum of a citizen's true level in all sixteen skills:

```
standing = sum over SKILLS of levelForXp(xp)
```

It is `levelForXp`, the continuing level of §4b, and deliberately not
`effLevel`: mastery at 100 is a milestone, not a ceiling, and a citizen
who keeps going past it keeps rising. The only limit on standing is the
representational one of §4b, which puts it near 3,392 and which nobody
will approach. It privileges no profession: an explorer who never draws
a sword and a knight who never brews are measured by the same rule,
which is the only honest measure in a world of sixteen trades.

There is deliberately **no combat level.** Combat is three skills of
sixteen. A world whose countries are wood, stone, water, danger, and
home does not rank its people by their capacity for violence.

**Calling** is what a citizen has SWORN, and nothing else. It is not
inferred from their numbers. A citizen who has sworn nothing is a
**newcomer**, however much experience they hold, and a citizen who has
sworn is called that word for life.

**The derived calling was repealed by §5k.** Until then a calling was
read off the numbers: the trade with the most experience, rendered as a
word, with ties falling to the constitutional skill order. Nine generic
words existed for it and are listed in §5k-iii. The rule was repealed
the reason §5k gives: being unsworn is a choice rather than a waiting
room, so inferring somebody's calling from their experience hands them a
title they never took. The finer words were not lost; §5k brought them
back as the seventeen things a citizen may swear, and the generic ones
went with the rule.

A citizen who has mastered all sixteen has a calling of their own:
**Master of Interval**, the same condition the world announces. It is
written now, while nobody is close to it, for a constitutional reason
rather than an aesthetic one: every rule change is a fork, and the day
someone approaches total mastery is the worst possible day to need one.

A calling at mastery reads as one: **master brewer**, **master smith**.
Mastery is the single milestone this world already stops to announce, so
the word a citizen is known by says it. This needs no second rule, and
covers no second case: because the calling is the *most-experienced*
trade, a citizen who has mastered anything at all necessarily has at
least that much experience in their calling, so the word turns to master
exactly when they have mastered something. Past mastery it does not
change again; standing carries the rest. Hitpoints being
excluded, no amount of surviving makes anyone a master of anything.

Together they read as an introduction rather than a score:

```
Erik · brewer (412)
```

The number says how much of the world someone has touched; the word says
who they are. A single scalar would flatten sixteen professions into one
hierarchy, which this world refuses everywhere else. The calling restores
what the scalar throws away, and it is the more useful half socially:
it tells you who to ask for a smithing job, who sells charts, and whose
tavern you are standing in.

Both are pure functions of public state. Neither is stored, so neither
can drift from the skills it describes.

### 60f. The curve is computed exactly

The ninety-eight thresholds of §4b are constants, written out, not
recomputed. Past mastery the curve continues by the same recurrence, and
that continuation is evaluated in exact integer arithmetic rather than
with `Math.pow`, which ECMA-262 leaves implementation-defined. The same
rule governs terrain (§9b) and for the same reason: anything two
implementations could round differently is a place where one world can
quietly become two. A window that recomputes the thresholds instead of
copying them is making the same mistake more cheaply, and is equally
forbidden.

### 60g. The Reading Rule reaches loot

The rule of §7 is that chance may only judge deeds whose lots are not yet
drawn, because the beacon for a tick is public during that tick. It was
first applied to instant deeds: cooking and firemaking are counted, not
rolled, so no one can wait for a kind tick to light a fire.

Loot was not, and it should have been. A drop judged by the beacon can be
**timed**: fight the beast to its last point of life, read the beacon,
and withhold the killing blow until a favourable tick comes round. The
wait for a one-in-thirty-two drop is about twenty seconds, which makes it
not a rare drop but a slow certainty, and it rewards the patience to
exploit rather than the work.

Loot is therefore counted, on the same accumulator: the tally is per
citizen and per drop, so the thousandth troll yields what a troll owes,
in an order that no timing can bend.

Something real is lost here and it is worth naming: the lottery. A very
rare drop on the tenth kill is a story, and counting cannot tell it. But in a
world whose beacon is public, dice do not give that story to everyone
equally. A patient program reads the lots and lands its killing blows on
kind ticks; a person swinging in real time cannot. Dice here are not a
lottery, they are a tax on whoever is not automating, and this world's
first promise is that the ledger does not care which of the two you are.
Counting is what makes the rare thing cost the same for a bot and for a
citizen. Most citizens will not keep the tally anyway, so the moment
still arrives unannounced for the person actually playing; the program
knows exactly when it is coming, and feels nothing when it does.

Rates are given out of 65536. The old eight-bit denominator could not
express anything rarer than one in 256, which is not rare enough for a
thing that ends a search. Over any long span the count is the promised
rate, and no drop strays from its even place by more than half of the
average wait.

### 60g-ii. The count is uneven

Counting alone put a drop on exactly every Nth kill, the same N for every
citizen. Anybody could tell anybody else which kill it would be, and there was
no surprise left in it. So where in the count each drop falls is now the
citizen's own.

```
shift(k) = (first two bytes of SHA-256(genesisSeed | "drop" | playerId | drop | k)
            mod 32768) - 16384
due(k)   = k * 65536 + shift(0) + shift(k)          k = 1, 2, 3 ...
kill n gives the drop  iff  (n - 1) * rate < due(k) <= n * rate  for some k
```

The fields are joined by `|`, the bytes are read high byte first, and `drop` is
the tally's own name: the beast, a colon, and the place of the drop in its list.
A rate in this rule is never above 32768 of 65536.

- **The rate is the same.** A drop that comes on average every hundredth kill
  still does. Any one wait, the first included, is between half and one and a
  half times the average.
- **Nobody is unlucky for life.** The shifts do not add up over many drops.
- **There is no moment to wait for.** Nothing is read from the beacon. The kill
  that gives the drop was settled before the fight began, and no order sent or
  held back moves it.
- **It can be worked out.** The seed and the key are public, so a program can
  find its own next drop, as it could when every drop was even. Knowing does not
  bring it nearer.
- **A key can be picked for it.** Somebody can make keys until one has an early
  first drop of the thing they want. That is why the range is narrow: the most
  it can ever save is half of the kills for that one drop, and it saves nothing
  over a long life.

### 6s. Weapons: the metal is the tier, the shape is the choice

The table below is GENERATED from the engine. Do not edit by hand: run
`node spec-tables.mjs --write`.

<!-- BEGIN GENERATED: weapons -->
37 weapons. `acc` and `hit` enter the roll and the
blow as described in §5r; `pierces` means the guard is ignored in the ROLL,
since soak is zero everywhere (§6ap).

| Weapon | Stats | Wield requires |
|---|---|---|
| `barb` | hit 4 · every 2 · reach 1 · acc 8 | prowess 45 |
| `bare-blade` | hit 0 · every 2 · reach 1 · acc 0 · bare | prowess 30 |
| `bone-spear` | hit 0 · every 2 · reach 2 · acc 0 · desperate | prowess 50 |
| `bone-staff` | hit 0 · every 3 · reach 1 · acc -26 | sorcery 40 |
| `crossbow` | hit 11 · every 3 · reach 4 · acc 21 | marksmanship 25 |
| `dragonbow` | hit 12 · every 2 · reach 9 · acc 6 | marksmanship 40 |
| `fire-siphon` | hit 6 · every 2 · reach 2 · acc 0 · pierces · burns | prowess 60 |
| `gold-chain` | hit 1 · every 1 · reach 1 · acc 0 | prowess 90 |
| `great-crossbow` | hit 12 · every 3 · reach 6 · acc 23 · breaks · burns | marksmanship 70 |
| `great-mell` | hit 16 · every 2 · reach 1 · acc -10 · breaks · burns | prowess 70 |
| `great-sword` | hit 5 · every 2 · reach 1 · acc 4 · breaks · burns | prowess 70 |
| `handgonne` | hit 36 · every 4 · reach 4 · acc -20 | marksmanship 90 |
| `heartwood-bow` | hit 10 · every 2 · reach 3 · acc 3 | marksmanship 40 |
| `hollow-bow` | hit 2 · every 2 · reach 3 · acc -10 | marksmanship 1 |
| `horn-bow` | hit 8 · every 2 · reach 5 · acc 0 | marksmanship 20 |
| `iron-dagger` | hit 0 · every 2 · reach 1 · acc 14 | , |
| `iron-javelin` | hit 2 · every 2 · reach 3 · acc 0 | marksmanship 1 |
| `iron-mell` | hit 10 · every 2 · reach 1 · acc -12 | , |
| `iron-spear` | hit 7 · every 2 · reach 2 · acc 0 | , |
| `iron-sword` | hit 2 · every 2 · reach 1 · acc 0 | , |
| `old-chain` | hit 1 · every 1 · reach 1 · acc 0 | prowess 90 |
| `quick-dagger` | hit 2 · every 2 · reach 1 · acc 14 | prowess 50 |
| `quick-flail` | hit 9 · every 2 · reach 1 · acc -6 · pierces | prowess 55 |
| `quick-javelin` | hit 4 · every 2 · reach 3 · acc 0 | marksmanship 50 |
| `quick-mell` | hit 13 · every 2 · reach 1 · acc -12 | prowess 55 |
| `quick-spear` | hit 9 · every 2 · reach 2 · acc 0 | prowess 50 |
| `quick-sword` | hit 4 · every 2 · reach 1 · acc 0 | prowess 50 |
| `sigil-bow` | hit 5 · every 2 · reach 5 · acc 0 · pierces | marksmanship 30, sorcery 20 |
| `spade` | hit 0 · every 3 · reach 1 · acc -8 | , |
| `steel-dagger` | hit 1 · every 2 · reach 1 · acc 14 | prowess 35 |
| `steel-javelin` | hit 3 · every 2 · reach 3 · acc 0 | marksmanship 15 |
| `steel-mell` | hit 11 · every 2 · reach 1 · acc -12 | prowess 38 |
| `steel-spear` | hit 8 · every 2 · reach 2 · acc 0 | prowess 35 |
| `steel-sword` | hit 3 · every 2 · reach 1 · acc 0 | prowess 35 |
| `torch` | hit 1 · every 3 · reach 1 · acc -6 · burns | , |
| `wand` | hit 0 · every 3 · reach 1 · acc -20 | , |
| `wooden-bow` | hit 6 · every 2 · reach 4 · acc 0 | , |
<!-- END GENERATED: weapons -->

There were two weapons worth carrying and everyone carried the same one.
A world where the only question is *how much ore have you got* answers
nothing about the person holding the sword.

So the shapes were separated from the tiers. No new material was added,
and none will be: the same ore and the same quick-stone, worked into
different answers to the same question. A weapon differs along four axes
and each is a real trade, not a bigger number:

| | max blow | swings every | reach | odds |
|---|---|---|---|---|
| dagger | lowest | 2 ticks | 1 | **best** |
| sword | middling | 2 ticks | 1 | even |
| spear | modest | 2 ticks | **2** | even |
| mell | **highest** | 3 ticks | 1 | worst |

A dagger lands often for little, which is what you want against a
skeleton-knight's guard. A mell lands seldom for a great deal, and misses
in a way you feel. A spear keeps a tile between you and the troll. A
sword asks no questions. Bronze asks nothing of the arm; quickmetal does.

The **old-chain** remains what it is and stands outside this: it swings
every tick, and nothing else ever will. The **horn-bow** is the archer's
equivalent, drawn from a bear about once in a thousand, and it is the
only reason to hunt one. Neither can be forged, and that is the point:
almost everything in this world is reachable through a skill, and those
two are reachable only through patience.

## 2p. A world's geography is its own

Anchor's walls, Norwick's bounds, and the marches of the Wilds were
written as constants when there was only one world. The Wilds in
particular are **law**, not scenery: recall is refused from inside them
and the Brand is earned inside them, so where they lie is a
constitutional question. A constant cannot answer it for a world of a
different size: on a map four times the classic one, a fixed 34-by-22
rectangle is a rounding error in a corner.

So the three rectangles join the founding record as `genesis.geo`:

```
geo: { city: {x0,x1,y0,y1}, wilds: {...}, norwick: {...} }
```

Each region is optional, and **a genesis that names none of them gets
exactly the classic numbers**, so the classic world is unchanged to the
byte: same nodes, same mobs, same hashes. A world that names its own
regions is telling every node where its law runs, in the same record
that fixes its size, its seed, and its rules. `inWilds` now asks the
world it is standing in rather than a constant.

This is the same principle already governing `survey`, `brew`, and
`watch`: the *shape* of a rule is constitutional, its *numbers* belong
to the world that was founded with them.

### 2q. Geography is law

A generator does not merely place nodes: it publishes **named regions**,
and the boundary between them is a pure function of the founding record
like everything else. `biomeAt(genesis, x, y)` is as constitutional as
the terrain it partitions, and windows read it rather than inventing
their own idea of where the Fens begin.

This is not decoration. A world whose citizens cannot say *where* they
are cannot coordinate. "Meet me at the fens edge" is only useful if it
denotes one place to everyone who hears it, and a boundary each client
guessed at separately would denote as many places as there are clients.
So the countries are named in the constitution and drawn from the same
arithmetic everywhere: the Greenwood, the Crags, the Fens, the Wilds,
the Heartlands, and the seven settlements.

The boundary is a line, not a gradient, and it is crossed before the
country's heart is reached, exactly as a city limit is. A citizen walking
south from Anchor is *in* the Fens well before the water and the goblin
warrens begin, and their window says so, which is the warning and the
welcome both.

Regions are derived, never stored. Like standing and calling (§10), a
thing computable from the founding record does not belong in the state.

### 2r. A generator name means one landscape, forever

A founding record names its generator (`interval-expanse-v1`) but does
not hash the code behind that name. The name is therefore a **promise**:
whoever publishes a generator id promises that this id builds this
country, in every implementation, for as long as the world runs. Changing
what an id builds does not fork the world, which sounds harmless and is
the opposite: every node goes on claiming the same worldId while building
a different country, and nothing announces the split.

So a change to a published generator is published as a **new id**. The
old world keeps its landscape and its name; the new one is a new world,
and the divergence is visible in the founding record where it belongs. A
node that meets an id it does not implement refuses to build rather than
approximating, for the same reason.

### 2s. Terrain must be exactly reproducible

A generator's landscape is not decoration: it decides where nodes stand,
and those nodes are the founded world. So terrain may use only the
operations IEEE-754 requires to be **exactly rounded**: addition,
subtraction, multiplication, division, and square root: and never the
transcendentals (`Math.sin`, `cos`, `pow`, `exp`, `log`), which ECMA-262
leaves implementation-defined. Two engines that disagree in the last
place about a sine would place a river one tile apart and found two
worlds from one genesis, which no amount of consensus can later
reconcile. Meanders are built instead from hashed control points joined
by smoothstep, which is exact, and looks more like real water and real
footpaths than a sine wave does anyway.

**AND THE RULE IS ABOUT WHAT DECIDES A TILE, NOT ABOUT THE CALL.** As written,
the paragraph above says never, and `worldgen-expanse7.mjs` used a
transcendental in about fifty places: every scatter that seats a prop, a
landmark or a cluster does `round(x + cos(a) * r)`. That is not the failure
this section is guarding against. Rounding to a tile is half a unit of cushion,
and a last-place difference cannot survive it: measured, V8 and JavaScriptCore
return different doubles for these calls and the same integers.

So the rule a reimplementer must follow is this one:

- A transcendental may be used where its result is **rounded to a whole tile**
  before anything reads it, and the rounding must be in the same expression.
  Half a tile of cushion cannot be crossed by a last-place difference.
- `Math.hypot` may be used to **compare distances between two tiles**, because
  the integers underneath carry the comparison: a distance between tiles is the
  square root of an integer, so two of them are equal only when the integers
  are, and when the integers differ the distances differ by at least 1/(2d).
  Over every distance a world this size can hold, the smallest gap between two
  adjacent ones is 5.556e-4. The engines do return different doubles here; the
  gap is twelve orders of magnitude wider than the disagreement. **This
  exemption needs the arguments to be whole coordinates and has no force
  without them**: `hypot(x * 0.3, y * 0.7) < t` has no floor under it and is as
  unsafe as a sine.
- A transcendental may **never** decide a tile any other way: not by comparison,
  and not stored, compared, or carried into another calculation while it is
  still a fraction.

The second half is not hypothetical. `inlandSet` drew every mere and pool with
five sine harmonics and asked `d < rAt(atan2(dy, dx), x, y)`: two doubles
compared raw, deciding whether a tile is water. It had eleven orders of margin
and was never wrong, which is exactly what makes it the dangerous kind: it
would have forked two implementations one day with no error anywhere. It is
built from `meander` and `angleOf` now, like the coast and the isles, and
`worldgen-exact.mjs` reads the terrain files and fails on a transcendental that
is none of the three cases above.

An implementation that obeys the first rule and not the second will agree with
this one for years and then not.

### 2t. The expanse (`interval-expanse-v1`)

A second generator, and the first world designed for the founding record
rather than around it. Where the classic generator reads "a safe town,
then danger": a radial gradient, identical in every direction: the
expanse gives every direction a meaning: **north is wood, east is stone,
south is water, west is danger, and the middle is home.** Five
countries, seven walled settlements, every road a spoke to Anchor, and
eighteen waystones. The country is *knowable*: a citizen who learns it
once still knows it after a year away, which is what a world owes people
who leave and come back.

Where a trail bends, something stands at the bend. The generator places
a boulder or an old tree at the straight line the path declined to take,
so a curve has a cause a traveller can see, and so the country can be
navigated the way people actually navigate: left at the split rock,
rather than by counting tiles. A landmark is an ordinary resource too,
so the thing you steer by is also somewhere to work.

The generator is not part of the rules hash: `SPEC.md` is: but the
world it founds is named in the genesis, and a node that does not
implement that generator refuses to guess at its landscape rather than
grow a different one.

### 2u. The expanse, second founding (`interval-expanse-v2`)

The land is the first expanse's land, unchanged: for the same seed, the
same river, the same bay, the same pools, the same five countries, tile
for tile. What the second founding changes is everything the first walk
revealed, and per §9c it changes them under a **new name**, so no world
that ever ran under `interval-expanse-v1` can quietly become a
different country.

**A water town stands on its water.** Millbrook and Fenmarch stand six
tiles east of the river's centerline at their own latitude
(`riverX(g, y) + 6`), so the river runs along their western streets
inside the walls, entering through watergates; Eastmere stands at
`(0.85W, 0.80H)`, its southeast corner opening on the bay. A mill with
no millstream and two ports with no dock were promises the terrain
didn't keep.

**Where a road meets a wall, that is a gate.** The first expanse cut
gates on a town's center axes and let a diagonally-arriving road run
into the masonry beside them. Now a wall tile is never founded on a
road tile: the trail pierces the wall wherever it arrives, and the
axis gates remain besides.

**Every ford is visible.** Crossings are unchanged in law (the road
pays for its crossings; every main street crosses on pilings), but a
window that mirrors this generator must paint a ford tile, road or
main street over water, as a **bridge**, never as open water. A
crossing the rules permit must be a crossing the eye can find.

**The country is thicker.** Densities in the wild countries roughly
double the first founding (the greenwood ~1,500 trees at the calibrated
640 x 400, the crags ~860 rocks, the beasts in proportion), and each
spoke carries a **wayside hearth** near its midpoint, a permanent
campfire a step off the trail, so the long walk has light, warmth, and
somewhere to cook halfway to anywhere. A town's essential buildings
(vault, well, hearth, signpost, anvils, stores) seat themselves by a
deterministic ring search inside the walls when their fixed offset
lands in the water, so a river town never silently loses its vault.

**Founding.** The generator floor is 256 x 160; the calibrated founding
is 640 x 400 via `makeExpanse2Genesis`, sealing the same `genesis.geo`,
watchfire, and survey retunes as the first expanse. The founding was
measured before it was founded: at 1,000 citizens under the Phase 2
ordinary workload, the calibrated world (~5,100 nodes, ~470 mobs) runs
`nextState` cheaper than the already-measured 3,772-node benchmark
fixture, because terrain nodes are lighter than the fixture's brewpots
and ground litter. The envelope is pinned in `test/expanse2.test.mjs`.

### 2v. The expanse, third founding (`interval-expanse-v3`)

The structural lesson the third founding acts on: **geography must pose
routing problems, and a border must be a thing you can stand beside.**
Every border is now a physical feature, and the world's own edge is the
first of them: **the world is an island, and the island is named
Tallyholm.** A tally is the split stick whose two halves prove each
other (which is how this world stays real) and a holm is what the old
tongue called an island. The name is written on the land itself, on the
capital's signpost. The calibrated founding is
896 x 512 via `makeExpanse3Genesis` (generator floor 448 x 256); the
canvas grew so the island's land matches the second founding's rectangle
within a few percent, tiles are functions, not state, so a silhouette
costs nothing.

**The coast.** The island's radius is a meander of its angle, and the
angle is built from octant arithmetic (`+ - * /` and comparisons only) ,
never `atan2`, which ECMA-262 leaves implementation-defined. The west
reaches out in the Wilds cape past a pinched neck; the southeast is
bitten by the bay; the fens meet the sea in an estuary.

**The borders that are features.** The wilds end at the **Brandline**,
marked by standing stones and freely crossable, a line stepped over
deliberately and never a gate. The law and the look are the SAME line:
`genesis.geo.wilds` ends where the ground turns, so a citizen who can
see they are in the Wilds is in them, and one who can see they are not
is not.

An earlier draft of this promised a margin -- "the legal rectangle
sits strictly inside the visual march: the land warns before the law
binds" -- and no such margin was ever built. It should not be. A
warning band is a ditch, and a ditch turns a border into a ceremony:
something you stop at, confirm, and step across on purpose. What is
lost is everything that depends on a line being crossable without
meaning to -- the misstep, the pursuit that carries you over, the
argument afterwards about who crossed first. The stones say where it
is. Reading them is the citizen's business. The crags begin at the **Ridge**, high stone
that blocks like water and is crossed at the **North Pass** and the
**South Pass**, or skirted the long way through the deep wood, where
the ridge sinks beneath the trees. The treeline and fenline meander.

**The waters.** The Great River rises in the northern wood, passes
Millbrook, gathers the western **Marchwater** at the **Watersmeet**, and
reaches the bay as a widening delta with a distributary at Fenmarch.
**Stillwater** lies in the eastern wood. Two islands stand off the
coast: **Shrine Isle**, reached by a long causeway and carrying a
waystone, the pilgrimage is walked once (§2k) and the recall is yours
forever, and the **Farshore**, which is reached by nothing at all, and
shall remain so: the mystery is constitutional.

**The roads.** A graph of routes through named junctions with three
independent loops, so a walk can be a circuit. Settlements self-seat
from the geography (the port from the bay's shoreline, the river towns
from the river) rather than sitting at fractions the terrain could
drown. All of the second founding's law carries: walls yield to water
and to roads, essentials seat by ring search, every ford is painted as
a bridge, wayside hearths rest the long walks, and the second
founding's proven densities are carried whole onto the island's land.

**Singular places.** The Old Oak, the Ring, the Ruined Tower, and the
Shrine are founded exactly once each; a named place that failed to be
founded would be a lie on every map, and `test/expanse3.test.mjs`
refuses the founding if any is missing, if the Farshore becomes
reachable, or if the Ridge fails to hold between its passes.

### 8f. Constitutional consequences

`SKILLS` gains `brewing`; **Master of Interval is now mastery in all
sixteen.** The honors roll gains `master:brewing` and a first `brewer`.
`genesis.brew` joins the founding record. A new node `brewpot`, two
items (`ale`, `broth`), and three actions (`build_brewpot`, `brew`,
`collect`) join the vocabulary. Watchfires add the `watchfire` node, the
`kindle` and `stoke` actions, `genesis.watch`, and a first `watchfire`. Bot indifference holds: a bot brewer
still has to gather every log, every grain, and tend the rotation in
real returns: it simply runs a small business, like anyone else.

## 6j. Marksmanship (the bow and the bone arrow)

`fletch {slot, make}` works anywhere: `make: "bow"` turns 1 logs into
a `wooden-bow` (15 ranged xp); `make: "arrows"` turns 1 bones into 5
`arrows` (5 ranged xp): the second bones sink. With a bow wielded and
arrows carried, `attack` is valid at Chebyshev distance <= 4. Each
attack roll consumes one arrow, hit or miss: distance is paid for in
ammunition. Ranged max hit is `1 + floor(rangedLevel / 12)`; damage
grants 4 ranged xp per point and 1 hitpoints xp. A pinned target
endures under fire; hunting behavior is reserved for a future
amendment.

`ranged` joins the skills. The eleventh: `woodcutting`, `mining`,
`fishing`, `cooking`, `smithing`, `firemaking`, `prayer`, `ranged`,
`attack`, `defence`, `hitpoints`.

## 6h. Mourning (the bones sink)

**v8:** Superseded by §65e: `bury` is valid only beside an ossuary, at the consecrated rate. Mourning's one effect is the keep on death (§6c), not "no mechanical effect".

`bury {slot}` is valid iff the slot holds `bones`. It resolves in the
same tick, always: the bones are consumed, the earth accepts them, and
25 prayer XP is awarded. Prayer has no mechanical effect yet; its
powers are reserved for a future amendment. The dead are patient.

## 6e. Mob drops lie where they fall

On a mob's death its drops become **ground items** (§3.4) on the mob's
tile rather than entering anyone's inventory. The killer has no gambit
claim: loot belongs to whoever walks over and takes it.

## 9h. A node must be able to COMPUTE the world, not merely recognise it

`WORLD_GENERATORS` is a static list of names this engine has heard of.
`TERRAINS` is the registry of generators actually loaded. **They are not the
same thing, and the difference was a hole underneath every other safety
check.**

A node with only v3 imported still recognised `interval-expanse-v4`, passed
`validateGenesis`, and then answered every terrain question with *walkable*:

```
a v5 world with only v3 loaded, over 40,000 tiles
  blocked 0 · walkable 40,000
  of which genuinely impassable: 7,911 (sea, river, ridge, wall)
```

`terrainBlocked` returned `false` when the generator was absent, a
validation path that **failed open**, and failed silently. The node believed
it had a map and did not. The observable was routes being rejected with no
reason given, which is a very expensive thing to diagnose.

Note the sibling path was already correct: `buildWorld` refuses outright on a
geography-hash mismatch. But that refusal can only fire once the right
generator is loaded, so it sat on top of the hole rather than closing it.

Two rules now:

1. **`validateGenesis` refuses a genesis whose generator is not registered on
   this node.** Recognising a name is not being able to compute a world.
2. **`terrainBlocked` fails closed.** An unregistered generator means every
   tile reads as blocked, with one loud warning. The world becomes instantly
   and obviously unplayable, which is the point.

The one exception is named once, in `TERRAINLESS`: `interval-classic-v1`
registers nothing because it has no impassable terrain at all. **Putting that
exception in the door check and forgetting it in `terrainBlocked` blocked
every tile of every classic world and hung the benchmark suite**, which is
why it lives in a single named set rather than as two string comparisons.

This changes no hash. For any world that can be built, `terrainBlocked`
behaves exactly as before; the new branch is reachable only by a genesis the
door now refuses.

## 9c-ii. Why an input was refused (auxiliary, never consensus)

A refused input used to be observable only as `lastInput` failing to advance,
which is indistinguishable from the client never having sent anything.

Nodes MAY report a refusal to the submitting client out of band, as
`{ type: 'refused', of, tick, why }`. Like chat (§9c) this is **not world
state**, affects no hash, and the world does not remember that anyone was
refused. An honest client sees its own errors; a hostile one learns nothing
it could not learn by trying.

This matters because of the tick window. An input is stamped for the tick
AFTER the frame it was planned from, and mobs move every tick, so a
perfectly legal move can be refused because something stepped into the square
in between. Measured at **671 such windows in 600 ticks** with 49 goblins in
an open field. That is inherent to the protocol, not a fault. But a client
that cannot tell a transient collision from real terrain will conclude the
map is wrong and stop trusting its own routing, which is exactly the wrong
lesson. Clients SHOULD treat a refusal naming occupancy, reach or tick as
transient and retry; terrain is permanent and should not be retried.

## 9c. Chat (auxiliary, never consensus)

Chat is NOT part of world state and never affects a state hash. It is a
separate gossip topic, `interval/<ns>/chat/1.0.0`, carrying
`{playerId, tick, text, sig}` signed by the speaking key. Nodes MUST
drop messages over 80 characters, with invalid signatures, or exceeding
one message per tick per key: the interval applies to speech too.
Clients may mute any key locally. The world does not remember what was
said; only who said it.

## 6u. Earned prowess, open doors

**v8:** The Brand below is repealed by §65c.

- **Wield requirements.** quick-sword: attack 20. old-chain: attack 30.
  quick-helm: defence 15. quick-plate: defence 30. Bronze has no
  requirement: the door is open; the tower is climbed.
- **Magic-rock mining floor.** Gathering a quick-rock requires mining
  level 10: the vein refuses an unpracticed pick.
- **`mend` (magic 20).** The sigil's second use: `cast {spell:"mend"}`
  consumes one sigil and restores 20 HP to the caster (v0.41: a strong heal, not a full reset). 40 magic XP.
  The same three stones, a deeper word.
- **The Brand.** A citizen who initiates `attackp` against a target not
  currently striking them wears `brandedUntil = tick + 1500`. The state
  is law; the windows choose the paint. The Brand carries no mechanical
  penalty (v0.41): it is reputation, made legible.
- **Gold trades.** `offer_trade` may name `wantGold` instead of
  `wantItem`: coin settles like any item, atomically, adjacent.
- **The stalls sell.** `buy {item, from: "", most}` adjacent to a `stall` of the right
  `kind`, from a narrow stock made from nothing and priced by this
  document. A store sells nothing and buys nothing (§6l); seeds belong
  to the seedsman at Hollybarrow.

## 7. Verifiable randomness: the drawing of lots

Each tick carries a **beacon** in the state itself: 32 bytes drawn
from the world's own history. The old formula
(`SHA-256("beacon" || genesisSeed || tick)`) was a pure function of
public constants: every roll for all eternity was computable at
genesis. The lots were dealt face-up. v0.38 redraws them from the one
thing nobody controls alone: the citizens' deeds.

```
beacon(0)   = SHA-256("beacon" || genesisSeed || tick0)   (migration seed)
deeds(T)    = SHA-256("deeds" || sorted signatures of inputs applied at T)
beacon(T+1) = SHA-256^N( beacon(T) || deeds(T) ),  N = 20,000

roll(beacon(T), playerId, tag) =
  first byte of SHA-256( beacon(T) || playerId || tag )
```

Properties, honestly stated:

- **Deterministic & replayable.** The beacon is part of the state; the
  same genesis and input log always reproduce it. Verification is
  recomputation, which is what a witness does all day anyway.
- **Unpredictable while it matters.** Tomorrow's lots depend on today's
  deeds, then walk N sequential hashes (~65ms on commodity hardware):
  by the time anyone could know them, the inputs that will be judged by
  them are already committed (the tick allocator stamps ahead).
- **Acting reshuffles the draw.** Your attack is itself an input to the
  digest that seeds the roll that judges it. You cannot read the lots
  and then act, because acting redraws the lots.
- **Residual bias, bounded.** A lone actor on a quiet night can grind at
  most one bit per tick (submit or withhold their own deed) and must
  still outrun the chain to see the result before committing. On a
  quiet night with no deeds at all the chain advances predictably: but
  the only rolls worth predicting involve acting, and acting ends the
  quiet. The bias buys nothing it doesn't immediately destroy.

No client-side randomness exists anywhere in the protocol.

### 7a. The Reading Rule

The beacon for tick T is public **during** T: it was drawn at the close
of T-1. Chance may therefore only judge deeds whose lots are not yet
drawn: multi-tick deeds (combat exchanges, gathering yields, drops on a
future death) are safe, because their rolls land on beacons that do not
exist when the deed is committed, and committing reshuffles them.

**Instant deeds are judged by counting, not chance.** Cooking and
firemaking resolve the same tick they are submitted; under any beacon
they could be pre-read and timed. They now use a per-citizen tally and
a Bresenham accumulator:

```
success on attempt n  iff  floor(n*q/256) > floor((n-1)*q/256)
q = min(64 + 2*level, 240)      (the same curve as before)
```

Over any window of attempts the success count is exact: the promised
rate with zero variance. Attempt n's outcome is a pure function of n
and level: no tick is kinder than another, so timing buys nothing.
The pan counts; it does not gamble.

## 8. Bot indifference (design doctrine)

Bots are not a problem this protocol tolerates: they are infrastructure
it depends on. Every witness node is a bot: they replay every tick,
verify every signature, and hold every checkpoint: **bots enforce the
rules.** Every scripted citizen chopping through the night keeps the
world's pulse and, since v0.38, feeds its randomness: their deeds are
entropy. A world with no bots is a world with no witnesses.

The rules therefore never ask "is this player human," and never need to:

- Resource nodes deplete and are shared → automation increases supply,
  which markets price in, rather than granting private infinite yield.
- Rare value comes from **scarcity mechanisms** (depletion timers,
  per-region caps), not per-player RNG lotteries that bots could farm
  in parallel for free: and since v0.39, instant actions carry no RNG
  at all.
- The clock may work, but it may never gate (v0.40): a bot's patience
  is infinite, so rules that tax patience tax only humans. There are
  none.

## 9. Worlds, versions, and forks

The genesis object contains the spec version and the **rules hash**
(SHA-256 of this document's canonical text), the genesis seed, the
anchor time, the world dimensions, and any imported founding citizens.
Two peers are in the same world if and only if their genesis objects
match byte-for-byte in canonical encoding.

**World identity (v0.43).** The world's identifier is

```
worldId = SHA-256(canonical(genesis))
```

hex-encoded, never truncated for protocol use (a short prefix is
display-only). The rules hash names a constitution; the worldId names
one exact founded world. Two worlds under the same constitution but
different seeds, anchors, sizes, or imports are different worlds and
different networks: every gossip topic and request protocol is
namespaced by the complete worldId
(`interval/<worldId>/inputs`, `interval/<worldId>/hashes`,
`interval/<worldId>/chat/2.0.0`, `/interval/<worldId>/checkpoint/2.0.0`,
`/interval/<worldId>/ticklog/2.0.0`).

**Genesis is immutable.** After founding, no field of genesis may
change, including `anchorMs`. A node that cannot honor the original
schedule catches up by replay or founds a NEW world (new anchor, new
worldId) whose genesis imports the citizens (`genesis.imported`), which
every node applies deterministically at world construction.

**Signature domains (v0.43).** Every signature binds a purpose and a
world. The signed bytes are `domain || canonical(payload-without-sig)`
with domains `INTERVAL_INPUT_V1|` (game inputs) and `INTERVAL_CHAT_V1|`
(chat). Every signed payload includes the full `worldId`; the state
machine rejects any input whose `worldId` is not this world's, so an
input signed for World A is unverifiable and invalid in World B.

**The signature scheme is named.** Every signature in a world is made
with one scheme, named by `genesis.sigScheme`. This constitution knows
one, `ed25519`, and it is written by leaving the field out, so a genesis
has one representation; any value the field holds is refused. A key file
says which scheme it holds in an `alg` field (a file with none is
ed25519), and a window or node refuses a key of a scheme it does not
have rather than reading it as ed25519 or minting a new key over it.

ed25519 does not survive a large quantum computer: its private key can
be worked out from its public key, and a `playerId` is the public key,
published in every input. The way out is a refounding whose genesis
names a post-quantum scheme. These are fixed now so that refounding
needs no redesign:

- A `playerId` is 32 bytes under every scheme. Under ed25519 it is the
  public key. Under a scheme whose keys are longer it is
  `SHA-256("INTERVAL_KEY|" || scheme || "|" || publicKey)`, and the
  inputs carry the key beside it. Nothing in the state changes shape.
- One world, one scheme. A world that accepted two would let a citizen
  be signed for through the weaker one, so a world moving to a new
  scheme does it by refounding, never by admitting both.
- A citizen crosses by a link: before ed25519 can be broken, they sign
  with their old key a statement naming their new key, and the new
  world's `genesis.imported` carries them over by it. A citizen who
  never links cannot be carried over safely, because once ed25519 falls
  a link can be forged for them.

Changing any rule changes the rules hash and creates a new world sharing
history up to the fork tick. Characters exist in every timeline that
shares their history. Clients display the spec version and worldId
prominently; players choose their constitution.

## 9a. Checkpoints and late join

A **checkpoint** is the envelope
`{formatVersion, worldId, tick, stateHash, state}` where `state` is the
full canonical world state at that tick. Checkpoints are self-verifying
up to identity: anyone can recompute the state hash. Before ANY
checkpoint is adopted (from disk or from a peer), the receiver MUST
verify: `worldId` equals its own, `state.genesis` is byte-identical in
canonical form, `state.tick === tick`, and the recomputed hash of
`state` equals `stateHash`. Trust that a checkpoint is *the* canonical
timeline comes from corroboration, not authority:

- Nodes persist a checkpoint locally through a serialized, crash-safe
  writer (one write in flight, newest snapshot wins, unique temp file,
  flush, atomic rename; failures are surfaced, never swallowed) and
  serve their latest on `/interval/<worldId>/checkpoint/2.0.0`.
- A joining peer MUST fetch checkpoints from at least two independent
  peers and verify the state hashes match before adopting one. More
  corroboration is better; one peer is never enough.
- After adopting a checkpoint at tick T, the peer buffers gossiped
  inputs and advances normally from T. Its hashes must then agree with
  the network's: if they don't, the peer adopted a minority timeline
  and should re-sync from different peers.

## 9b. Catch-up by replay

Nodes retain a recent **input log** (the exact input sets applied per
tick) and serve contiguous ranges of it on
`/interval/<worldId>/ticklog/2.0.0`, bounded per request (at most 256
ticks and 4 MiB per response). A node that stalls past one or more tick
boundaries recovers by fetching the missed range and replaying it
through the state machine: recomputing, not trusting: hash gossip
still judges the result. If no reachable peer's log extends back far
enough, the node falls back to checkpoint re-sync (§9a). Determinism
makes history replayable; replayability makes stalls survivable.

## 9d. Network limits

Every network surface is bounded before allocation. Nodes MUST reject:
gossip frames over 16 KiB (chat over 2 KiB) before parsing; inputs more
than 20 ticks in the future or for any other world; malformed player
ids; more than 65536 buffered inputs per interval or 64 buffered future
intervals; hash gossip outside a 512-tick window. Rate/retention maps
(input buffers, hash history, chat rate table) are pruned by tick or
capped in size. Values are protocol constants published by the
implementation (`LIMITS` in node.mjs).

## 9e. Two kinds of world

A genesis that lists a **witness set** (§9f) is an *authoritative
world*: intervals finalize only through quorum-attested bundles, and
the claim "one finalized world every honest node independently
verifies" holds against the network model in §9f. A genesis without one
runs the older optimistic mode: deterministic peer-to-peer input
propagation with state-hash divergence detection: which remains
accurately described as a prototype: adverse timing can make honest
nodes apply different input sets for a tick, and hash gossip detects
but does not repair this. Optimistic worlds exist for development and
demonstration; a network that intends to be one world MUST found with
witnesses.

## 9f. Certified interval bundles

Authoritative worlds finalize through **IntervalBundles**: for each
tick, one canonical, certified set of inputs.

**Witnesses and quorum.** `genesis.witnesses` is an ordered list of
ed25519 public keys; `genesis.quorum` is an integer with
`1 <= quorum <= |witnesses|` and: constitutionally  
`2 * quorum > |witnesses|`, so any two quorums intersect. A genesis
violating this MUST be refused at founding and by every verifier. Both
are founding facts: immutable forever, committed to by the worldId, and
never changed in-protocol; witness replacement means founding a new
world (with imports). A different witness configuration is a different
world.

**Proposal.** The proposer for `(tick, round)` is
`witnesses[(H(worldId || previousStateHash || tick) + round) mod n]`.
At the schedule boundary the round-0 proposer publishes a bundle
`{v, worldId, tick, round, previousStateHash, proposer, inputs, sig}`
where `inputs` are player-signed inputs sorted by
`(playerId, inputHash)`, at most **two** per player (one action, or the
pair that proves equivocation, which the state machine's duplicate rule
then excludes deterministically), and `sig` is the proposer's signature
under domain `INTERVAL_BUNDLE_V1|`. The proposer selects which inputs a
tick contains; it cannot invent one (all remain player-signed) and
cannot forge an outcome (see attestation).

**Attestation and the vote lock.** Every witness that receives a bundle
validates it structurally (world, tick, lineage via
`previousStateHash`, expected proposer, order, caps, every input
signature), **recomputes the state transition itself**, and publishes
an attestation `{v, worldId, tick, round, bundleHash,
resultingStateHash, witness, sig}` under domain
`INTERVAL_ATTESTATION_V1|`. Voting is governed by the **tick lock**
(CONSENSUS.md §4): the first valid bundle a witness signs for a tick is
written durably to disk *before* the attestation is broadcast, and the
witness thereafter signs no other bundle hash for that tick: across
ALL rounds, across restarts. The identical bundle may be re-attested
and rebroadcast freely. Locks are released only by finalization of the
tick, never by rounds or timeouts.

**Finality.** An interval is FINAL when `quorum` distinct witnesses
attest to the same `(bundleHash, resultingStateHash)`. The bundle plus
that quorum of attestations is a **finality record**: a portable proof
anyone can verify against genesis alone. Nothing finalizes on a timer;
the interval schedule only paces proposals. `scheduledTick` (what local
time predicts) and the finalized tick (what quorum evidence proves) are
distinct quantities and MUST NOT be conflated.

**Timeout and fallback.** If round `r` produces no finalization within
`ROUND_TIMEOUT_MS`, round `r+1` opens with the next proposer in
canonical order. A round cannot be jumped early. If quorum is
unreachable (partition, dead witnesses), the world **stops finalizing**
and resumes when quorum returns: a stopped world, never two worlds.
Because locks are never released, a multi-round partition can strand
locks across bundles such that a tick can never finalize
(CONSENSUS.md §8, H2): that too is a stop, recovered by refounding, and
is the accepted price of fork-freedom.

**Fairness (honesty clause).** The protocol guarantees deterministic
execution and deterministic finality; it does NOT guarantee complete
input inclusion. The round's proposer chooses the bundle from what it
saw; an omitted input dies with its tick (inputs are tick-bound) and
the client resubmits. Proposer misbehavior: omission or signing two
bundles for one round: is detectable, and proposer equivocation yields
portable evidence. See CONSENSUS.md §7.

**Mismatch means halt.** A node whose own computation of a certified
bundle's result differs from the quorum-certified
`resultingStateHash`: or that observes a quorum certify a structurally
invalid bundle: HALTS: it refuses to finalize further intervals,
preserves the conflicting evidence, and recovers only from a certified
checkpoint. Silent self-repair onto an unverified state is forbidden.

**The consensus specification.** The full agreement protocol: model,
fault assumptions, locking rules, the common verifier, liveness limits,
halting conditions, and witness lifecycle: is normatively specified in
CONSENSUS.md v1.0. Where implementation and CONSENSUS.md disagree, the
document wins.

**Certified sync.** A checkpoint from an authoritative world carries
the finality record certifying its state; a receiver verifies the proof
and the recomputed state hash, so a checkpoint from ONE peer is
trustworthy (§9a's two-peer corroboration remains the rule only for
optimistic worlds). Catch-up serves finality records, not raw inputs:
the recovering node verifies each proof and replays each bundle,
demanding the certified result byte-for-byte.

## 6aa. The beasts act

Everything a beast does to a citizen happens in **one phase, on the beast's
own clock**, whether or not anybody is acting on it.

Before this, retaliation lived inside the attacking citizen's action, against
the single mob they had targeted. Three consequences, all of them faults
dressed as rules: nothing could gang up, because a beast had no way to act
unless acted upon; a slow weapon made you measurably harder to hit, because
the whole block hung off the citizen's swing timer; and an archer at four
tiles was untouchable by construction.

### What a beast wants

A beast takes a target for one of two reasons:

- it is **angry**, somebody struck it, and it remembers who (`mob.mad`)
- it is **hunting**, a citizen came within `aggro` and it hunts by nature

A creature with no `aggro` never starts anything. Striking one makes it
angry anywhere.

### Where a beast will start something

**Aggression is a property of COUNTRY, not creature.** A goblin in the
Heartlands is the same goblin as one in the Moor; what differs is whether
anybody has made the ground safe. That is what a settled country IS.

Beasts hunt in the **Wilds, the Crags and the Moor**. Everywhere else they
answer a blow and otherwise mind their own business.

```
country       lvl 1    lvl 20   lvl 50     worst case: beasts able to reach one tile
heartlands       0        0        0       1
downs            0        0        0       -
greenwood        0        0        0       -
fens             0        0        0       -
moor          DIED       14        3       2
wilds         DIED     DIED       32       7
crags         DIED     DIED        9      15
```

Every skill remains trainable in safe country, 386 rocks, 1,409 trees, 156
fishing spots, while the richest ground, 610 rocks in the Crags, now costs
risk.

### Three at a time

`MAX_ON_ONE = 3`. Density is uneven: one tile in the Crags had **fifteen**
beasts able to reach it against one in the Heartlands. Fifteen is not a
fight, it is a wall, and a wall does not make a country dangerous: it makes
it closed. The rest hang back and take a turn as others fall away.

### A beast comes for what it can perceive

Its reach for an attacker is exactly its `aggro`, and no further. This is
what makes an archer possible again:

```
beast (aggro)      sword@1  wooden@4  horn@5  dragon@8
goblin (3)              46         0       0         0
wolf (5)                74        69      88         0
```

Any bow clears a goblin. A wolf outranges the common bows. **Not *hold a bow
and be safe* but *hold enough bow, and know what is looking at you*.**

### A harmless beast does not hold a corner

A **shut corner** lies between two bodies on diagonal tiles when both of the
tiles they share a side with are blocked, by a node or by the ground. A sword
does not reach across one. A `harmless` beast takes no target across a shut
corner, and never steps, in closing, onto a tile that would put one between
itself and its target.

Played as somebody who cooked their catch in a hut on the Downs. A shore crab
came into the gap in the wall and stood there swinging. It could not be passed,
because a beast holds its tile, nor struck, because a sword wants a side.

Harmless beasts only. A wolf that kept off a corner would be shot at for
nothing by anybody who stood behind one.

### Nothing sets about a sleeping citizen

Death drops everything, and somebody whose connection dropped should not lose
an hour's gathering to a wolf they never saw. A beast will not set about a
citizen the world already considers asleep (`isAwake`, §5). It is not
immunity: the moment they act they are awake and fair game.

### Kiting, which follows from the leash

A beast may chase to `aggro + 8` tiles from where it belongs and no further.
That tether exists to stop mobs wandering across the island, and an
unintended consequence is that **an archer can walk one to the end of its
rope and then shoot freely**, measured at twelve ticks of retreat buying a
hundred and eighty-eight of free shooting.

This is intended to stand. It costs attention rather than resources, it fails
in close terrain and against numbers, and it trains no defence.

**It does not work citizen against citizen**, because a citizen has no leash:
retreat forever and they follow forever, so backing off means never standing
still long enough to loose. Measured, a kiting archer fired one arrow in two
hundred ticks and lost a duel they would otherwise have won.

## 6w. The dragon, and the one bow

There is a dragon. Not a kind of thing that spawns in the Wilds: a thing
that is there, like the Barrow and the Ring and the Brandline. It sits deep
in the west, well past the Brand, and the walk is meant to be a decision.

```
maxHp 420 · atk 115 · def 24 · maxHit 28 · every 4 · respawn 43,200 (twelve hours)
meleeOnly · turnsBows · aggro 9 · breath 5 · breathHit 14 · breathEvery 5
```

**It breathes before you arrive (v0.81).** It notices at nine tiles and
breathes from five, so the approach costs and a party arrives already hurt:
somebody has to survive the walk. Fire goes ROUND armour the way a flail does:
no soak, while claws at arm's length are soaked normally. And it still
cannot be answered from out there, because the scales turn arrows: you may
cross the fire, never trade with it. A `gambit` is held to the same rule, and so
is the answer a citizen gives by itself when struck: an order against a
`meleeOnly` beast ends, and looses nothing, whenever it is not beside them.

**`every 4`, and the reason is worth recording.** Damage was never the
binding constraint, a pair lost identically at maxHit 28, 22 and 18. What
decides the fight is TIME: one citizen tanks while the others swing, and a
lone swinger cannot take 420 points down before the tank runs out of broth.
The lever is how OFTEN it strikes. Measured over seven attempts, walking in
from ten tiles in full star with sixteen broth:

| party | wins |
|---|---|
| one | 0 of 7 |
| two | 5 of 7 |
| three | 7 of 7 |

**Two can take it and two will sometimes fail**, which is a better answer
than a guaranteed win, *on broth*. Re-measured after the deep catch (§6ad)
existed:

| party | on broth (heals 5) | on cooked deep fish (heals 10) |
|---|---|---|
| one | 0 of 5 | 0 of 5 |
| two | 3 of 5 | **5 of 5** |
| three | 5 of 5 | 5 of 5 |

The floor holds: one citizen cannot, on any food. What mastery buys is
**reliability** rather than possibility: fishing 90 and cooking 80 turn a
marginal pair into a dependable one, and that is a fair thing for mastery to
buy.

**`atk 115` is the whole design.** Every other beast is atk 1–5, and the
accuracy rule is `Tm = clamp(128 + 4*(atk − defence), 16, 240)`: against a
citizen at defence 99 an atk-5 wolf is clamped to sixteen in two hundred and
fifty-six. It lands one blow in sixteen, and a quick-clad citizen is
immortal. That is not an oversight; it is what a world where combat is not
the point looks like. The dragon is the single exception, and it is an
exception on the **citizen's** scale.

Measured against maxed citizens in full star gear carrying broth:

| | |
|---|---|
| one citizen | **dies**, every time |
| two | win, and it is a real fight |
| four | win comfortably |

**Scales turn arrows.** The dragon is immune to ranged attack entirely, a
drawn bow does nothing to it at any distance, and neither does the stave swung
from beside it: `turnsBows` refuses `attack` and `gambit` alike to a bow, a
crossbow or a gonne, and ends the answer a struck archer gives by itself. A
javelin is held as a spear is and may strike it. All of that is asked BEFORE reach
is considered. `inReach` measures the weapon's reach, so a dragonbow at nine
tiles was already "in reach" and returned before the immunity was ever
tested: the one creature arrows cannot touch could be shot from outside its
own stride.

**A beast keeps its own clock (§6b.4).** Its swing cadence is `stats.every`,
not the citizen's. Two faults lived here: the retaliation sat behind a
`continue` that fired when the CITIZEN's arm was not ready, so a slow weapon
made you harder to hit, pick up a mell and a troll attacked a third less
often than if you were barehanded, which is defence by choosing a heavy
weapon and a rule nobody wrote. And the cadence was hardcoded to every other
tick, so `every: 1` on the dragon did nothing and it struck like a goblin. This is the only reason a
citizen must ever close with anything, and it means the bow made from the
dragon can never be turned on the dragon.

### The dragonbow

```
hit 6 · every 2 · reach 9 · acc +12 · requires ranged 40
```

**Reach nine is the weapon.** Nothing else in the world touches past five, so
whoever draws it fights at a distance where almost nothing can answer.

**There is one, and there will only ever be one.** It is not a drop that
accumulates: it is a thing the dragon HAS, and it changes hands rather than
multiplying.

- the dragon holds it whenever no citizen does
- kill the dragon while it holds the bow, and the bow is yours
- kill it afterwards and you get scales and bones, because somebody has it
- die in the Wilds and your killer takes it, like anything else in a pack
- **be archived or forgotten while holding it, and it goes home to the
  dragon**, a unique thing held by somebody who never comes back is a
  unique thing lost, and the best object in the world sitting in a dead pack
  forever is worse than no unique object at all

`state.bowOut` is the world remembering that the bow is loose. Nothing needs
to track WHO holds it: it is in somebody's pack, and packs are already the
world's record of who has what.

**No keeper prices it**, so it can never be bought, the same rule as
`old-chain`, and for the same reason. Gold has no top end in this world:
status here is never purchasable. Names cost standing, the old chain costs
asking, and the bow costs blood.

**It cannot be banked.** A `deposit` of the dragonbow is refused at any
strongroom.

This world is against hidden power: names are public, standing is public,
the standings are public. A unique weapon locked in a vault would be the one
thing in it nobody could see and nobody could reach, and its holder would
carry the status with none of the risk. So the bow lives in a pack or it
lies on the ground. Whoever has it carries it everywhere, into every fight
and past the Brand, and can never set it down somewhere safe and go about
their day.

That is what makes being hunted TRUE rather than merely said: **you cannot
opt out of it without giving the bow up.**

And it can be answered. Moving cancels your action (§5), so a bow-holder
cannot shoot and flee in the same tick: to loose an arrow you must stand
still, and every arrow costs you ground. Measured, in the open, against
maxed hunters in star gear:

| | |
|---|---|
| one hunter with a mell | the holder falls |
| two | the holder falls, quickly |

Reach nine is a devastating opening, not an escape. The bow is a burden as
much as a prize, and that is what keeps it moving without a market.

## 6x. The flail, and the crossbow

### A flail goes round the plate

Armour turns aside one point a piece and two for quickmetal, and between
citizens that subtraction floors at **nothing**: a full suit of star soaks
four, so a sword that rolls low does no harm at all. Correct, and it left the
Wilds with a single answer to a quick-clad citizen: land more blows than the
armour can absorb.

A flail has a head on a chain. It does not meet the plate square, it comes
round the edge of it, and `pierces: true` says so.

*As written this read "**SOAK does not apply**", which was true then and is
not now: §6ap repealed soak everywhere and put armour in the ROLL instead.
`pierces` survived the change and means what it always meant, the flail
ignores the guard, it simply ignores it in the roll rather than in the
damage. The two stat rows that stood here named a `bronze-flail` that
exists in no table at all and gave `quick-flail` numbers three releases
old. Stat tables are GENERATED now; see §20.3.*

It pays for it everywhere else. Its base damage is the lowest of any steel,
so against an unarmoured citizen, which is most of the world: it is simply
worse. **An answer to one thing, not an upgrade to everything.**

### A crossbow is the mell of the ranged line

Ranged had one feel repeated three times: wooden, horn and dragon all loose
every two ticks and differ only in how far and how hard. Melee has four: a
dagger lands often for little, a mell seldom for a lot, a spear keeps its
distance, a sword asks no questions. Ranged deserved the same choice.

```
crossbow  hit 5 · every 3 · reach 4 · acc +32 · ranged
```

Slow to crank, heavy, and the most accurate thing in the world. It reaches
less far than a horn-bow, because a bow's arc is a bow's arc.

### The sigil-bow: imbued, not made

An armour answer that shoots. A flail goes round plate and has to be standing
next to it; the sigil-bow does the same from five tiles, and is paid for in
force.

```
sigil-bow   hit 5 · every 2 · reach 5 · acc 0 · ranged · pierces
```

`pierces` is the flail's word and means the same thing: what the target wears,
and a warden's guard, are left out of the roll. A shield still takes its part
of the blow. It is the arrow that does it: swung at somebody adjacent, the bow is a
club like any other and armour counts. It hits for three less than the horn-bow it is made from and has
no gambit, so against bare skin, and against every beast, whose armour no arrow
rolls against, it is the worse bow. **An answer to one thing, not an upgrade to
everything.**

Median intervals to bring down one citizen, both at sixty, nobody eating:

| | bare | steel suit | quick suit |
|---|---|---|---|
| horn-bow | 36 | 52 | 58 |
| heartwood-bow | 30 | 44 | 50 |
| dragonbow | 26 | 38 | 42 |
| quick-flail, adjacent | 34 | 34 | 34 |
| sigil-bow | 44 | 44 | 44 |

At a hit of four a heartwood-bow does as well against a quick suit; at six this
beats the dragonbow at it. So it is five.

A fire arrow counts armour double, and from this bow it counts none. It still
does not catch on a citizen in a full suit.

*It used to spare every other arrow instead. An arrow costs one gold and
hundreds take one slot, so the sparing bought nothing.*

### Making them, and being allowed to

*The hand-written recipe and wield table that stood here is replaced by
the generated ones: recipes in §6d, weapons and wield requirements in
§20.3. It listed a `bronze-flail`, and every other row had drifted.*

Which puts the ranged line behind a smithing bench for the first time, and
the sigil-bow behind a magician.

**All four shipped with no requirement at all** in their first draft: a
quickmetal flail was wieldable at level one while a quick-mell asked for attack
25, and a crossbow with `acc +32` was free to anybody. Adding a weapon means
adding two gates, and forgetting them is silent.

### A note on reach and safety

A spear reaches two, and a beast retaliates against a spear at two tiles as
hard as at one: the retaliation is gated on whether a **bow** is drawn, not
on distance. Measured: 76 dealt and 92 taken at reach 2. There is no safe
melee training, and there never was.

A **bow** beyond adjacent takes nothing, which is the archer's bargain and
paid for in arrows.

## 6ad. What a master brings back

Four skills had exactly one thing to do, forever: woodcutting one log,
fishing one fish, cooking one meal, fletching a beginner's bow. At ninety,
the same tree and the same water give something else: **instead of** the
ordinary yield, not as well as it.

```
woodcutting 90+   a tree yields heartwood, not logs
fishing     90+   a spot yields deep-fish, not raw-fish
```

Replacement rather than addition costs no new node and no new spot, and it
leaves the cheap end of both markets to the people who still need it: a
master can no longer supply ordinary logs or ordinary fish. **Specialisation
by exclusion**, which is the same shape as each town being *for* something.

Heartwood is worth 9 against a log's 2; a deep fish 11 against 3. A master's
hour should be worth more than a beginner's.

### A log is a log

`isLog(item)` is asked once, and everything that wanted logs by name now
wants either kind: kindling a campfire, feeding a watchfire, seven smithing
recipes, the wooden-bow. Written out at each site that would have been nine
chances to miss one, **and the one you miss is a skill a master can no longer
train.**

### The deep catch

```
deep-fish -> cooked-deep-fish   requires cooking 80, or it burns every time
HEAL_DEEP_FISH = 10             against a broth's 5
```

Ten is the largest single bite in the world, and it does not outclass broth,
because **a fish does not stack and a broth does.** A pack of broth is the
greater total; a cooked deep fish is the greater mouthful. Burst against
volume: a choice, not a replacement.

### The heartwood bow

```
heartwood-bow  hit 4 · every 2 · reach 3 · acc +6
               3 heartwood · fletching 90 · wield ranged 40
```

**The only good bow anybody can make.** Every other is found (horn-bow),
imbued (sigil-bow), forged (crossbow) or unique (dragonbow), fletching
topped out at a beginner's stick.

It is not a tier above the horn-bow but a choice against it: more damage,
**less reach than any bow in the world**. Three puts you inside a goblin's
senses and a troll's, so you cannot stand beyond their perception and shoot
freely. You trade the kite for the damage: the archer's weapon for somebody
who means to be in the fight.

## 6aa-ii. Defence was learned in a fight, repealed

**REPEALED BY §5j.** Defence is not a skill in this world and nothing is paid
for being hit: `teachMelee` credits prowess off the blow you LAND, and the
engine has no other combat credit at all. A creature marked `harmless` costs a
citizen no experience, because there is none to lose.

What the rule below did, while it stood, was stop a citizen earning a fight's
worth of defence by standing in a crowd with their hands in their pockets. The
argument is kept because the shape of it comes back wherever a payment is made
for something that happens TO a citizen rather than something they do.

A swing that missed taught four. But it taught **only a citizen who had swung
at something within the last twenty ticks**.

Aggression broke an assumption nothing had needed to state: before it, a
beast only swung when you were swinging at it, so *being attacked* and
*fighting* were the same thing. They are not any more, and a citizen could
stand in a crowd with their hands in their pockets and earn what a real fight
earns.

```
defence 50 in star, 200 ticks where many beasts hunt
  standing idle, no action            0
  set an attack once, then walked away 0
  actually playing                  1148
```

`lastSwing` already existed and is already constitutional. It survives a
beast wandering out of reach, which is what defeated an earlier attempt to
gate on `action`, since an action clears the moment its target steps away and
would have flickered off through every honest fight.

**Two earlier attempts were worse than the fault** and are recorded here so
they are not tried again: scaling the award by accuracy closed the farm and
walled defence off at about thirty-two, which no living citizen had passed;
gating on `action` was correct in principle and unusable in practice.

## 6cx. The Gibbet King, the risen, and the shroud

There is a Gibbet King. Like the dragon, not a kind of thing that spawns:
a thing that **is** there, one of him, standing at the gibbet in the middle
of the **Moor**. Before him the Moor was dead country: goblins and wolves
already found in three other lands, and nothing of its own. It is his now.
The Moor keeps no goblins and no wolves; it is undead ground, quiet until a
citizen comes near.

```
gibbet-king · maxHp 200 · atk 55 · def 16 · maxHit 22 · every 4 · respawn 9,000 (two and a half hours)
meleeOnly · aggro 8 · raises · raiseEvery 5 · raiseCap 4
drops: 2×bones always · quick-stone 1/8 · king-shroud 1/164
```

**He does not hunt. He raises.** His threat is not his arm: it is the dead
he calls up and sends. When a citizen comes within his reach he raises a
**risen** every `raiseEvery` ticks, up to `raiseCap` alive at once, each one
maddened at whoever came. To reach the King a citizen must cut through the
wave faster than he renews it. The cap is what makes it a hard solo rather
than a wall: four at a time is survivable, but they come again while you
close the distance.

```
risen · maxHp 12 · atk 22 · def 3 · maxHit 5 · aggro 6 · summoned · drops: bones
```

**The risen exist only while he does.** A risen is his: it carries the mark
of the King who raised it, and when he falls, or when the citizen leaves and
he stops raising, the risen he called **crumble** back into the moor. A
risen you actually put down leaves its bones; one that crumbles leaves
nothing. The world never fills with permanent summoned dead. Killing the King
quiets the Moor until, two and a half hours on, he rises again.

**The king-shroud is his, and it is authority over the dead.** One in a
hundred and sixty-four kills yields the **king-shroud**: a hooded mantle, worn
on the body (armour 22, requires 40 defence), never smithed, the only way to
it is through him. It is not merely armour. Worn, it does three things, each an
expression of one idea: *mastery over death*:

1. **The dead do not rise against a wearer.** In the Wilds, the risen and the
   skeleton-knights will not START on someone in the shroud: the dead do not
   see the mantle of the one who commanded them as prey. They still retaliate
   if struck; the living care nothing for it.

2. **The King himself raises at half rate against a wearer.** His own mantle
   slows him: against a citizen wearing the shroud, `raiseEvery` doubles. Not
   stilled: he can still call his dead, but slower, so the one who took the
   shroud from him has an easier road back to him.

3. **The wearer carries more of themselves through death, but not everywhere.**
   The shroud is death's own cloth, and where you die decides whether it spares
   you:
   - **Outside the Wilds**, the shroud is kept on its own account, separate from
     what prayer holds (§6c), it does not compete by price, so it never falls
     out to a dearer item and never wastes a low-mourner's single slot. In the
     settled world it is not a fragile trinket.
   - **Inside the Wilds**, it earns no such grace. It falls with
     everything else you carry, as all but a keepsake does there. Wearing it into the Wilds to still
     the dead is itself a wager on the shroud: the thing that makes that country
     safer from the dead is staked on your surviving it.
   - **Branded** (§2b), the wearer keeps nothing at all, shroud included. That is
     forfeiture, the raider's price, and a different thing entirely from the
     Wilds' risk. The shroud shelters those who FACE death and is lost by those
     who DEAL it, and so it circulates, from every raider who dies marked and
     every citizen who carried something dearer into the Wilds and did not come
     back.

## 6cy. The two events: the incursion and the bloom

The sixth expanse founds with `genesis.events`. A world without it (every
v1–v5 world) runs the event step as a **no-op** and stays byte-identical; the
shape of the events is the constitution's, their numbers are the world's. Both
are seeded from the beacon (`sha256(beacon | "event" | tag)`), so they are as
deterministic as everything else: the same world computes the same events on
every node.

**The incursion, a roaming shared fight.** A thing walks out of the dark, fixes
on **one** citizen, and has to be fought or run from. It only ever comes for a citizen who is **awake**. Its body is **scaled
to its target at spawn** (an incursion carries its own `maxHp`, `def`, `maxHit`,
`goneBy`, `leash`, and origin tile: the only mob permitted those fields).

**It is an even fight for one, at every level.** Its health and its defence are
sized to the target's `prowess` and to nothing else, and it is `matched`: its
accuracy is the target's own prowess, so what turns its blows is what they are
wearing. It strikes on every fourth interval, for one or two. Whoever stands up
to it with a weapon in hand wins, without food and without help. Whoever carries
on as if it were not there **dies**. Whoever runs gets away.

It answers **one citizen and no other**, immutably. The one it came for is fixed
at spawn and never moves: it does not start on whoever wanders near (it has no
hunting aggro), it does not answer the neighbours who strike it, a gunshot does
not turn it, and it never forgets, if its target flees past its leash it simply
stands and takes what comes until they return or it times out. This is the whole
mechanism of "the neighbours notice and come": everyone but the target may walk
up and help kill it in perfect safety, because it will never turn on them. It is
bounded in time (it must be gone by `goneBy`), so one that was run from is never
a fixture. The bound is longer than a fight alone and longer than it can be
ignored: it ends neither.

**About one a week.** Tallyholm founds with one incursion to every 37,800
citizen-ticks, which is seven days of a citizen's ninety minutes, and never more
than two on the island at once.

**Its face is contextual, and named.** The dark takes the shape of the country
and the skill it interrupts. Chopping (or the Greenwood) → a **woodwraith**;
mining (or the Crags) → a **gargoyle**; fishing (or the Fens) → a **drownling**;
the Wilds → a **wilds-shade**; anything else (the settled country, no active
gathering) → a **haunt**. The face is flavour over one scaled body, but it decides
the **drops**: each face gives up the two tool tiers of the skill it answers to,
a woodwraith drops the iron then the steel hatchet, a gargoyle the pickaxes, a
drownling the rods (1 in 32 and 1 in 128), while the two open-country faces, the
wilds-shade and the haunt, carry the **horn** instead, the reward for the fights
that were about nothing but who came. **None of them drop bones:** they are
conjured of the country, not beasts with skeletons to leave.

**The bloom, a roaming rich spot.** Where the incursion is a threat that gathers
people to fight, the bloom is an **opportunity** that gathers them to work: a
transient rich place that pays continuous experience to whoever attends it while
it lasts, in the manner of a watchfire. It roams, it blooms, it fades: an
invitation to be somewhere at a certain time, which is the same congregation the
whole world is built to make, arriving by chance instead of by geography.

## 6ac. The siren on the strand

The third thing that cannot be done alone, and the only one that **forbids**
a party.

```
siren  maxHp 60 · atk 20 · def 20 · maxHit 6 · every 2
       aggro 10 · mirrors · respawn 1,200 (twenty minutes)
```

```
dragon  you need a party      (you die alone)
spider  you need a party      (the arithmetic does not close)
siren   you may not have one
```

### She takes one at a time

The first blow **binds** her (`mob.bound`). Every other citizen is refused at
the door rather than merely ignored, so somebody learns it from the world
instead of from a health bar that will not move. The binding releases when
its citizen falls, walks more than 24 tiles away, or goes to sleep, so nobody
can hold her by logging off.

The question is asked of the blow too, and a `gambit` asks it as `attack` does:
two citizens who set on her in the same interval are not both let in.

### She mirrors whoever took her

Her accuracy is the citizen's own attack level; her damage is their weapon's
max hit; her reach is their reach; and her quiver is **the arrows in their
pack at the moment she took their shape**.

```
                      her hardest blow    the citizen's maxHit
bare hands, level 1          1                    1
quick-mell, level 100        17                   17
dragonbow, level 100        16                   16
```

The quiver matters more than it looks. Without it a mirrored archer fights
somebody who never runs out and loses to arithmetic rather than to the fight.

**So the encounter is exactly even, at every level, forever.** It never
trivialises and it never gates: a citizen at twenty has the same fight as one
at ninety-nine. What breaks the tie is the one thing she cannot copy:
**you brought food and she did not.**

### She does not wander

Every other beast drifts a tile or two about its home. That is fine for
something you hunt and fatal for something you **duel**: she stepped aside
between the validation and the swing, `inReach` went from true to false
inside a single tick, and the citizen's action was cleared before it ever
landed. A siren sits on her strand.

### She gives nothing, and the world marks it once

No drop. A creature that does not want to fight, farmed for parts, would be
the one outcome that undoes her.

`claimFirst` announces the first citizen ever to walk away from the strand,
once, in the world's history. After that each citizen's own `slain.siren`
counts it privately: a tally that already existed for loot, so no new state.

**She is common on purpose.** A solo fight gates ONE citizen per spawn where
a party fight serves three or four: at six hours only four citizens a day
could ever attempt her, which on a world of twenty is a five-day queue for a
fight whose whole premise is that it is yours alone. Scarcity is the wrong
lever for her: the difficulty is already the fight.

## 6ab. The great spider

The second thing that cannot be done alone, and it cannot be done alone for
a **different reason** than the dragon.

```
great-spider  maxHp 300 · atk 48 · def 18 · maxHit 18 · every 3
              aggro 6 · mends 6 · respawn 36,000 (ten hours)
              drops: goo-staff, one kill in eight (§6bn)
```

The dragon asks *can you survive long enough*. This asks **are there enough
of you**, and it asks with arithmetic rather than danger. `mends` is
hitpoints the web returns each tick while the spider lives, applied before
anything else in the tick, so a citizen watches their damage being undone
rather than discovering afterwards that it was.

One maxed citizen in star gear puts out, measured: chain 5.74, sword 3.40,
dragonbow 3.70, mell 2.98, horn-bow 2.75, crossbow 2.31. Against six a tick:

```
spider hitpoints, ten ticks apart, quick-mells, everyone kept standing
1 citizen : 293 -> 300 -> 300 -> 293 -> 294 -> 296     never gains
2 citizens: 279 -> 288 -> 281 -> 283 -> 279 -> 269     grinding
3 citizens: 283 -> 291 -> 271 -> 249 -> 215 -> 183     winning
```

**No level, no gear and no patience substitutes for another person.** The
dragon can in principle be soloed by somebody good enough with enough broth.
This cannot be soloed by anybody, ever. Two is possible and absurd: a soft
wall rather than a hard one, which is better: nobody is told no, they are
shown the arithmetic.

It is deliberately **not very dangerous**. `atk 48` against a maxed defence
in forty armour lands about one swing in six, for up to eighteen, every
third tick. Somebody must hold it, but the fight is a sum and not a
gauntlet.

### 6ab-ii. The web knits faster while nobody is tangled in it

The spider sits on the one seat in the world that can be shot from ground it
can never reach. That does not break the promise above: a lone archer's best
sustained output is the dragonbow's 3.70 against a web of six, so one citizen
on a safe rock shoots for ever and the spider never dies. What it broke was
the sentence beside it. Two or three bows at range made the fight a pure sum,
and nobody held anything.

The web answers, rather than the arrows being refused. While no citizen stands
in reach of the spider, the web is undisturbed and knits at **four times** its
held rate, twenty-four a tick, which is seven dragonbows deep in a world that
contains one. The moment somebody steps into the four tiles beside it, the
rate is the six it always was and every number above holds unchanged.

Reach here is the **spider's**, not the citizen's. A dragonbow reaches nine,
so a rule written against the attacker's weapon would have counted an archer
safe-spotting as holding the thing they were avoiding. You are in the web
where the spider can bite you, and standing there is the risk the whole fight
is built on.

This is gated on the `mends` property and not on the spider's name, as the
burn rule is, so a beast a later founding gives a web is covered by the same
sentence.

### The web is the rule, made visible

A creature that silently heals is illegible: a citizen concludes their
weapon is broken. A spider does not heal: **the web mends it.** The healing
is a thing sitting in the world that you walk into and can see, thirty
strands thick at the middle and thinning outward, pulsing as it knits.

Six husks hang in it, which is how you know what this is before you meet it,
and a signpost twelve tiles south reads *the wood ends here · go back or go
together*.

### Where

The far north of the **Greenwood**, measured as the furthest walkable
ground from any town outside the Wilds: **215 tiles** from Cragfoot, against
the dragon's 166 from Norwick. A longer journey than the dragon's and a
different kind: long, but not lawless. The Greenwood's far end had no reason
to be visited at all.

## 6bn. The goo staff, and sealing

The great spider gave nothing. Three citizens, a two-hundred-and-fifteen
tile walk, ten hours between one killing and the next, and the reward was
that it stopped mending. The second thing in this world that cannot be done
alone had no drop at all.

```
goo-staff   off the great-spider, 8,192/65,536 -- one kill in eight, counted
            wield: magic 70 · two-handed · no alchemy cadence
            unpriced: no keeper buys it, no prayer keeps it
            verbs: unmake (moved here) · seal (new)
```

It is **not made**. No recipe mints it, no stall sells it, and no keeper
prices it -- so it is never bought, and because `prayerKeeps` considers only
priced goods it is **never kept at any prayer level**, exactly as the old
chain, a chart, a sigil and the dragonbow are never kept. Every goo staff in
the world came off a spider or off a body.

### The instrument moved, and why

`unmake` lived on the heartwood stave. The heartwood stave is the **alchemy
pace tool** -- two intervals against three, the whole reason to walk to
fletching ninety and spend two heartwood. So the fastest tool for the day's
work also carried the one verb that destroys another citizen's goods, and
every alchemy master was armed with it whether they wanted to be or not.
Nobody ever chose `unmake`; it arrived with the tool they were already
carrying.

The wand shows the shape this world already had for such a thing: a pure
verb item, worth six coins, with **no cadence at all**. That is the side of
the line `unmake` belongs on.

```
staff             alch every 3    no verb        fletched from a log
heartwood-staff   alch every 2    no verb        fletching 90, two heartwood
wand              alch every 4    mend, still    fletched from a log
goo-staff         alch every 4    seal, unmake   off the spider
```

The heartwood stave keeps its job entire. Two intervals against three is
what its four hundred and ninety-five gold was always for.

Seventy is the wield level because seventy is what the heartwood stave
asked. **Nobody lost their reach when the verb moved.** Anything higher
would have quietly gated a verb that was never gated, and the real gate on
this staff is not a level: it is three citizens and ten hours of the world.

### Sealing: for the dropper, never the caster

`seal {groundId}` spends a sigil, reaches five tiles -- the same five
`unmake` reaches, because these are two verbs of one staff and a citizen
should not have two distances to remember -- and reserves a pile on the
ground **for whoever put it there**. Not for the caster. The caster cannot
lift it, then or ever.

This is the whole safety of the spell, and it is not a fairness rule. It is
the automation rule (§8). Consider the version that reserves for the caster:

```
one seal, caster-reserve, a full pack of quick-stone on the ground
  income  28 x 20g  = 560g          cost  1 sigil = 60g of ore
  net per seal      = +500g         -- and the sigil is the only cost there is
```

A loop that returns nine times its own materials is a loop that expands: one
camper funds two, and the thing to optimise is standing where people die.
Sealing for the dropper earns **nothing at any rate**, in any configuration,
forever. There is no bot to write, so nobody writes one.

It also keeps magic what magic is. Every verb the skill has -- `anchor`
removes you from a fight, `mend` keeps somebody else standing, `still` stops
the violence, `unmake` destroys and pays the caster nothing -- and not one of
them pays. A spell that turned proximity to a killing into profit would be
the first.

### A vigil, not a timer

A seal holds while the caster **stands within five tiles, lives, and keeps
the staff in hand**. Walk away, unwield, or fall, and it lapses that
interval. While it holds the pile does not rot; when it lapses the ordinary
hundred intervals begin again from that moment.

A duration would have been easier and wrong. **Waiting out a clock is
patience, and patience is the one cost this constitution rejects** -- a bot
waits better than any person alive, so a timed seal is beaten by standing
still, which is the thing standing still must never beat. A vigil ends when
somebody *does* something.

It also puts the price where it belongs. A mage who intervenes in a killing
is standing in the Wilds, weaponless, holding an unpriced staff they can
never get back, in front of somebody who has just demonstrated they swing.
Kill the mage and the seal breaks -- and now there are two packs on the
ground instead of one.

**Once, ever.** A pile carries `sealSpent` from the interval it is sealed and
never loses it, so a lapsed pile cannot be sealed again -- not by the same
caster, and not by three mages taking turns, which would make a pack
immortal. The quick-dagger's `rootImmuneUntil` exists for the same reason.

**No dropper, no seal.** `by` is written when a citizen's goods reach the
ground -- dropped, spilled on death, burst out of a consignment -- and never
on a beast's spoil, because §6e says loot lies where it falls and a spider's
drop belongs to nobody. Sealing an ownerless pile would lock it for the
length of a vigil to no one's benefit, which is griefing with a sigil
attached.

### What answers it

`unmake`, off the same staff. A sealed pile can be destroyed, and then
nobody has it -- denial answering denial. This is deliberate and it is the
only counter, which means **the arms race over a pile is capped by the
spider** rather than by fletching ninety.

Note what sealing can never do: it cannot leave the dropper worse off. With
no seal the killer takes the pack; with seal-then-unmake nobody does. The
dropper's outcome is identical in both and the killer's is worse, so there
is no configuration in which casting it harms the person it was cast for.

### The arithmetic of how many

The supply, not the balance, is what makes this safe, and that is the right
place for the safety.

```
spider kills island-wide      ~2.4/day (10h respawn, three citizens, 215 tiles)
staffs entering the world      2.4 x 1/8 = 0.3/day
staffs leaving                 every death of a holder -- unpriced, never kept

equilibrium escorts on station        0.50          at 4 vigil-hours a day
escorts needed to cover 40 deaths/day 10
margin                                20x
```

At a drop of one in two the equilibrium is still under three. **The drop rate
is not the lever.** What moves the answer is how often a stationary
weaponless citizen dies in the Wilds: at 0.15 an hour the numbers above hold;
if escorting turns out to be safe -- 0.02 -- equilibrium rises to 4.7 and
coverage to nearly half, and the design is in trouble. That number is
measurable before founding and should be measured.

§6c's premise survives intact either way: **a pack dropped in the Wilds is
gone.** Coverage at equilibrium is a few per cent of deaths, and death
remains the deepest sink this world has.

### What this does not do

It does not slow anybody. A staff that stuck a citizen to the ground would
break the Flight Rule (§2b-i), which names the only three things that take
away consent to violence, and a fourth would be the largest change in this
document.

It does not touch the spider's `mends`. Suppressing them is the obvious use
for a spider's own drop and it is the wrong one: at four a tick two maxed
citizens clear it, and the spider exists to say that **no level, no gear and
no patience substitutes for another person.** This staff would have been the
thing that substitutes.

It does not reserve for the caster, in any circumstance, at any level, ever.

It does not create an escort rule. A mage paid for standing over somebody's
pack is paid the way §11g says a caravan guard will be: on the board,
afterward, in goods, arranged between two people who signed for it.

### What is still open

**One.** Whether the two verbs want different geometry. Both reach five
tiles, so a single misdirected input destroys what it meant to protect, and
the cost lands on a third party who never touched a button. Position is the
only confirmation this world can enforce -- a window that asks "are you
sure?" is a window that casts a tick slower than one that does not, and they
compete. Unmaking at one tile and sealing at five would make the destroying
verb require walking onto the pile. It was left at five for both because two
distances is a thing to remember wrong under pressure.

**Two.** Whether a stone should remember the vigils kept over it. Being the
pack somebody stood over is a small piece of history, and it costs a
bounded array.

## 6bo. Charcoal, and the fire that makes it

Firemaking was the one skill in this world that **made nothing**. Woodcutting
gives logs, mining gives ore, fishing gives fish; firemaking took logs and
gave light. It was a sink with a view.

```
char {nodeId}   at a BURNING watchfire, within reach
                10 ironbark -> 1 charcoal
                firemaking 60 · 220 xp · costs the fire 2 logs of burn
charcoal        priced 12, exactly as coal is: it IS coal at the anvil
```

### Why ironbark, and why not logs

Coal is gated, mining twenty, so charcoal must be gated too, or the whole
mid-tier smithing economy has a back door standing open at woodcutting one.
Ironbark is the answer for three reasons and not only the obvious one:

- It is the wood **whose entire job is the watchfire** (§6bc). Charring
  happens at a watchfire, so the wood that belongs there is the wood that
  chars.
- It burns three logs' worth to one. A wood that lasts is a wood that can be
  reduced rather than merely consumed.
- Woodcutting **forty-five** against coal's mining twenty. A substitute
  should cost *more* than the thing it substitutes for, always, or it is not
  a substitute: it is a replacement, and the coal seam stops mattering.

### It is not cheaper. It is closer.

Ten ironbark is ninety gold of wood for a good priced at twelve. Nobody will
ever char for profit and the arithmetic is not shy about it.

What charcoal buys is **geography**, which is the only currency this world has
ever really traded in. A smith standing in a forest with no seam within an
hour's walk can now make steel out of what is around them, slowly and badly,
instead of walking. That is the same bargain alchemy strikes: *what a citizen
buys with the difference is not having to walk*, and it is the reason the
ratio is allowed to be brutal.

### It costs the fire, which is the point

Charring takes two logs' worth of burn out of the watchfire it is done at.

Below firemaking eighty a citizen **cannot keep a watchfire** (§6bd), and
charring opens at sixty. So for twenty levels the only way to char is at
**somebody else's fire, spending fuel somebody else carried**. The keeper
earns nothing for it and cannot refuse it.

That is deliberate and it is the whole social shape of the thing: the
watchfire was already the one public work in the world, a thing you light
where others can see it. Now it is a place people come *to*, with wood, to ask
something of a fire they did not build. What passes between them is not in
this document.

### One substitution, in one place

`charcoal` is not a new ingredient in twelve recipes. It is a single
substitution in the one place recipes are read, so no recipe learned a second
name for the same fire, and a founding that removes charcoal removes one line.

Mined coal is spent **before** made charcoal in any pack holding both: the
same order `consumeLogs` spends ordinary logs before heartwood. What was
cheaper to come by goes in first.

## 6bp. The dedication stones

**Three stones on the island, each bearing one name, and the name is bought.**

```
dedicate {nodeId, pay}   at the stone, with a claimed name
price = floor + floor x count / stepDen      (100,000 · +10% of floor each)
the coin is DESTROYED · no refund to the displaced · the stone remembers 3
it grants NOTHING
```

They stand at the Ring, at the monastery, and on Shrine Isle: the three places
on this island whose business already is remembering, where Oberon's teaching
is cut into rock, where the dead are kept, and across water where almost
nobody goes.

### The only pure sink in the world

Gold enters at twelve an interval from six store purses and leaves through
keepers. Everything a citizen can spend on buys a *capability*: an axe, a
plate, a chart, a sigil. This buys a name on a rock. It cannot be worn,
carried, sold, or lost in the Wilds. It confers no level, no reach, no
standing, no speed.

That is not a limitation of the design, it is the design. A world needs
somewhere for a fortune to *go* that does not make the fortunate stronger, or
wealth compounds into power and the arithmetic of every other rule shifts
under it. This is a place to put money where the only thing it buys is that
everyone can see you put it there.

### Why the step is arithmetic

Each name pays a tenth of the **floor** more than the count before it. Not a
tenth more than the last name: that distinction is the entire section.

```
name      1       10       50        100       1,000
arith  100,000  200,000  600,000  1,100,000  10,100,000
geom   100,000  235,795  10.7 M    1.25 B     unreachable
```

A geometric ratchet compounds past what anybody will ever gather. **The
arithmetic figure this paragraph used to reason from was wrong**, and the way
it was wrong is worth recording, because the conclusion survived it and the
next person to revisit this will want to know that.

It said the island mints twelve gold an interval, from ten keepers recovering
two apiece. That accrual had already been removed from the engine when the
sentence was written, and the keepers are now out of the goods trade entirely
(§6l). The real mint is `alch` (§6dc): flat four a cast, roughly 2,200 coin a
citizen-hour at the foot of the ladder, and, this is the part that matters,
**it scales with population**, where the keeper's did not. A busy island mints
more than a quiet one, by design, because a world meant to outlive its author
cannot have a money supply fixed at founding.

Under the real numbers the geometric stone's hundredth name (1.25 B) is on the
order of a year of a populated island rather than literally unreachable. So it
would not freeze forever; it would freeze slowly, which is worse, because
nobody can see it happening. Arithmetic is still the right choice, and now for
a reason that holds under a mint nobody can predict: it grows without ever
compounding, so it tracks a rising money supply instead of racing it.

Arithmetic grows and never outruns. The tenth name pays double the first, the
hundredth eleven times, the thousandth a hundred and one times, and it never
approaches `MAX_QTY`, so the representational ceiling §4b worries about is
never reached. **The stone stays winnable for as long as the world lasts.**

### No refunds, and why that is the load-bearing rule

When a name is displaced, the gold that put it there is **already gone**. It
was destroyed at the moment it was paid.

Refunding the displaced holder would turn the stone into a savings account:
pay in, get outbid, get it back, and the sink would evaporate entirely while
looking exactly the same. Burning it means every overwrite destroys more than
the last, so the sink **scales with the world's wealth** instead of with a
founding constant that goes stale in a year.

Being displaced buys you the thing you actually paid for: the interval during
which the island's most expensive name was yours.

### What the stone remembers

The current name, what it cost, and **the last three it bore**. Bounded, so a
stone that changes hands four hundred times is the same few bytes as one that
changed hands twice.

The three are there because being the name somebody paid a fortune to erase is
its own kind of fame, and a monument that keeps no history is only an
advertisement.

### The small rules, and their reasons

- **A bid names its own ceiling.** `pay` is what the citizen signed for; the
  world charges the current price and never more. Two citizens may bid on one
  stone in one interval, and the loser must not be charged for a name they did
  not get, so a bid whose price has risen past its ceiling is refused whole
  and spends nothing. The gate is re-checked at resolution rather than trusted
  from validation, because those two look at the world an interval apart.
- **You cannot outbid yourself.** Otherwise the wealthy could ratchet a stone
  out of everyone else's reach by bidding against themselves, which is a real
  strategy, but it should cost a rival's gold rather than a loop.
- **A citizen must have claimed a name.** A stone bears what somebody is
  called; an unnamed citizen has nothing to cut.
- **The island is told**, by name, by price, by stone, and it says who it bore
  before. This is the one announcement in the world about somebody spending
  money, and it should be.

## 6bq. The spilled cart

When a hauler falls, the consignment no longer bursts into twelve piles
on one tile. It becomes **a cart standing in the road**.

```
cart          a node, walkable, ~600 intervals
unload {nodeId}   one slot per interval, dearest first, to whoever is there
              empty carts are not scenery: the last slot taken removes it
```

### What was wrong with a heap

§11i left this open, and the reason it was open is that a heap of twelve
is three bad things at once. It is the largest pile `worthRank` will ever be
asked to sort. It rots on the hundred-interval ground clock, so a caravan lost
a country from anywhere is simply gone before anyone could be told. And it is
a **race**: everything is takeable in the same interval, so the winner is
whoever clicks fastest, which is a contest between windows rather than between
citizens.

A cart answers all three by being a place instead of a pile. It gives up one
slot an interval to whoever is standing at it, so a caravan comes apart at the
speed of the people taking it. It stands for ten minutes, which is long enough
that somebody can be sent for. And it has an order: dearest first, the same
order `worthRank` gives a window for a heap, so nobody needs a faster client
to get the plate.

### A spill is now an event

This is the part worth the rule. A hauler killed on the north road used to
produce a puddle that evaporated in sixty seconds. Now it produces a thing
standing in the road with somebody's cargo on it, for ten minutes, that anyone
walking past will see and that the owner can come back to and find
half-emptied by strangers.

The world gains a small ruin that people can arrive at. §11h's argument for
hauling was that the road should be worth watching; a cart is what makes a
robbery leave a mark on it.

### What a cart is not

It is **not ground**, so a seal (§6bn) does not reach it and neither does an
unmaking. That is a real consequence of the change and it is accepted: a
consignment was committed to the road (§11d), and the road is not a place
where anything is reserved for anybody.

It never blocks. Carts are walkable-built like a brewpot or a watchfire:
a cart is a thing that spills on roads, and a road-blocking node would be the
first thing anybody weaponised.

The hauler's own pack still spills as ordinary ground, on the ordinary clock.
Only what was **consigned** becomes a cart, which keeps §11d's separation
exactly where it was: what a citizen carried is theirs and dies with them;
what the container held was committed to the road and belongs to it.

## 6bw. The armour ladder: shell, and the two refusals

```
shell-helm    def 15 · armour 10 · smithing 22 · 2 crab-shell, 1 iron · 26g
shell-plate   def 15 · armour 15 · smithing 26 · 4 crab-shell, 2 iron · 68g
great-helm    def 70 · armour 12 · smithing 70 · 6 quick-ingot, 2 brimstone
great-plate   def 70 · armour 18 · smithing 70 · 12 quick-ingot, 3 brimstone
```

### What the table looked like when somebody counted it

```
   1   iron-shield              (iron helm and plate: NO requirement at all)
  30   steel-shield
  32   steel-helm
  38   steel-plate
  40   king-shroud
  45   quick-helm, gold-helm, gold-legs
  48   quick-shield
  50   quick-plate, gold-plate
       ...and then forty-nine levels of nothing
```

Thirty-one levels at the bottom with nothing to want, eighteen levels in the
middle carrying the entire skill, and forty-nine at the top with nothing at
all, the longest dead band left in the world once the arms were fixed. Half
of defence was spent earning a number that unlocked nothing.

### Shell, out of a thing that had no use

The shore-crab drops `crab-shell`, and §6z said plainly that it is worth money
and nothing else, that not every drop needs to be an input. **That section is
amended here, and it should be read as a change of mind rather than an
oversight.** The argument was right in general and wrong in this one case: the
hole in the armour ladder sits exactly where a new citizen is fighting crabs,
and shell is what armour was made of before anybody could smelt.

Wool keeps §6z's original point. It is still worth money and nothing else, and
that is still fine.

Shell is banded on with iron: the shell is the armour, the iron is what holds
it there, so it is a recipe rather than a purchase, and the crab becomes an
early fight worth having rather than a thing that happens to you on a beach.

### The two refusals

The mastery pair does **not** soak better than steel. Each piece spends itself
to say no, once, to the worst thing in its category, and is then gone:

- **the plate refuses death**, a blow that would put you at nothing leaves you
  at one instead, and it shatters
- **the helm refuses being held**, the next root that would take your feet
  does not, and it splits

Death for the body, the loss of your own control for the head. Those are the
two things §2b-i already says this constitution cares most about, which is why
they are the two things a master's armour can refuse.

Keeping both off the damage ladder is the whole trick. Neither piece is *more
armour*, so neither starts an arms race with the great arms that answer
armour: §6bt gave attack a way through a shield, and if defence had answered
with a bigger number the two would simply climb past each other forever.

**A helm never refuses a stilling.** A root is a weapon's grip and may be
broken by better gear. A stilling is a **truce**, and §6k built the whole of
magic on it. Armour that let a master ignore a peace would undo the one
capstone in this world that exists to stop a fight rather than win one.

### Steel's numbers, deliberately

Great plate soaks eighteen where star plate soaks twenty-four.

A piece that soaked best *and* saved your life would be worn every day and
break every day, and quickmetal armour would be retired the afternoon it
appeared. At eighteen it is what you put on for a fight you think you might
lose, and star plate stays what you wear the rest of the time. The same
reasoning kept gambits off the great arms.

It also gives the top of this game its **first consumable**. Everything else a
master owns is permanent; these spend themselves, so they are a sink that
scales with how often people actually fight rather than with how long they
have played. That is the second such sink in the world, and the dedication
stone (§6bp) is the first.

## 6bw-ii. A citizen who was whole when the interval began is not dead when it ends

**THE CASE.** Three horn-bow archers stand in the Wilds with their arms set.
A flurry is three blows of eight, flesh is a flat sixty-four, and every one of
them lands in the SAME interval. The target goes from whole to nothing inside
one tick of the world, having had no interval in which to eat, to speak, to
cast the stilling, or to take a single step. §6bq repealed the recall, so
there is no answer to this anywhere in the world.

**A COORDINATED KILL IS NOT THE PROBLEM AND MUST NOT BE FIXED.** Three
citizens agreeing to meet in the Wilds and open together is this world
working: it costs them the walk, the muster and three spent arms, and it
should be devastating. What is wrong is that the person it happens to never
gets a turn.

**SO IT IS NOT A TELEGRAPH.** Making a set arm visible was the first answer
and it is the wrong one. A warning only helps somebody who has an interval to
act in, and the whole of the fault is that they have none: seeing it coming
would tell them they were about to die without letting them do anything about
it. A telegraph also costs the gambit its reason to exist, since its whole
value is choosing the moment, and it would have to be paid for out of the
cost it already carries. What the victim is owed is not information. It is the
world's atom of agency, which is ONE INTERVAL.

**THE RULE.** A citizen who began the interval above half their flesh cannot
end it dead. The blow that would take them to nothing leaves them at one
instead, and the world says so.

**MEASURED FROM THE START OF THE INTERVAL, NOT FROM THE BLOW.** The first
draft read "a blow cannot take a citizen from above half to nothing", which
fails the exact case it was written for. The first arrow takes you to forty,
the second to sixteen, and the third lands on somebody who is below half and
kills them: every blow after the first is a blow against a wounded citizen.
The question has to be asked of the INTERVAL, so `hurtTick` and `hurtFrom`
remember the health at the top of it. Both are state, in the hash, bounded and
validated like everything else here.

**IT DOES NOT TREAD ON THE PLATE.** §6bw gives the great-plate a save from
death at ANY health, once, and shatters it doing so. That is strictly more
than this rule, which only holds for somebody who began the interval above
half, so the plate keeps its own job and becomes the thing it should always
have been: the insurance for when you are ALREADY hurt. It is asked SECOND, so
a plate is never spent on a death this rule would have held anyway.

**AND IT IS HELD ONCE, NOT HELD FOR EVER.** Without a leash this rule has a
hole big enough to drive a war through, and it is not the obvious one. The
worry is a ball of menders out-healing the damage. The arithmetic says
something worse. Without the rule, keeping a tank alive costs healing in
proportion to what is coming at them: seventy-two damage an interval wants
four menders, two hundred and forty wants twelve. With it, all anybody has to
do is put them back above half before the next interval, which is thirty-two
whatever is being thrown, so **two menders hold a tank against any number of
archers, for ever.** The cost of defending stopped scaling with the attack.

"The archers could just attack another target" is the right instinct and it is
not enough: a cell of three that cannot be killed does not have to care who is
being shot at.

So the grace is a thing that HAPPENS to a citizen rather than a property they
have. `GRACE_EVERY` is a hundred and fifty intervals, which is the stilling's
own leash and deliberately so: stopping a fight outright and walking out of
one that should have killed you are the same size of favour, and neither
should be available twice in the same engagement.

**IT CANNOT BE USED TO LIVE FOREVER**, and the arithmetic is the reason rather
than a special case:

- At one, a citizen is far below half, so the next interval kills them. It
  cannot chain.
- Nobody can be healed back above half between volleys. A mend returns twenty
  on a twenty-five interval leash, which from one leaves you at twenty-one and
  still under the line. Food is a RATE and not a burst (§6m), so it cannot
  jump anybody either.
- A citizen already below half is not held at all, which is most of a fight.
- And it is held once in a hundred and fifty intervals, so no amount of
  healing between volleys buys a second one.

**IT BARELY TOUCHES A DUEL.** It only fires when the damage landing in one
interval meets or passes the health somebody started that interval with, and
they started it above half: a single killing blow out of good health. Between
two citizens that is rare, and not one combat test in the suite changed when
this went in.

**AND A BEAST CANNOT DO IT EITHER.** The dragon is the reason this matters
rather than an exception to it: it is the one thing in the world that kills a
citizen in full star gear, and it goes on doing exactly that, in two intervals
instead of one, with a breath in between.


## 6bx. What a body leaves behind

**Worn gear now spills when a citizen kills you.** It did not before: the
spill loop walked `q.inventory` and then nulled `q.equipment` wholesale, so a
citizen killed in full star gear destroyed roughly two thousand gold of armour
that nobody could pick up. The killer took the pack, and the plate simply
ceased to exist.

That was a bug and the engine says so in three places. Prayer already weighs
the equipment slots (§6bz), so worn things were plainly meant to be ordinary
property. The dragonbow's own comment claims it "spills to the ground when
they fall in PvP": true only if it was carried rather than held. And §6c's
argument was always about risk **passing to the killer**, not about
destruction: what makes the Wilds dangerous is that somebody else ends up with
your things.

Kept gear is not duplicated: what a mourner's prayer carries through is
matched off before the spill, exactly as it is for the pack.

### And a beast still destroys everything

This is deliberate and it stays. Death to a mob annihilates pack and armour
alike, anywhere in the world, and only prayer holds anything back.

**A robbery has a beneficiary; an accident does not.** That distinction is
worth more than consistency here, for three reasons:

- **Gear must leave the world faster than it enters.** Death by beast is the
  only large equipment sink this world has. If everything spilled everywhere,
  every plate ever forged would circulate for as long as the founding lasts,
  and a decade-old world drowns in quickmetal.
- **Safe country has no contest.** Loot on the ground where nobody may fight
  for it is a race decided by whose window clicks faster: precisely the fault
  §6bq built the cart to avoid. A citizen killed by a wolf outside a town
  should not have their pack become a footrace among bystanders.
- **It keeps the Wilds meaningful.** Out there both things can happen to you,
  and only one of them makes somebody else rich.

The consequence is worth naming plainly: with worn gear spilling, killing a
citizen is now substantially more profitable than it was, because the best
things anybody owns are usually being worn rather than carried. That is a
balance change and not only a repair.

## 7.3a. Banking is not the Wilds

```
deposit {slot}     the WHOLE slot, stack and all, in one interval
deposit_all {}     every slot the vault will take, in one deed
withdraw {item, qty}   as many as asked, as banked, and as fit -- least wins
```

A deposit used to move **one unit** an interval. A stack of twenty-five arrows
was twenty-five intervals standing at a counter, and a full pack was minutes.

### The rate limit was pricing a risk that is not there

The justification is written into `alch` and it is a good one:

> a citizen may submit one input per interval, so a full pack is twenty-odd
> intervals of standing still in the open… standing still in dangerous country
> is a real thing to choose.

Exactly right, **about the Wilds**. Out there the rate limit prices exposure,
and the choice between carrying it out and standing to convert is a real one.

A vault is in a town. Nothing may strike you, nothing may be taken, and no
decision is on offer. The twenty-five intervals bought no risk and no choice,
only waiting. §8 says patience is never the tax, and a script does not mind
twenty-five clicks, so the entire cost fell on the person and none of it on
the thing §8 exists to worry about. Alchemy keeps its rate, because alchemy
keeps its danger.

### One input is about equivocation, not about volume

§2287 gives a citizen one input per interval and discards the bundle if they
send two. That rule exists so nobody signs two different futures for the same
tick. It says nothing about how much a single deed may move, and every other
resolver in this engine moves as much as its rule describes.

`deposit_all` is therefore one input like any other. What it does not do is
override the vault's refusals: **the dragonbow and the wayfarer's hood stay in
your hands** (§6w, §6ax), and a hauler is refused outright (§11d).

Those refusals used to live in two different functions, the bow in the gate,
the hood in the resolver, so `mayDo` and `apply` disagreed about what a
deposit would do, and a hood deposit was accepted, recorded as a deed, and did
nothing. They are one predicate now, `vaultRefuses`, and every caller asks it.

### Withdrawal, and a breaking change

Withdrawing handed back one unit into one free slot, so twenty-five arrows
cost twenty-five intervals **and twenty-five slots**: they did not stack on
the way out of a vault the way they stack on the way in.

`withdraw` now names a quantity and takes the least of what was asked, what is
banked, and what will fit. **This changes the input shape**, and there is no
optional-field support in the shape table: an old `withdraw` without `qty` is
refused rather than defaulted. Any client sending raw inputs must add the
field. The SDK defaults it to one so ordinary callers are unaffected.

Nothing was done to make a vault easier to REACH. (It was one map per
citizen at any vault node when this was written; each counter keeps its own
shelf now, so goods come out where they went in.) What changed is only how long you stand at
the counter once you are there.

## 6af. The gambit blow

**v8:** §65d governs: a gambit may be aimed at any beast, and the arm after one is `tick + max(1, rec - every)` (`now`: `tick + max(1, rec - 1)`), always beyond a swing. The weapons and shapes are in the engine's WEAPONS table; the three listed below are history. The crossbow, the handgonne and the two cheaper daggers have one too (§65d).

Three weapons can strike off the rhythm. Each does **one thing you can say in
a sentence**:

```
quick-dagger   'twice'   two blows land in one tick
quick-mell     'now'     it swings whatever your arm says
horn-bow      'true'    the shot cannot miss
```

**The cost is the arm.** A gambit spends this cycle and the next
(`lastSwing = tick + every`). There is no second resource, no charge bar and
no cooldown of its own: the arm is the cooldown, and it is a decision rather
than a button.

**`'now'` interrupts your own rhythm ONCE.** It may be used while the arm is
merely recovering from an ordinary swing, but never while the arm is already
spent *into the future* by a gambit. Without that second clause the mell
could gambit every tick forever: seven to seventeen damage a tick against a
normal three, and the neutrality this whole design rests on did not hold for
it. With it, chaining mell gambits yields about 2.25 a tick against 3.00 for
simply attacking: still a choice about the moment, never a rotation.

**It does not touch the tick.** A gambit resolves inside the tick that
carries it, the tick advances by exactly one, and replaying the same state and
input gives the same state hash. `lastSwing` may sit in the future; it is an
ordinary bounded integer field and always was. Two identical gambits
submitted in one tick do not double: the one-input-per-key-per-tick rule
already refuses them.

### Why it needs no rule confining it to PvP

The cost makes it damage-neutral over the exchange:

```
weapon        normal/tick   after a gambit
quick-mell          3.00          3.00
quick-sword         3.75          3.75

horn-bow, target defence 99   normal over 4 ticks 6.50 · gambit 6.50
horn-bow, target defence 50   normal over 4 ticks 12.22 · gambit 6.50
```

Against four hundred and twenty points of dragon it buys nothing at all.
Against a citizen at fifteen hitpoints it ends the fight, because they do not
get a later. A shot that cannot miss is neutral against an even opponent and
**worse** against a weak one: it buys certainty, not damage.

So the mechanic selects its own domain. A rule saying *gambits do not work
on beasts* would have had no reason behind it except that the bosses were
already tuned, and one arbitrary rule teaches a world to expect more of them.

### It does not stack with the root

The quick-dagger's root (§6v) fires on a **normal** landed hit and nothing
else. The gambit is an alternative to it, not an addition: two blows now, or
one blow that may pin them for three ticks on a hundred-and-twenty-tick
cooldown. Both are the dagger being a dagger.

### And the world must show it

A gambit resolves off the rhythm and produces damage, so without a mark of
its own it is indistinguishable from an ordinary hit: the same illegibility
as the dragon's undrawn fire (§6w) and a swing that missed (§6aa).

## 6ae. Quickmetal is a late thing

```
             wield          forge
quick-sword   attack 50      smithing 45, magic 25
quick-mell    attack 55      smithing 52, magic 30
quick-flail   attack 55      smithing 50, magic 29
quick-helm    defence 45     smithing 40, magic 20
quick-plate   defence 50     smithing 50, magic 30
```

The two halves must agree. Before this, quick-plate was forgeable at smithing
30 and wearable at defence 50, so a citizen could fill a vault with gear they
could not put on. **A tier is one wall, not two at different heights.**

**Quickmetal turns fire.** The dragon's breath ignores armour the way a flail
does, except quickmetal, which halves it:

```
60 ticks in the fire, four tiles out
  bare            48 damage
  full BRONZE     48 damage
  full STARMETAL  36 damage
```

That is what makes the second tier a tier. Star is only 15-20% better than
bronze by the numbers, so a harder gate alone would have meant working harder
for a thing barely better; the property is the reason to reach fifty.

**The flail is quickmetal only.** `pierces` ignores an entire defensive
system, and on a starter weapon it meant a level-ten citizen with two ore
beat a quick-clad opponent more efficiently than a quick-sword does.

**`quick-rock` teaches 40**, against ordinary rock's 35. It taught 30: the
rarer stone taught less than a common one.

There is **no mining gate**, and there is none anywhere in this world.
Everything is a success *rate*, which is the same *standing is time* thesis:
nothing is forbidden, some things are slow.

## 6ag. The sheep

The Downs is twenty-two thousand tiles carrying **twenty-eight living
things**: twelve per ten thousand, against the Fens' sixty-one, and it
holds a locale named **the Sheepfolds**. The map had been promising sheep
since the fourth founding and the world never put any there.

```
sheep  maxHp 40 · atk 2 · def 8 · maxHit 1 · every 4 · respawn 120
       harmless · NO aggro · drops wool, sometimes a second
```

**No `aggro` at all**, which is what separates this from the crab. A crab
keeps its aggro deliberately, so it walks to you and you gather three at
once. A sheep that walked at you would not be a sheep. With no aggro it
never starts anything; `harmless` means that if *you* start it, it swings,
never lands, and teaches no defence for it.

The forty hitpoints are the balance, not decoration. Safe country plus a
quick kill is a training dummy, and standing here is paid for in time: a
five-hitpoint sheep in the safest country on the island would be the
cheapest attack experience in the world. Forty at defence eight is about a
minute's work. It is the same reason the crab is ninety.

**Wool is worth money and nothing else.** (`crab-shell` was the other
example here until §6bw made it armour; wool alone carries the point now.) Not
every drop has to be an input to something. Clothing was considered and
rejected: armour in this world only soaks and never penalises ranged, so an
archer's tunic would be a quick-plate that soaks less, and giving it a niche
would mean nerfing every archer who already earned their gear.

Forty sheep, in flocks, with one flock seated in the Folds themselves, a
named place should hold the thing it is named for rather than hope the
hashed clumps land on it. That takes the Downs to about thirty per ten
thousand: below the Crags at thirty-five, well below the Fens. The emptiest
country stops being empty without becoming busy.

## 6z. The shore-crab

Eastmere had **nothing alive within forty-five tiles**: the emptiest named
place on the island, and a port, which is where people arrive.

```
shore-crab  maxHp 90 · atk 8 · def 14 · maxHit 2 · every 3 · respawn 90
            aggro 4 · harmless · drops crab-shell, sometimes a raw fish
```

A crab rather than anything more exotic because Eastmere is a cold harbour on
downland, and an animal should belong to its place rather than be imported
into it.

What it is FOR is **training**: a great deal of shell and very little malice.
**It cannot hurt anybody** (§6z, v0.81). It swings and never lands, which
makes Eastmere the one place you can learn to fight without gambling an
hour's gathering on it. It keeps its aggro, so a few will come to you at
once, and it takes a long time to open. Measured with a bronze sword:

| level | damage taken | attack xp | defence xp |
|---|---|---|---|
| 1 | **0** | 488 | **0** |

And it teaches **no defence**, which is the same rule the archer lives under
(§6j): defence is paid for in risk and only in risk. Something that cannot
hurt you cannot teach you to be hurt. Attack and hitpoints, honestly earned. **Mobs do not hunt in settled country** (§6aa): a citizen can
stand beside a crab for eighty ticks and take nothing, so nobody is killed
by one who did not choose to open it.

They are placed **on the shore only**, thickest near the town and thinning
along the coast. A crab inland is a crab somebody carried.

## 2n. The engine is part of the constitution

`rulesHash` binds `SPEC.md`, which is prose **about** the rules. This binds
the rules.

A genesis MAY carry `engineHash`. Where it does, a node whose own engine
hashes differently MUST refuse the world: it is not the same world, it only
looks like one until somebody exercises the difference.

### Why this is not optional in spirit

Two nodes running different engines are running different worlds whatever
else they agree on. Refusing to check does not prevent that fork: it delays
the discovery from the handshake to whenever somebody happens to hit the
divergence, which is the worst possible moment, because by then both sides
have a history they believe in.

Measured, on the day this was added: the same signed input, one tick, gave
smithing experience of 40 on one build and `NaN` on another, while both
agreed on `rulesHash`, `genesisSeed`, `geographyHash` and every other check
they made.

And "it is only an optimisation" is a claim nobody verifies. The only way to
establish that a change preserves behaviour is to compare state hashes across
it, which is precisely the mechanism being waived.

**The cost, stated plainly: after founding, an engine bug is a world bug,
permanently.** That is the deal `SPEC.md` already makes; this stops the
implementation from quietly exempting itself. It means an audit must be clean
BEFORE a founding, not after.

### Normalisation

The hash is taken over a normalised form, not the raw file:

1. remove block comments (`/* … */`)
2. remove from `//` to end of line, **wherever it appears**
3. collapse every run of whitespace to a single space
4. trim

Step 2 is wrong as a parser: it strips inside string literals too, and
correct as a hash. The normalised text is never executed, only hashed, so the
only property required is that every node computing it over the same bytes
arrives at the same answer.

Hashing the raw file instead would mean **a typo fixed in a comment forks the
world**. That is absurd enough that people would work around it, and a
worked-around rule is worse than no rule at all. Documentation must be free
to improve; the rules must not.

```
a trailing comment edit    same hash
a whole-line comment edit  same hash
extra blank lines          same hash
a rule change              DIFFERENT
a threshold change         DIFFERENT
```

## 2m. The fifth founding

New foundings use `interval-expanse-v5`. It keeps **every acre of v4's land**:
the lobed countries, the capes, the Barrow the roads bend around, the four
named crossings, the shire against its frontier, and changes only how much
furniture stands on it.

The diagnosis v4 was written to cure was right: *you walk past nothing.* The
cure overshot. At 966 landmarks over 214,000 land tiles, nothing on the
island was ever further than 54 tiles from one, and **a landmark is a
landmark by contrast.** When none of them is ever far, none of them is an
event.

Three changes and no others:

1. **The floors are halved.** Every country's furniture floor is cut to about
   half, and the spread between the richest and the barest is widened rather
   than kept.
2. **Furniture follows the roads.** A clump may seat itself where a road is
   near; further off it needs a hash to agree, and further still it almost
   never does. Things are where people go.
3. **The quiet quarters.** Six hashed tracts of backcountry, seeded only
   where no road comes within forty tiles, refuse furniture outright. That is
   how the island gets somewhere genuinely bare: on purpose and by name,
   not as an accident of the fill.

Measured against v4, same method, same seed:

```
             landmarks   median   p90   p99   max   spread(sd)
v4                 966        9    20    36    54          7.4
v5                 552       13    30    48    60         10.6

             landmarks within 5 of a road   land within 5 of a road
v4                              22%                       13%
v5                              31%                       13%
```

**A fourth, smaller change.** v4 set a companion stone at a FIXED offset
beside a cairn, a bone pile and a charcoal clamp, which left 82 pairs at
exactly (-1,-1) and 63 at (+1,+1). The island was statistically detectable as
generated: invisible to any citizen, obvious to a nearest-neighbour
histogram. Companions are now optional and their offset is hashed.

Determinism is v4's, unchanged: `+ - * /` and `sqrt`, comparisons, hashed
control points, smoothstep. No transcendentals.

## 9g. Two additions to the vocabulary

### A keeper bears a name

`keeper` nodes carry a `name` of one to thirty-two characters, and no other
node type may.

The name was always hashed out of a keeper's place and trade, but it lived
in a FUNCTION each window called for itself, never in the state. A window
that did not know the trick showed "the keeper", and once the towns were
hand-drawn the ids stopped matching the trick at all: forty-five keepers on
the island and not one of them named anywhere but in a guess. A name is part
of who stands there, so it belongs in the world, where the hash covers it
and every window reads the same person.

### The eighteen nouns

`LANDMARK_KINDS` gained eighteen entries:

```
table · bed · shelf · barrel · crate          things inside a room
stump · charcoal-clamp · log-pile             the wood, worked
spoil-heap · cut-face                         the quarry
bone-pile · crude-hearth                      what the Wilds leaves
gibbet · cart · haystack · hurdle             the road and the farm
eel-rack · sunken-wall                        the fen
```

Seventy per cent of everything a citizen walked past was a wall, a tree or a
rock: the island was dense and monotonous, four to six different things
within twenty tiles wherever you stood. The answer was not more trees; it
was more kinds.

They are landmark KINDS and not node types deliberately. No verb in the
constitution reaches a landmark: it cannot be worked, fought, lit or
consumed, so a new kind adds **vocabulary** to the world without adding a
**rule** to it. That is the safe way to enrich a world that freezes on
founding.

## 11. Hauling, which is paid in wayfaring

Its verb is `consign`; its XP is paid in **weight over distance** and it is
paid into **wayfaring**, which is one of the nine trades and not a trade of its
own. (This section was written as "the eighteenth skill", which was true of a
world that had eighteen; §5m left nine.) Like mourning, exploration and
brewing it grants no power at all: the level is the achievement, and a hauler
at ninety-nine swings no harder than one at one.

What it adds to the world is not a reward. It is a **reason to be on the road
carrying something worth taking**, and a rule that says who may take it.

### 11a. The consignment

`player.consignment` is null, or:

```
{ from, route, leg, items }
```

`from` is the tag of the town where it was sealed. `route` is an ordered list
of one to three town tags, drawn at consign and never redrawn. `leg` counts
how many of them have been reached. `items` is the cargo: an array of at most
`INV_SLOTS` slots, holding `{item, qty}` or null, exactly as the pack does.

It is **a second container, not more pockets**. The pack is still twelve
and is untouched by any of this. A citizen carrying a consignment carries two
sets of goods under two different laws, and the difference between them is the
whole design:

**Nothing in a consignment may enter the vault.** Not by `deposit`, not by any
other verb, not ever. The vault was one map per citizen reachable
at any `vault` node in the world (each counter keeps its own shelf now, §6g),
which made it a teleport for goods exactly as `recall` is a teleport for the body. Every earlier draft of this
section failed on that one fact: as long as the cargo could be banked at one
end and withdrawn at the other, no rule could make the walk mandatory, and
without a mandatory walk there is nothing on the road to rob. The container is
the answer, and it is the only answer that worked.

Goods enter it exactly one way: `consign`, standing beside a store. The
dragonbow is refused, because the dragon must always be able to take it back. Goods
leave it exactly two ways: **sold at a store in the route's last town**, or
**spilled where the bearer falls**.

### 11b. `consign`, `release`, `deliver`

`consign` and `release` are valid only beside a `store` node, which is the entire discipline.
Stores stand inside walled towns, so a citizen may take up a consignment or
put one down only somewhere safe. On the road, between the gates, the choice
has already been made and cannot be unmade.

`consign → {slots}` is valid when the citizen bears no consignment, stands
beside a store, and names at least one occupied slot. The named slots move
from the pack into the container. Then the route is drawn.

`release` is valid when the citizen bears a consignment and stands beside a
store, and returns the cargo to the pack, as many slots as will fit. What does
not fit stays in the container and the consignment stands. A citizen is never
made to destroy their own cargo to put it down.

`deliver → {slot}` sells one slot of the container, and is valid only beside a
store in the route's LAST town. It is a separate verb from `sell` rather than a
flag on it, because a container is not a pack and the two must never be
addressable by the same index: `sell {3}` and `deliver {3}` name different
goods, and a world where they could be confused would sell the wrong thing.

**An empty consignment lifts itself.** The moment the last slot empties, by
sale, by spill, by release, the container is null. This is not tidiness. A
citizen bearing an empty consignment would be attack-capable at no cost
whatsoever (§11d), and the entire honesty of this section rests on nobody
being able to become dangerous without also becoming worth robbing.

### 11c. The route is drawn, not chosen

```
route = draw( H(beacon(T) || playerId || "route"), towns \ {from} )
```

One, two or three towns, ordered, the origin excluded, by the drawing of lots
(§7 v0.38) exactly as survey markers are placed. The citizen does not pick
where they are going. Progress advances by standing beside the store of
`route[leg]`; at the last of them, and only there, the cargo may be sold.

**Why drawn and not chosen.** A citizen who picks their own destination picks
the nearest one, forever. On the fifth expanse's geometry the shortest pair of
stores is seventy-four tiles apart and the longest four hundred and forty, so
a free choice collapses the entire profession into a forty-four-second shuttle
between Anchor and Oxenford, which is neither a journey nor a risk. Drawn
routes span seventy-four to twelve hundred tiles, median five hundred and
seventy-five: three-quarters of an hour of walking at the far end.

**Re-consigning redraws, and that is left alone deliberately.** A citizen may
`release` and `consign` again and take a different route, and there is no fee,
no cooldown and no lock. It is not worth their time: because XP is linear in
distance and so is the walking, the rate is nearly flat across the whole
distribution, 0.97× at the first quartile, 1.03× at the longest hundredth.
The only spread comes from the fixed thirty intervals spent in town, and it
points the wrong way for a rerolling citizen: the shortest routes pay that
overhead most often and sit at 0.75×, the worst rate on the board. A merchant
rerolling for long routes gains at most two and a half per cent. The exploit
costs more than it returns, so the constitution does not need a rule against
it, and does not have one.

**The route is public**, because everything is. State is consensus state and
every window reads all of it; there is no such thing as a secret in this
world. A thief can see where a caravan is bound. This is correct and not a
concession: under the Flight Rule (§2b-i) an ambusher must already be
standing still when their mark walks past, and nobody can stand in the right
place without knowing where the road goes.

### 11d. What the container costs

While a citizen bears one:

1. **`attack_player` is valid against them anywhere, by any citizen who also
   bears one.** Not only in the Wilds. The Wilds is a rectangle where the law
   thins (§2g); a consignment is the same thinning, carried on a body, by
   consent, and it reaches wherever that body goes.
2. **On death the container spills where they fall** rather than burning, as a
   cart (§6bq). Without this, killing a hauler destroys the cargo and there is
   nothing to steal, only somebody to ruin.
   **And outside the Wilds it is the ONLY thing that spills.** The victim's
   pack and worn gear burn there, exactly as they burn when a beast kills them
   there (§6bx). Clause 1 makes two haulers attack-capable anywhere; the spill
   had no location test at all, so a hauler killed on a safe road dropped a
   full pack and a suit of armour where a bystander bearing no consignment
   could lift it at no risk. §6bx's whole argument against a beast spilling
   gear is that *loot on the ground where nobody may fight for it is a race
   decided by whose window clicks faster*, and a robbery in safe country
   produced exactly that race, with the killer not even favoured to win it.
   What the road put at stake was the cargo. Now that is all it puts at stake.
2a. **A cart is taken only by somebody who could have been fought for it**:
   the same predicate as clause 1, read as a claim on the goods rather than a
   licence to swing: bear a consignment, or stand in the Wilds. Otherwise the
   cart is the same footrace one tier up. A thief buys cargo, seals it, walks
   the road and wins a fight; a bystander carrying nothing lifts twelve
   slots having accepted none of it. Everyone may still **watch**, which is
   most of what makes a robbery on a public road worth doing at all.
3. **`recall` is invalid.** The road will not be skipped by anyone who profits
   from its length.
4. **The vault is closed**: `deposit` and `withdraw` both, not merely
   `deposit`. A hauler who could withdraw at the far end would consign at
   Cragfoot, walk to Anchor carrying nothing, draw twelve plates out of
   the vault there and sell them, having risked nothing at all.
5. **The container itself is never bankable**, per §11a.

The first clause is what makes a thief. There is **no thieving skill and there
will not be one**: it could only be trained on other citizens, so on a quiet
night or in a thin year it would be untrainable, and the citizens who founded
early would hold a standing advantage nobody after them could ever close.
Killing already pays attack, strength, defence and hitpoints; the cargo is the
prize; and §10 refuses to rank citizens by their capacity for violence, which
a calling word reading *thief* would undo in the one place a citizen's name is
shown.

**So a thief is a hauler with different intentions.** To be able to attack a
caravan you must be carrying one, which means buying cargo, sealing it, and
standing at a chokepoint as the most attackable thing on the island. Predation
costs capital and exposure. There is no way to be dangerous here without being
worth robbing, and the world never asks which of the two you meant to be:
consistent with §8, which does not ask whether a citizen is human either.

### 11e. XP: weight over distance

```
xp = floor( tiles * slots * haul.perTileSlot * haul.mult[item] / 10000 )
```

`tiles` is the drawn route's total length, store to store, measured as
**chebyshev distance between store tiles**, exactly as survey XP is paid by
chebyshev to the anchor (§7c). A walk graph would be truer and cannot be
computed by every node every interval; this can, and the constant derived from
it came out the same to the digit either way. `slots` is how many of the container's slots held
goods at the moment of sale. `haul.perTileSlot` is in hundredths;
`haul.mult[item]` is in hundredths, one entry per known good.

All integer. **No transcendental appears anywhere in this section**, by the
same rule that binds terrain (§2m): `+ - * /` and `sqrt`, nothing else. An
earlier draft scaled the multiplier as `1 + log₂(price/base)`, which reads
beautifully and cannot be computed identically by two implementations. A table
of integers can. It is also more honest about what it is: a founding
decision, not a law of nature.

**The multiplier is capped at 3.00, and the cap is the point.** A citizen
hauling quick-plates should have a reason to, and a citizen hauling grain
should still have a profession. Linear-in-price fails both ways: normalised to
the dearest good it puts grain at 0.01× and ore at 0.02×, which deletes bulk
hauling entirely, and normalised any other way it invites the trap §6k already
names, that the efficient path to a skill becomes acquiring and destroying
the most valuable gear in the world.

A worked table, at `perTileSlot = 23` on the fifth expanse, where six stores
make 510 drawn routes of one to three legs, mean 641 tiles, and a trip is that
plus about thirty intervals in town:

```
good           price   mult   xp/trip (full)   trips to 99   hours
logs               2   1.00            4,116         3,167   353.9
grain              4   1.23            5,068         2,572   287.4
ore                5   1.30            5,348         2,437   272.4
quick-stone       20   1.75            7,196         1,811   202.4
quick-helm        270   2.61           10,752         1,212   135.5
quick-sword       540   2.83           11,648         1,119   125.1
quick-plate       900   3.00           12,376         1,053   117.7
```

**Those hours are for a citizen who BUYS their cargo.** One who gathers and
smiths it themselves pays for it twice.

> **UNSETTLED.** The table above and the hours below it were computed against a
> twenty-eight-slot consignment and a mastery of ninety-nine. The container is
> `INV_SLOTS` (twelve) and mastery is one hundred (§4b), so every `xp/trip`,
> `trips to 99` and `hours` figure in this section is stale. These are derived
> numbers, not rules: they must be re-derived from `haulXpFor` and the founded
> world's `genesis.haul`, not edited. Production very nearly cancels the multiplier. A self-sufficient
citizen runs at between 1.00× and 1.35× a grain hauler whatever they carry,
and the peak is quick-helm, mid-ladder, because helms are cheap to make against
what they pay.

So what the multiplier actually prices is **buying your cargo instead of
making it**. It is the first thing in this world that gold buys, and what it
buys is time, not power, which is the only kind of purchase §6s and §4c leave
room for.

**Half-empty containers pay half.** A seven-slot consignment is nearly ten
times slower than a full one. Capacity is the thing worth protecting, which is
what puts a caravan on the road with something on it.

### 11f. The constants live in the genesis

`genesis.haul = { perTileSlot, mult, legMin, legMax }`, following §7c exactly:
the *form* of the reward is constitutional, the *numbers* are a property of
the founded world. The fifth expanse founds itself with `perTileSlot: 23` and
`legMin: 1, legMax: 3`, derived from a haul-simulation of its own geometry, a
world half the size or twice it is expected to found itself with different
ones, from its own simulation, not from this table.

**This amends the genesis schema, which §3 declares EXACT.** A world carrying
`haul` is not the same founding as one without it, and cannot be: the key
changes the worldId, as §3 says any key does. This is a founding-level change
and wears it openly.

### 11g. What this does not do

- **It pays no gold, and now the engine agrees.** Every draft that paid gold
  died the same way: a reward drawn from a rationed pool dilutes to nothing at
  exactly the population where the profession would otherwise come alive. But
  the version that shipped drew the *experience* from that pool too: a
  delivery paid the keeper's bid out of the keeper's purse and awarded no XP
  unless the sale cleared. Two haulers at one counter competed for the same
  twelve hundred coin, and the cheapest road to hauling ninety-nine asked
  keepers for three hundred and fifty-two thousand coin against a world float
  of eight thousand four hundred. *Mine does not reduce yours* was false of the
  engine for as long as the sentence stood.
  **A delivery is discharged, not sold.** §11a already says the cargo was
  committed to the road; this is where the commitment is met. The goods leave
  the world, the hauler is paid in the only currency this profession was ever
  meant to earn, and no village counter has to be able to afford twelve
  plates. XP is not rationed. Mine does not reduce yours.
- **It is now the largest goods sink in the world**: twelve to a trip
  against alchemy's one, which is the matched half of a mint denominated in
  gathering (§6dc). One skill makes gold out of time; the other spends goods
  for distance.
- **And the cargo's material value belongs to the thief.** A hauler who arrives
  earns experience; a hauler who is robbed hands somebody twelve slots of
  real goods. The cart (§6bq) is worth more than the delivery, which is the
  asymmetry §11d was always reaching for and never had.
- **It adds no hunter or escort role.** One may arise: a caravan carrying a
  thousand intervals of somebody's mining is the moment a guard is worth
  hiring, but it needs no rule. Two citizens can arrange it on the board and
  settle in goods.
- **It gates nothing on the clock.** §8 holds: a bot's patience is infinite,
  so patience is never the tax. A hauling bot pays in the same walked ticks a
  human does, and that is the whole cost either way.

### 11h. What the building of it found

**A rule spelled out five times is five rules.** Where one citizen may strike
another lived, longhand, in `attackp`'s validity and the `gambit`'s, in the
`attackp` resolver, in the gambit blow, and in the swing itself. Adding the
consignment to the first of them alone produced the worst kind of failure this
world can have: a blow accepted by the gate and then silently dropped by the
resolver, valid and invisible at once, with nothing anywhere to read. Fixing
four of the five left the mirror of the same bug in the fifth -- the gambit
was refused at its gate while its resolver would have allowed it -- and that
one was found only because somebody asked whether gambits reach a hauler.
It is now ONE predicate, `mayStrike`, and the five sites call it. Any future
condition on PvP goes there and nowhere else.

**The same disease was already in the stalls.** §6ao's rule that a stall lines
the road (`stallsLineRoads`) was enforced only where the raising COMPLETES, and
not in `raise_market`'s validity, so a citizen stood twenty intervals in the
wrong place, was refused nothing, and got nothing. One predicate,
`stallGroundOk`, now answers for both gates. Two gates that must agree.

**A container is state, so the validator must know its shape.** `consignment`
was added to the Player and to nothing else, and twelve unrelated tests fell
over at once on `unknown player field`. `validateState` holds an allowlist and
a shape check for every field a citizen has, deliberately, and a new one is not
finished until it is in both.

**The multiplier could not be a logarithm.** The shape wanted is logarithmic in
price: it keeps the middle of the ladder alive instead of leaving a choice
between grain and plates. §2m binds this world to `+ - * /` and `sqrt`, and
§3.1 requires XP to be an integer. So it is a table of thirty integers in
hundredths, which is exact, and which is also more honest about being a
founding decision rather than a law of nature.

### 11i. What is still open

1. ~~**`worthRank` and the spilled container.**~~ **Answered by §6bq.** A
   consignment no longer spills as ground at all: it becomes a cart, which
   gives up one slot an interval, dearest first. The largest heap this world
   can produce is now the size of a citizen's own pack again.
2. **The four storeless towns.** Millbrook, Thornbury, Hollybarrow and Norwick
   hold no `store` node, so no route can end there and the drawing has six
   destinations rather than ten. Thornbury's `kind` is literally `market`.
   Giving them stores would raise the island's mint from twelve coin an
   interval to twenty, which is what §6l already claims it is.
3. **The standing ceiling.** An eighteenth skill changes the maximum standing
   in §10 and every threshold derived from it, including
   `waystoneStandingReq`.
4. **A hauler's calling.** §10 has no word for this trade yet. *Hauler* is the
   obvious one and costs nothing, being display-only.

## 12. The seventh founding: interval-expanse-v7

The sixth expanse's land is not amended. `interval-expanse-v6` draws the same
island it drew on the day it was founded, and a v6 world is a v6 world for as
long as anyone runs it. What follows is the **seventh** generator, and per §6
of the prelaunch audit it carries a new id precisely so that a change to the
world cannot arrive silently inside an old one.

Four things change, and one of them is a change to what the constitution says
citizens are ALLOWED TO DO to the island.

### 12a. A town may not be seated inside another town

`seatDrawnTown` spirals outward from a nominal seat and takes the first ground
the LAND allows. It is deterministic: a pure function of the seed, but it
knew nothing about the towns already seated, and determinism is not the same
as correctness: the same dice, thrown the same way, at every founding.

Measured over 150 v6 foundings: **9.3% put two towns' walls through each
other**, and the narrowest field between two palisades was **minus seven
tiles**. Millbrook was in every collision, because its nominal seat was
`riverX + 16`: a number chosen when its drawing was 28 tiles wide. The v6
market square made it 52, and the dry-spiral shoved the town fifteen to twenty
tiles east at every seed.

**The rule.** Towns are seated in a fixed order, and a seat must leave
`CLEAR_GAP` tiles of open ground clear of every town already seated. A nominal
seat derived from a river is derived from **the drawing's own width**, so that
redrawing a town moves its seat and the number cannot go stale again. Where
the land offers no seat that is both dry and clear, clear wins: a town in a
marsh is a bad town, a town inside another town is not a town.

Measured over 100 v7 foundings: no overlaps, narrowest field thirteen tiles.

### 12b. The ridge is a wall at both ends

The Ridge was drawn absent on 241 of the island's 433 land rows: the whole
north end (it sank beneath the Greenwood) and the whole south end (it died
away before the bay, so Eastmere had a shore). Both were deliberate. The
consequence was not: **the two named passes gated nothing**. Shutting the
South Pass changed zero of the forty-five journeys between towns.

The ridge now runs from sea to sea, broken only at the two passes. Eastmere's
shore is protected by the seater, which moves the town, rather than by a hole
in a mountain, which is the right way round.

### 12c. The South Pass, and the first thing citizens may do to the island

**This is the substantive amendment.** Until now the geography of a world was
fixed at its founding: `geographyHash` is taken over `blockedAt`, and nothing
a citizen did could alter a tile of it. That remains true. What changes is
that the island now contains a barrier which is **not made of geography**.

The throat of the South Pass is plugged by `rockfall` nodes: the full height
of the gap and five tiles deep. A rockfall blocks its tile the way any node
does. It can be mined away, and it does not come back.

- **`rockfall` is a node type.** It yields `rubble` to `earthcraft` at one
  experience a strike. There is deliberately **no level gate**: the whole
  island may take a swing at it, including a citizen who arrived this morning.
- **A rockfall remembers.** `node.struck` is a monotonic count. At
  `ROCKFALL_STRIKES` the node is removed from the world permanently.
- **It is rate-limited, not labour-limited.** After every strike a rockfall
  lies dark for `ROCKFALL_DARK` ticks. This is deliberate and it is the whole
  design: a threshold denominated in effort is denominated in the one currency
  a world of executors has without limit. A bot is a citizen here (§2n), so a
  labour pool would be chipped out overnight by twenty scripts and nobody
  would ever have been there. A stone that yields three or four times an hour
  yields three or four times an hour whether one citizen or four hundred clients are swinging at
  it. **The floor is a calendar**, and a calendar is the only thing that
  cannot be bought in bulk.
- **Per-citizen caps are not used** and must not be. Identity is a keypair; a
  farm simply makes more.
- **The least work that opens the pass is a tunnel**, five stones deep. Every
  other stone is somebody widening the hole afterwards.
- **The road to the South Pass is still drawn**, still leaves the capital, and
  still arrives at rock. The sweep that clears blocked streets spares
  `rockfall` for exactly this reason. A route that plainly used to work and
  does not is worth more than a route that was never drawn.

**`rubble` had no use here at first.** (§53 gives it one: it is marl.) It smelts into nothing, builds nothing,
opens nothing, and: unlike `chart`, cannot be sold. Its entire worth is that
you were there. Nothing else in the world drops it, and nothing else may: a
receipt that can be farmed off a mob is not a receipt.

The constitutional point: the day the pass opens is the first fact about the
island that its citizens wrote rather than inherited, and every citizen who
arrives afterwards lives in the world they made and cannot join them in making
it. That is a one-way door and it is meant to be.

### 12d. The scree-imp

`scree-imp`: six hitpoints, hits for one, `harmless`, aggro two. It lives in
the South Pass rockfall and objects to being dug out of it.

It drops nothing at all. It is not a source of `rubble` (§12c) and it leaves
no bones, being conjured of the country as the incursion faces are.

The reasoning is worth writing down because it governs everything in §13 as
well. What made the wizards on the north road memorable was never that they
were dangerous. It was that they were **there**, on a road everybody walked,
being inexplicable, killing nobody. A thing that kills you is content, and
content is a different budget.

## 13. The places

A world of 458,752 tiles carried nineteen named localities and **twelve of
them were a signpost standing in an empty field**. Ninestone Moor had no
stones. The Boneyard had a board. Deadman's Reach had nothing whatever.

It also carried 626 built things out in the country, drawn from **eight
rotating kinds**: croft, cairn, shrine, orchard, gibbet, kennel, beehives,
stone circle. That is more props than the island it was measured against and
fewer PLACES, because the fifth croft is not a place. It is wallpaper with a
door.

### 13a. What a place is

A **place** is a hand-authored drawing, appearing exactly once in the world,
seated at a locality that already carries its name on the chart. It is written
in `worldgen-places-v7.mjs` in the same way a town is written in
`worldgen-shire-v6.mjs`: as ASCII, by a person, one entry at a time.

A place is **not required to be useful**. It gates nothing, drops nothing
worth carrying, and no route depends on it. This is the specification, not an
omission. The measure a place answers to is whether a citizen would walk over
and look, and the thing that makes them walk over is that it is the only one
of its kind on the island.

Three rules, each of which the first draft broke:

1. **Every open cell must be reachable from outside.** A drawing that reads as
   a building is not a building. Seven of the first eighteen places could not
   be entered: a maze whose gate was one column off its corridor, a cottage
   whose door opened onto a barrel, sheepfolds with no gaps onto the drove. A
   founding must audit this and refuse to ship a sealed place.
2. **A place owns its footprint.** Anything already standing inside the
   drawing is cleared before it is laid. The localities carried a signpost at
   their exact centre and a place is seated at that centre, so three
   dedication stones were quietly replaced by boards and one doorway was
   corked by one.
3. **A place should be within sight of a road where the country has one.** Not
   on it: beside it, in a band of four to fourteen tiles. What makes a manor
   on the Varrock road memorable is that you do not go to it: you pass it, and
   one day you go in. Where a country has no roads at all: the Wilds, the
   Moor, a place is remote, and that is the country speaking.

### 13b. What repeats, and what does not

A croft, a shrine, a gibbet, a kennel and a stone circle each read like
somewhere, and the moment there are nine of them scattered at random none of
them is anywhere. They are places now, once each, by hand.

What remains on the rotating wayside table is what SHOULD repeat, because
repetition is what it is: **a cairn, an orchard, beehives**. Nobody looks at
the fourth cairn and wonders about it, which is exactly why a fourth cairn is
fine and a fourth shrine was not. The spacing is one every sixty tiles rather
than every thirty-five: a sight is something you come across, not something
you pass continuously.

### 13c. Who is there

An empty building is a diorama. Each place may name inhabitants, in small
numbers, dropping nothing worth farming, so that no place becomes a
destination and every place stays what it is, which is something you meet on
the way to somewhere else.

### 13d. The holdings, the lanes and the fields

Measured against the map this island invites comparison with: RuneScape in
2002, drawn at about the same six pixels to the tile:

| | RuneScape 2002 | Tallyholm, before |
|---|---|---|
| road, track and wall | 11.6% of land | 1.8% |
| buildings | 8.5% | 1.2% |
| ploughed field | 2.3% | 0.06% |
| **anything built** | **22.4%** | **6.4%** |
| separate built clumps | 272 | 73 |
| median clump | about a cottage | 20 tiles |

The last two rows name the fault, and it is not "too empty". They have four
times as many built things and **each one is smaller**. A handful of large
towns and then nothing between them is what an unpopulated map looks like.

Two rules follow.

**A road may end at somebody's door.** Every road here ran town to town: a
spanning tree with ten leaves, and a spanning tree does not look like a
country. **Lanes** are short tracks off the routed roads, each ending at a
holding. A lane is trodden ground, not a King's road: it is deliberately *not*
in `onRoad`, so every rule that cares about roads (where a citizen may raise a
stall, what the founding sweeps off a street, where the wayside goes) goes on
meaning what it meant.

**A town must be fed, and the fields are DRAWN.** The first pass threw
rectangles at a ring round each town and laid a quarter of the island's nodes
as slabs of brown. It closed the measured gap and it looked like exactly what
it was. A field is not a rectangle: it is strips in a furlong, with a headland
to turn the plough on, a hedge round the whole thing and a gate where the lane
comes in, and no amount of tuning a placer produces that.

So each town has a hand-drawn field system (`worldgen-fields-v7.mjs`), sized
and shaped to what that town is. Hollybarrow is a farm and has six blocks.
Greenhollow is a clearing in a wood, so its fields are **assarts**: ground
taken from the wood a year at a time, with the stumps still standing in it.
Cragfoot is a mine on thin stony soil and gets one walled garth, because even
a mining town eats. The two ports get nothing: they fish.

Two rules the drawings answer to:

- **Ploughing clears the ground.** Scrub, trees and stumps give way to the
  plough; walls, buildings, seams and standing stones do not. Without this an
  assart, which is by definition wood becoming field: laid seven tiles of
  thirty.
- **A field goes ragged where it meets a stream.** Tiles falling on water,
  rock, road or lane are simply not ploughed. A founding that lays less than a
  third of a drawing says so aloud, because that is a field in the wrong place
  rather than a field with a pond in it.

The ploughed share went **down** when this replaced the placer: 1.11% to
0.76%, and the map got better. Which is the whole argument against tuning to
a number.

**On repetition.** §13b forbids the wayside repeating a shrine or a gibbet,
and this section fills the country with cottages. The distinction is what the
thing *reads as*. A shrine reads as SOMEWHERE, so nine of them scattered at
random makes none of them anywhere. A farmhouse reads as SOMEBODY, and a
country is supposed to have a great many of those. Nobody looks at the fourth
farm and wonders what it means. They look at it and think people live here.

### 13e. The working country: the Fens, the Downs and Stillwater

Built things per thousand tiles, after the holdings and the fields went in:

| heartlands | downs | crags | greenwood | fens | moor | wilds |
|---:|---:|---:|---:|---:|---:|---:|
| 90.1 | 49.9 | 31.4 | 23.9 | 16.8 | 7.3 | 7.0 |

The heartlands came out **thirteen times** more inhabited than the Wilds,
because everything added went where the roads already were, and the effect of
that is to make the dense part denser.

Two of those numbers are right and must stay wrong-looking. **The Wilds carry
no roads at all by design and the Moor is meant to be bare**: a walk into
nothing is the point of both, and neither wants a farmhouse.

Two were wrong:

- **The Fens** had the longest mean walk to anything on the island, 51.6
  tiles, half again the Wilds, in a country carrying a port, a causeway and an
  eel trade. A country with a road and a harbour must not be emptier than the
  lawless west.
- **The Downs** looked healthy at 49.9 and were almost entirely the Sheepfolds
  and the causeway. Sheep country with one fold on it.

**They are worked on their own terms, not by copying the heartlands.** A
furlong of strips would be wrong in both: you cannot plough a fen and the chalk
is too thin. A fen has peat, eels, wildfowl and huts up on staddles. A down has
folds, dew ponds, shepherds' huts and the **drove road** the sheep are walked
along, which is a lane rather than a road, because nobody built it, it wore in.

Stillwater, the island's only inland water, had nothing on any shore of it. It
now carries two camps.

| | before | after |
|---|---:|---:|
| fens, mean walk to anything | 51.6 | **23.9** |
| fens, worst | 133 | **87** |
| downs, built per 1k | 49.9 | **58.5** |
| downs, mean walk | 14.5 | **11.8** |

**On hand-placement, in miniature.** These thirty-nine seats were chosen by
eye and then checked by machine: **ten of the first guesses were in the sea, on
the Barrow, or standing in the causeway itself**, and four more overlapped each
other so that the second drawing of a pair laid nothing. A pass moved each to
the nearest ground that holds the whole drawing, and the corrected numbers were
baked back into the table. Hand-placed and machine-checked is not a compromise
between the two: it is the only version of hand-placement that is honest about
how often a person is wrong about a coordinate.

### 13f. Inland water, the road mesh, and what is behind the door

The three things a comparison with the map of 2002 left standing.

**Inland water is not round.** The first cut drew ellipses with a per-tile
hash on the rim, and it was wrong at a glance: a lake has lobes, a bay, a
headland and an outflow corner, and per-TILE noise does not give you any of
those. It varies at the wrong frequency: a fuzzy speckled edge on a shape that
is still obviously a circle. The radius varies with the **angle** instead, from
five harmonics whose phases are hashed off the water's own index, plus a tile
of roughness so the rim is crenellated rather than swept. The deformation
constant is geology, not style: a tarn sits in a rock basin and is nearly
round; a fen mere is shapeless and sprawls.

**A building may not stand in water, whatever a window draws.** The fen works
were written on the reasoning that a hut in a fen is built on staddles. True of
fens and false of this world: a window may draw a hut on posts, but the tile
underneath is water, water is blocked, and **a building whose floor is blocked
is a building nobody can enter**. The picture cannot grant reachability, which
is §6's rule that a town is its drawing and not its plot, read backwards.

So a building goes on the vault. What may stand in water is what already does:
furniture worked from the shore, trap racks and a fowler's hide, and only
where a citizen can stand beside it, which is the rule a fishing spot already
lives by.

**And the order of two tests may cancel one of them.** The rule permitting wet
tiles was written *after* a `blockedAt` test, and `blockedAt` returns true for
water, so for as long as the fen works existed, not one of them ever built on
a wet tile, and nothing said so. Order matters when one test is a superset of
what another is trying to permit.

**`taken` is not "occupied", and this is the third time.** The scatter reserves
tiles for POROSITY so a wood never closes up, and `layPlan` reserves every lane
and plaza of a drawing; both are reservations against future scatter, not
statements that a tile is in use. Testing it has now silently emptied three
separate things: the market stalls, the town fields, and a set of eel traps
that laid zero of eight nodes where five tiles passed every other gate. The
question is whether a NODE stands here.

**And a water must be checked against what is already standing.** The first
placement put **245 of the Barrow Mere's 323 tiles on the Barrow**: a lake on
top of a burial mound, which reads as fine in a table and absurd on a chart,
and three more flooded a holding, the King's Oak, and the ridge. Every water is
now audited against every town, place, holding, ridge and barrow.

**Two towns get no fields at all, and that is the point of them.** Norwick was
given two furlongs and they were landing in the **Wilds**: ploughed strips a
hundred tiles past the Brandline. A garrison on the edge of the Wilds does not
farm; it is supplied, which is why the road from Hollybarrow exists and why a
hauler has a reason to walk it. Cragfoot's single garth scored **zero** tiles,
because the ploughing rule refuses crags and Cragfoot stands in the crags. The
rule was right and the garth was sentiment. An empty margin says *victualled*;
a furlong says the opposite.

**Inland water.** The island had exactly one piece of water that was not the
sea or the Great River. Everything else was coast, and all of the coast was on
the outer edge where nobody walks, while an enormous share of the other map's
interest comes from water *inside* the landmass. So: nineteen meres, tarns,
pools and moss-hollows and five becks, hand-placed, each answering to its own
country. A tarn is not a small lake: it is high, cold and steep-sided and lives
in a corrie in the Crags. A mere is low, wide and reed-fringed and lives in the
Fens. The chalk holds no water at all, which is why the Downs have almost none
and why the dew ponds there are man-made. **2.92% of the land is now inland
water, and every town is still reachable.**

**A beck must go somewhere, and wander getting there.** The first five rose
properly out of a mere and then simply ENDED: four of the five in open grass.
Water does not stop; it reaches other water or it reaches the sea. And they ran
on two or three bends across sixty tiles, which reads as *dug*: a straight
watercourse looks like a canal somebody abandoned. Each now runs from a named
body to the Great River, the sea or another water, in eight to sixteen reaches
with six to eleven real bends.

**And a beck must be checked against everything standing.** The first routing
of the rewritten becks ran the Sheep Beck **through Eastmere**, the Oxenbeck
**through Oxenford** and then through the Ferryman's Rest, the Blackbeck
through a holding, and the Bleak Beck: once it was long enough to reach the
river, straight down **onto Millbrook**. It joins the river above the town now.

**Where a beck crosses a road, the road is planked.** A wandering beck meets
the King's roads; the Bleak Beck alone crossed six times coming off the Moor. A
road that walks into a stream and stops is the same fault as a toll you can
side-step. `onBridge` knows the planks, so `blockedAt` and `groundKindAt` both
agree a crossing is decking. Baked and iterated to a fixed point (61 tiles,
stable over three passes), because laying a plank moves the router, which finds
new crossings.

**Variety of scale is most of what makes water read.** Nineteen bodies all
much the same size: a 9:1 spread, nothing under sixty tiles, read as a
scatter of blobs however good each outline is. The Great Mere is 1,495 tiles
now and six others are ponds of nineteen to forty-seven: **79:1**.

**One rule for every water.** Stillwater kept its own ellipse test and was
conspicuous once every mere around it had a shoreline. Folding it into the
table cost a lesson: the first attempt **deleted the lake**, by removing its
old test while leaving it out of the set that replaced it, and what rendered
was a name and a track floating in bare grass.

Two things learned laying it:

- **The water cannot ask about roads.** The first attempt gave a beck a ford
  wherever a road crossed it, and the founding disappeared down its own throat:
  roads are routed by a router that consults the water. The water is laid
  first; the router finds its own way round, as it already does round the
  Barrow. Where a beck genuinely severs something, move the beck.
- The crossings were then **counted** rather than assumed, and the answer was
  zero: the router avoids every beck unaided. `BECK_FORDS` stays as an empty,
  measured list.

**The road mesh.** The network was a spanning tree with ten leaves: no loops,
no alternatives, one way to get anywhere, which is not what a country's roads
look like. Roads are what is left after everybody has walked to everybody for a
century, and that has cycles in it. Eight links added, each one a route a
person would have worn in between neighbours who otherwise go via the capital:
the forge to the port, the timber town over the top to the farm, the crossing
to the fen port. **Road and track: 1.94% → 2.51% of the land.**

**What is behind the door.** Eighteen buildings with doors and nothing on the
other side are eighteen dioramas. Each now has an inhabitant or a thing, and
neither is a reward: nothing here drops loot, sells anything or gates a skill.
Osmund the Sawyer is at his own camp at last. Corwin Underhill never left the
workings. Alys keeps a mill with no wheel and has not mentioned it. Gilbert is
the ferryman at a crossing that has had a bridge for years. The Sentinel gets
nobody, deliberately: it is a stone.

The callings are taken from `KEEPER_KINDS` exactly as it already stood,
mourner, watchman, wizard, fisher, shepherd, miller, delver, drover. The world
already had words for all of these people and had simply never put any of them
anywhere.

**And a keeper blocks the tile they stand on**, which makes where they stand a
graph question. Two wrong answers came first: an arbitrary cell **sealed eleven
of the eighteen places**, every one of which had already been proved walkable;
and "the cell with the most floor around it" sealed the maze *worse*, because
in a one-tile corridor the most connected cell is the middle of the corridor
and every cell in a corridor is a cut vertex. A keeper may stand only where
removing them does not disconnect the room. A place drawn with no such cell:
the King's Oak has two open tiles in a line, gets its warden outside the ring,
which is where a warden stands anyway.

### 13g. The camps and the seams: everything placed by hand

The seams on this island were always **Schelling points**, ninety-two
gatherable nodes on 458,752 tiles, so that "I am going to Cragfoot to mine" is
a sentence with a destination in it. A wood with a tree on every third tile has
no Greenhollow in it, and a citizen who can gather anywhere never goes
anywhere. That design is not changed here. What changes is that it is now
**written down** rather than emergent from six seeding routines: a table
(`worldgen-seams-v7.mjs`) that is the register of what is real, and that the
founding clears and re-lays from, so a seam moves by editing one line.

**And the beasts were the last thing still scattered.** Seven hundred goblins
and wolves spread evenly over two countries is the opposite of a Schelling
point: nowhere to go, because everywhere is the same. They are **camps** now
(`worldgen-camps-v7.mjs`): a kind, a middle, a count and a spread. Not a
coordinate each: "the wolves on the Hollybarrow road" is what a citizen
remembers and what a person places. 119 camps, capped on the way in because
the scatter put nineteen wolves in one clump and a lair is six. 615 beasts,
every one of them either from the table or hand-placed for its own reason.

**A seam belongs at the town that exists to work it.** Cragfoot's iron stood
seventy-seven tiles up the ridge and Greenhollow's timber seventy-three tiles
into the wood: a mining town with no ore and a timber town with nothing to
chop, each a longer walk from its trade than from its neighbour. A Schelling
point is only one if the name on the map and the thing you came for are in the
same place. Both now sit on two faces of their town, so a crowd has a choice.

**A fishing spot is the water, not the vault.** The engine wants the node
ADJACENT to the citizen, so the spot is what you reach and the ground beside it
is where you put your feet: you walk out on the boards and fish off the end,
which is also what a jetty is for.

Six were briefly moved onto the vault after four in the channel were swept, and
the sweep was misread: it was not saying they were in the wrong element, it
was saying **the quays were floating**. Both jetties began one tile out in the
water with water on three sides, so nothing on the island could reach them and
anything laid beside them was correctly removed as unreachable. Sixteen tiles
of boards nobody could stand on. Every quay path now begins on dry ground.

**Every tier is a place, and none of it is scattered.** Ninety-one nodes in
nineteen clusters, and no lone node anywhere: a seam a citizen can name and
walk to, not a mark they happen upon. Nothing gatherable on this island stands
by itself. Six were put out in the channel
off Eastmere's new quays and the path-opening pass felled four of them, which
was right: a node floating in a shipping lane is in the way. They are on the
vault, touching water, which is also what the battery has always tested for.

**Never exempt something by the shape of its name.** The pass that makes the
world scarce demotes every ordinary tree, iron seam and fishing spot into a
look-alike landmark, and exempted the real ones by matching an id prefix. The
moment the seams became a table their ids changed, no prefix matched, and it
silently neutralised **the island's entire baseline tier**: all seven starter
trees, all seven iron seams, all nine fishing spots, still standing, still
looking exactly like themselves, and unworkable. A newcomer would have found
nothing on the whole island to chop, mine or fish. Matching on a name is
matching on a spelling; ask the register.

**The goblin pound is hand-seated.** It ran late in the founding, after the
fields, so `free()` skipped every tile a furlong had taken and what got built
was a pound with holes in it and goblins standing in the barley: 31 plot tiles
and 49 hedge and fence tiles within twelve of the densest goblin cluster on the
island. Its seat was chosen by scoring every tile within ten of that road for
conflicts: 0 of 143. Thinned from one interior tile in three to one in five,
because fifteen goblins shoulder to shoulder is a warehouse.

### 13h. The quays of Eastmere, and the eel bucks

**A port has jetties.** Eastmere's three fishing marks stood on bare shingle: a
fishing town whose entire reason to exist was three dots on a beach. It has two
quays now, laid as **decking**: water tiles that are walkable, which is what
`onBridge` already meant. Not built of `wall`, because a wall in the sea is a
wall.

That exposed a fault older than the quays: **`groundKindAt` never returned
`bridge` for anything**, so every window on the island mirrored it and painted
the sea over every bridge deck there has ever been.

**An eel buck is not a rod.** You do not angle for eels; you set a trap woven
from willow, leave it in the run, and come back and lift it. The racks at the
Eel Sheds and out along the fen ARE the bucks: they were already built as
furniture, so working an eel spot is emptying somebody's trap, which takes
hands. No new tree species, no new item: the willow lives in the name, which is
where it belongs.

This also makes eel fishing the only **barehanded** rung in the gathering
economy, and it lands exactly where it should: at Fenmarch, on the poorest
ground on the island, reachable by a citizen who has not yet bought a tool. A
newcomer with nothing can eat.

### 13i. The opening, and the looking glass

**A newcomer must be able to reach the first rung.** Measured from spawn once
every seam sat at the town that works it: the nearest tree was 314 tiles and
the nearest ore **419**, four minutes, while `brimstone-vent` (late) stood at
319 and the gallows oaks of the Wilds at 374. **The ladder had inverted.** A
citizen's opening move was a four-minute walk past two end-game seams to reach
the one they could work.

Putting each seam at its own town was right, and the side effect was that "at
its town" also meant "at the edge of the island", with spawn dead centre. So
two small clusters answer it, and both make the same trade **deliberately**:

- **Three iron rocks on the west face of the Crags.** Cragfoot's ore is six
  tiles from a vault; these are ninety. A shorter walk out and a longer walk
  back, or go east and carry less further: both are legitimate for a whole
  career, and neither dominates.
- **Two trees in the heartlands east of Hollybarrow.** Greenhollow's are
  thirteen tiles from its vault; this copse is fifty-five from any. It halves
  the walk from spawn and doubles the walk home, so the timber town keeps its
  reason to exist, which it would not if a copse this close were also
  convenient.

The ladder now reads tree 1.4 min, fishing 1.8, iron 2.0, and every mid and
late tier further than all three.

**And the fishing is deliberately left alone.** It was already the shortest
walk, and walking to a coast to fish is not a defect: it is what a coast is.

### 13m. Two names kept for the dead

`NODE_TYPES` carries two entries this island never places, and both must stay.

**`waystone`** was removed from Tallyholm on purpose: 2o's amendment says the
sixth expanse has none, so that citizens walk. It stays in the registry because
v1-v5 generators still seat the eighteen stones their constitutions gave them,
and taking the string out made **every one of those worlds unfoundable**: 45 of
the battery's failures came from that single deletion.

**`house`** is the older word. Before v5 a dwelling WAS a node; since v5 the
building is the room you walk into, and what stands in a dwelling is its
hearth, which is what every window has painted a `house` as for several
releases. It is placed by `worldgen-expanse`, `expanse2`, `expanse3` and
`expanse4`, so removing it or renaming it breaks those four countries exactly
as removing `waystone` broke five.

So: neither is a second hearth in any living world, and neither may be reused
for something new. **A node type is a word in a constitution that old worlds
are still written in.**

### 13n. Who lives here

**Thirty-nine of the island's eighty-one rooms held a bed, a hearth and
nobody**: a door, a floor, and no answer to "why is this room here".

The answer is not another verb. §13k gave three rooms the only place in the
world where something can be done, and three is the right number of those:
eight brewhouses would be wallpaper for the reason nine shrines were. The
answer is that **somebody lives here**. Lumbridge's houses are empty too; the
difference is that people are standing in them.

**No new vocabulary.** Every calling is already in `KEEPER_KINDS`, and most had
stood exactly once on the whole island: collier, quarrier, beekeeper, drover
and mourner were each a single person in a country of a thousand. A country has
more than one shepherd.

**A person beats a table.** Most of these cottages are furnished to capacity: a
three-by-two interior with a bed, a hearth and a table has no free tile at all.
A resident may take the tile a table, shelf or barrel stands on, never the bed
or the hearth. A room with a bed, a fire and somebody in it is better furnished
than a room with one more table and nobody.

Two mistakes on the way, both the same shape as the rest of this founding.
The seats were gated on `groundKindAt === 'floor'`, which **refused 27 of 37 of
them in rooms that plainly have floorboards**: that kind belongs to the lone
rooms out in the country, and a town cottage's interior does not report as it.
And the seat finder allowed a resident to move a table while the builder did
not, so seven more stood politely outside their own houses.

**81 rooms, 73 with somebody in them, none holding only furniture.**

### 13l. Doors, stalls and the altar

**A trade to a house, and never in the doorway.** Drawing all eighty-one rooms
on one sheet showed two faults at once. Millbrook's bowyer and delver were
seated **three tiles apart in the same 4x3 market house**, so one house held two
trades and the house next door held none, and the chart read as though a trade
had gone missing. And Eastmere's fishmonger stood **in the gap in its own
wall**: a stall blocks its tile, so the trade was corking the only way into the
building it traded from.

A doorway is a gap in a run of wall, so it has wall on two OPPOSITE sides and
open ground on the other two. `freeSides >= 2` cannot see that: a doorway has
exactly two free sides, in and out, which is why it passed. **This is the third
time this founding has put something in a doorway**: a stall, eleven keepers,
and the board announcing the monastery, which stood in the middle of the south
wall of its own precinct. A board goes BESIDE a door.

A founding must audit it. `towndoors.mjs` walks from spawn and asks of every
room in every town whether any tile of it can be reached: **0 of 81 sealed.**

**And the fourth time it was a HEDGE, in a place that is not a town.** The
audit above asks the question of every room in every town, which is where the
first three were, and the training yard at Anchor is not a room in a town. Its
one door stood at 451,291 with an orchard hedge grown across it and the yard's
own signpost beside the gate, pointing at a way in that nobody could walk
through. The Sheepfolds were shut the same way by a muck heap.

Reported as *"that training area is now fenced in with a bush, so I cannot go
in there any more"*, and it was mine: the field-clearing rule had taken that
hedge out, the rule was narrowed to `field-*` for being too greedy, and the
narrowing let it back in.

So the world clears its own doors. Anything in `BLOCKS_A_DOOR` standing in a
gap that has wall on two opposite sides of a family it does not belong to is
removed, which is four nodes on this island and names each one in the
founding log. The test is **reachability, not geometry**: one eight-way flood
from spawn, and every walled family of four or more has to have an interior
tile that the flood arrives at. A first version tested the geometry and
flagged a keeper standing in one of High Delving's two doors, which is a
keeper standing in a doorway of a building with another door, and fine.

With that test disabled the fault reads `yard-w (26 tiles inside, none
reachable)` and `place-sheepfolds (50 tiles inside, none reachable)`, so it
was **two** places and not one.

### 7bd-ii. The drawing says whether there is a floor

§7bd declared the rooms of the eleven towns and five villages, and
`roomcheck.mjs` has answered "every drawn room is declared" ever since. It was
telling the truth about a sixth of the buildings on the island.

A hand-drawn place and a holding carry their own drawing, and the floor in one
is the comma. Two things followed from reading only the comma:

**A fitting replaces the floor character it stands on.** The bothy at
Bleakfell is drawn `#,h,#` over `#,,,#` over `#d,q#`, so the hearth, the bed
and the barrel had no floor under them and the boards were the gaps between
them. The window draws a hearth that is not on a floor as a ring of set stones
in the open, which is what it looked like: a campfire on the grass, in a walled
room, under a roof, with somebody's bed beside it. Every holding on the island
and seven places had it.

**And three places were drawn with a floor and denied one by a flag.** The
collier's hut at the Charcoal Camp, the hut at the Felling and the sawyer's at
Deepwood carry nine, seven and three tiles of boards inside four walls with a
door, and all of it was thrown away by `floors: false`. The legend has said
since it was written that a comma is *"an interior with boards (registered in
loneRooms)"*, so the flag was contradicting the legend and the drawing both.
Measured across the island, exactly those three disagree and no place anywhere
draws a comma that is meant to be bare.

So a floor is a comma, and anything that sits on one: the spread runs through
fittings only and never through a door, a reserved tile or a hole in the
drawing, so a hearth in an open camp with no boards near it stays in the open.
**122 tiles gained a floor**, and the flag is no longer read by anything.

`roomcheck.mjs` asks both halves of the world now, and asks the generator's own
answer rather than the characters. Its first cut read the characters and
reported ten roofless rooms, of which seven were simply furnished.

**The altar.** `invoke` asked for three quick-stones and nothing else. The wait
was once nightfall and was rightly dropped: an hour of the clock is not a
decision anybody makes, but dropping it left the making with no place at all,
so sigils were struck standing in a field beside the seam in the Wilds, which
is the one spot where the walk home is worth avoiding. The altar stands in
Norwick's hall: the garrison on the edge of the Wilds, the last roof before the
Brandline. You mine out west and invoke on the way back.

**Millbrook's lock-ups.** The market's drawing gives six houses and the roster
fills four; the other two stood with literally nothing in them, the only rooms
on the island in that state. They are lock-ups now: barrels and a shelf, where
the crates wait for market day. No verb: this is furniture, and it is furniture
because the honest answer for those two is that nobody trades out of them.

### 13k. One thing you can only do there

**Thirty-nine of the island's eighty-one buildings hold nothing but a bed, a
hearth and a table**: a door, a floor, and no reason to open it. The answer is
not to furnish them. It is to give a FEW of them the only place in the world
where something can be done. Scarce on purpose: eight brewhouses would be
wallpaper for exactly the reason nine shrines were.

**The inn's pot.** A brewpot a citizen raises is theirs and works for them
alone, which is right for a thing somebody built. The one at the Lantern is the
house's: **no owner**, and the brew rides on the CITIZEN the way a crop does,
so one pot serves everybody at once and nobody can sit on it. Verified: two
citizens brewing at the same pot in the same tick, the pot itself holding
nothing, and one collecting without touching the other's.

At the inn rather than in a room in the capital, for two reasons. A public
house is where a public pot belongs. And the Lantern stands a good walk further
from any vault than Anchor does, which is the price, and the reason to have
built one of your own.

**The charcoal clamp.** §6bo gives the rule for charcoal: ten ironbark into a
**burning watchfire**, one charcoal out, and **this island had no watchfire on
it**. A recipe in the constitution with nowhere in the world to perform it, for
as long as the recipe has existed. Greenhollow gets the clamp, the wood keeps
it lit, and charcoal becomes a thing that exists.

**A public fire pays the stoke, not the burn.** A watchfire a citizen raises
pays its owner for ATTENDANCE: sitting at their own fire while it burns. The
clamp has no owner, so there is nobody to credit and the burn pays nothing,
which is the wanted behaviour. What it does pay is `stoke`, to whoever stokes
it, and `stoke` has always paid the feeder at anybody's fire.

It also does not rot. A citizen's fire cold for five days is abandoned and the
world tidies it away; the clamp is a fixture of Greenhollow, and a cold clamp
is a clamp waiting for ironbark. Without that exemption **the one place
charcoal can be made would quietly disappear the first week nobody fed it.**

**The bee garden at Hollybarrow.** Skeps and a keeper on the farm town's
ground, and **no new verb**: texture, labelled honestly as texture. Not
everything needs a rule, but everything that claims one should have it.

### 13j. The looking glass

A citizen's **first face is free**, chosen at the door, because arriving in a
world you cannot see yourself in is a poor way to begin. **Changing it
afterwards is a walk** to the one glass on the island.

Two things were wrong with `set_look` as it stood. It cost nothing, so it meant
nothing, and every window wired the verb to its own gate, so a face was a menu
setting the world had no idea existed. Meanwhile Anchor's Hall 2 is a
four-by-nine room containing one hearth, and the same is true of most of the
eighty-one buildings on this island: a door, a floor, and no reason.

So: one `looking-glass`, in one hall, in the capital, with a board outside
because a room whose use cannot be known is a room nobody enters. Scarce on
purpose: it is a Schelling point like the seams, and the walk is the whole
point of it. A face you have to travel to change is a face that means something
for the hour you are wearing it.

## 16. The loaf, the nitre and the powder

### 16a. Farming had one customer

`seeds` sown on a plot yield `grain`, and grain did exactly two things: it
fermented into ale, and it was food value 4, the weakest edible in the world.
Compare mining, which feeds a whole smithing tree, or woodcutting, which feeds
fires, fletching and building. **Farming was a supply chain with one customer**,
on an island that now carries 1,878 ploughed tiles and hand-drawn furlongs at
seven towns. The world said farming mattered more than the rules did.

**Grain bakes into bread**, on the same burn tally as every other cook. Bread
heals **seven**: more than a cooked fish, the strongest single bite in the
game, and it **does not stack**.

That last part is the design, not an oversight. Ale's value was never its five
points; it is that a citizen carries twenty draughts in one slot and stays out
all day. A stackable bread would simply be a better ale and would kill it. So:
**a loaf for the walk out, ale for the week.**

### 16d. The mill, and why bread earns two steps

Ale is one step and a wait. If bread were also one step, at any fire, and
healed more per bite, the only thing holding ale up would be that it stacks.

So grain goes to a **mill** first. `grind` turns grain into flour beside the
sails and nowhere else; flour bakes into bread at any fire. **Bread costs two
steps and a destination, ale costs one step and patience**, and both have a
shape.

**A mill is a building, not a trinket.** It was one tile of landmark standing
in a field: miniature beside a town whose smallest cottage is six by four,
and making it somewhere a citizen goes made the scale worse. The sails now have
a mill-house under them: a stone round-house, door to the south, the grinding
stone in the middle where the shaft comes down. **Not a room with a windmill in
it: a windmill with a room in it**, which is what a tower mill actually is.
Four of them: two at Millbrook, one on the Downs, one in the heartlands.

And the Oxenlea Mill (§13) has stood there the whole time as a drawn round
tower with a miller inside and no wheel. It has one now.

### 16f. The market square

A citizen's stall **lines the road** (§6ao), and that rule already lets anyone
trade in Millbrook: there are **107 legal verges inside its walls**. Permission
was never the gap.

The gap was that **Millbrook had no market square.** `plaza` is a ground kind
this constitution has always declared and had **never once laid**, not a tile
of it existed anywhere on the island, while 5,334 tiles of flagstone did. The
market town's square was paved like its side streets, which is why it read as a
wide street rather than a place. And 107 scattered verges is not a market; it
is 107 people standing along a road.

So the middle of Millbrook's rect, clear of its buildings, is **plaza**: 108
tiles, the only such ground on Tallyholm, and a stall may stand on it. It is
the one place in the world where citizen stalls stand **in the open, shoulder
to shoulder**, which is what a market is.

Same argument as the Lantern's pot (§16e): **you do not get people to gather by
forbidding the alternatives.** The verges are all still legal. The square is
simply the only place worth standing.

### 16e. The Lantern pays five per cent

The house pot brews at **1.05× xp**. Not enough to make a citizen's own pot
pointless; enough that a brewer near the Lantern walks in rather than past.

The alternative considered was removing citizen brewpots entirely so that every
brewer had to meet at the one public vessel. It was rejected, and the reasoning
is worth keeping: the brewpot is the only structure a citizen **builds**, the
only one a citizen **owns**, and the manual's whole argument is that *a house
ringed with brewpots becomes somebody's tavern, a meaning players assign*.
Take it away and everything on this island is authored, with nothing a player
makes that persists. It would also punish geography: a brewer at Cragfoot would
walk to the north road every batch.

**You do not get people to gather by removing the alternatives. You get it by
making the shared thing the best one**, and by a margin small enough that
choosing the other is still sane.

### 16b. A gonne is not a magic item

The handgonne asked for **four quick-stones**: the Wilds' ore, because it was
designed before this world had coal or brimstone, and magic was the only
"gambit" material to hand. A firearm made of magic is a wand with extra steps.
It is iron for the barrel, ironbark for the stock and brimstone for the
proofing now: the Crags and the Greenwood, and no errand into the Wilds.

**And the shot draws powder.** It was `iron ×1` and nothing else, a weapon
whose ammunition costs nothing has no supply line behind it.

### 16c. Gunpowder is the only thing that needs the whole island

Powder is saltpetre, charcoal and sulphur. **Charcoal** comes from the clamp at
Greenhollow (§8a), **brimstone is sulphur** and sits in the Crags, and
saltpetre was historically scraped from muck heaps and stable floors: a farm
byproduct, which is precisely the hole in farming.

So: **three of nitre, one of charcoal, one of brimstone.** One thing from the
farm country, one from the wood, one from the Crags, and the farm supplies the
bulk of it, which is why fields matter to an army.

`muck-heap` is worked with **farming**, the only gatherable on the island that
pays a farmer, and it stands in the farm country: the Sheepfolds, the goblin
pound, and the yards behind Hollybarrow. Seven heaps in three clusters, hand-
placed like every other seam.

It is milled in a **brewpot**, because a brewpot is what this world already has
for *put things in a vessel and wait*: no new verb, no new furniture, and the
house pot at the Lantern will mill for anybody who walks in.

### 16g. The beasts are part of the island's identity

`geographyHash` is what two nodes compare to agree they founded the same world.
It covers **every node**: id, type, kind and position, all 8,834 of them, so
every field tile, seam, place, holding, resident and lock-up is in it, and
**every tile**, both `blockedAt`/biome and `groundKindAt`, all 458,752 with no
stride. The waters, the sealed ridge and the market square are covered by the
tile half; the fields and the people by the node half. **Nothing hand-drawn on
this island can move without the identity moving with it.**

It did not cover **mobs**, and until v7 that was harmless: every beast came out
of scatter functions living in the generator itself, so you could not move a
wolf without changing the generator, and the generator's name covers that.

**v7 moved them into a table**, `worldgen-camps-v7.mjs`, 119 camps seating 614
beasts, precisely so a person could move a lair by editing two numbers. That
is exactly what makes it consensus-critical. Two nodes carrying different camp
tables would have shaken hands on an identical geography hash and then diverged
on the state root: caught, but a great deal later and far more confusingly than
at founding, which is the moment a mismatch is cheap to read.

Mobs are in the signature now, and the tag moved with it,
`EXPANSE7-GEO-V2`, because a signature that has grown a section is not the
same signature, and saying so is free.

**Measured, in separate processes** (the first attempt hashed twice in one and
got the memo back, which reported no change): moving one bear camp by one tile
takes the island from `9532eb06…` to `7b8466a6…`, and restoring the table
restores the hash exactly.

The same sentence as the note on `groundKindAt` above: **"free to edit" and
"two nodes can quietly disagree" are the same sentence.**

### 16h. A rostered trade has a roof

The one-trade-to-a-house rule (§13l) pushed Millbrook's delver out of the shop
it was sharing, and it came to rest **in the open on what is now the market
square**, which is worse than untidy, because the square is where CITIZENS
raise stalls, and a shop the town founded standing among them is unreadable.
You could not tell the world's delver from somebody's pitch.

A rostered trade is a shop and a shop has walls. The outdoor fallback stays,
because a trade nobody can find is worse than a trade in the open, but it will
not take the square.

**And the square stops at the shop walls.** `isIndoor` reads the plan's
interior marks and the market's shops are drawn with characters it does not
count, so three stall-houses had their floors painted as market square. A
square is open ground: no wall within one tile of it, which is a thing the
drawing can answer. 66 tiles, and all seven rostered stalls are indoors.

### 16i. Every kind is in the identity, and that was checked

`geographyHash` hashes every node as `id : type : kind : x,y`, every mob as
`id : type : x,y`, and every one of the 458,752 tiles' blocked, biome and
ground. The world holds **45 node types and 74 landmark kinds**, and all of
them are inside it.

**The `kind` term is what makes that true, and it is easy to leave out.** A
willow is not a node type: it is `kind: 'willow'` on a `landmark`. A signature
hashing only type and position would leave all 74 kinds invisible, and 816
trees could be turned into standing stones without the island's name changing.

Measured rather than argued, in separate processes: one extra willow smuggled
into the tree pass takes the hash from `9bc11832…` to `976723ca…`, and removing
it restores it exactly.

### 16j. Nothing a citizen builds can wall anybody in

A citizen can create exactly five node types at runtime: `cart`, `brewpot`,
`watchfire`, `fire`, `market`. **All five are in `_WALKABLE_BUILT`**, so none
of them blocks a tile and a ring of them is not a prison.

`canwall.mjs` derives that list from the engine source rather than trusting the
comment on it, so a sixth buildable that blocks would be reported.

### 16k. No enclosure may be sealed

A hedge with no way in is not a field, it is a decoration of one. Two passes
that each place correctly can seal each other: a furlong draws its ring with a
gate, and a holding, knowing nothing about fields, puts a wall across it.

The founding walks the island from spawn and **opens a way into anything
ploughed that the walk cannot reach**, removing whatever is actually in the way:
a hedge panel, a fence, or a tree. 279 ways this founding; **0 plots of 1,231
left unreachable.**

Three faults on the road to that, each concealing the next, and all three are
the same kind of mistake:

- It opened **one** blocker per pass against a cap of twelve passes, so it could
  never open more than twelve ways at all. With 180 plots shut in it opened its
  twelve and reported success. *A sweep with a ceiling below the size of the
  problem is a sweep that lies.*
- It could not remove **trees**, which are laid in a pass of their own, so a
  willow could shut a field the sweep had just opened.
- It ran in the **middle** of the founding and therefore only ever saw what came
  before it. The towns' fields are drawn afterwards, so it reported 279
  successful openings while 144 plots in Anchor's furlongs stayed shut. *A sweep
  that runs before the thing it checks is not a check.* It runs last now.

## 17. The bare-blade

A weapon whose damage is what you are **not** wearing. `bare: true` adds
`round(10 · ((40 − armourOf(you)) / 40)²)` to `maxHit`: ten when you stand in
nothing, four in a helm alone, one in steel, none in a full star suit.

**Why it exists.** §6aq repealed the armour tax and answered whether armour
*dominates*, the Flight Rule means a clad citizen cannot make anybody fight
them. It never answered the complaint it opened with: *"armour which only helps
is a checklist rather than a choice, everybody wears the best they own and
going without is a handicap."* This is the first thing in the world that pays
for going without.

**The price was already in the engine.** Since §6x-ii armour does not soak
damage, it lowers an attacker's CHANCE. So standing in nothing does not merely
forgo protection; it hands every enemy a far better roll. The weapon roughly
doubles what you deal and roughly doubles what you take. Nothing new had to be
invented to pay for it.

### 17a. What the duels said

Measured on the engine itself: two citizens, signed inputs, `nextState`, in
the Wilds, and validated first by a mirror match of identical citizens (17:13
over 30 trials, lengths 49 to 85), because thirty *identical* duels are one
duel and the first rig ran exactly that without noticing.

**Naked bare-blade against a quick-sword over a full star suit: 23% at level 40,
37% at 60, 30% at 80, 37% at 99.** It loses more often than it wins at every
level. It is an option, not an answer.

**THE CURVE IS NOT A LINE, and that is the finding.** A flat
`(40 − armour) / 4` gave +10 naked and +5 in iron, and the middle beat both
ends: naked won 40%, the same blade over an iron suit won **45%**. A weapon
meant to ask *"will you strip?"* was really asking *"will you wear medium?"*
Squaring it puts the whole bonus in the last few points of armour, and the
order came right: **naked 40%, helm alone 25%, steel 20%, full star 20%.**

Two things were also learned about the world as it already stood, both by
being wrong first:

- **Armour pays for itself.** An early rig with leaking state reported that a
  naked quick-mell beat full plate every time. It does not: 25–40%. A quick-mell
  *with* a suit beats a quick-sword with a suit **85%**. §6aq's assumption holds.
- **A duel is not the island.** Ticking Tallyholm costs 130 ms because it walks
  8,800 nodes and 642 beasts; combat reads two players and the genesis and
  nothing else.

## 18. The fall-stone

Rubble is what the mountain gives everybody. A **fall-stone** is what it gives
the citizen who finished a boulder: same rock, same swing, and the only
difference is that it was the last one.

It is the hood's design exactly: **head slot, absent from `ARMOUR`** so it is
worth nothing in a fight and a pure may wear one at the bare-blade's full
bonus, tradeable, and **the id stores the KEY, not the name**. So a citizen who
takes a name in year three is retroactively legible on every stone they broke,
including the ones they sold. Every one is therefore different, whose it was,
and which day of the world. The first ever broken, and the one that opened the
way, will be worth more than the fortieth, and that value is **history rather
than a rarity table**.

### 18a. The supply is not ours to set

There are at most forty-one, and the real number is the island's decision. The
South Pass opens on a five-stone tunnel, so **if the island digs the minimum,
five exist for all time.** Every stone past that is trophy-mining: a thousand
rate-limited strikes for an object that does nothing.

Whatever the count turns out to be, it is a fossil of one collective choice
made in the first week, and the seam is deleted afterwards. Nothing issues
another, ever.

### 18b. The lottery cannot be timed

The obvious rule: the last blow takes it, is gameable and openly so.
`n.struck` is public state, so a citizen reads 999 and swipes the thousandth,
and the whole endeavour becomes people watching a counter instead of digging.

So the claim is a **reservoir**: each strike replaces the holder with
probability exactly `1/struck`, which leaves the holder uniform over every
strike ever landed on that stone. Swing a hundred times and you hold a hundred
tickets. **Timing the final blow buys one chance in a thousand**, which is
strictly worse than turning up and working.

Measured: over 200 boulders where one citizen lands 999 strikes and a sniper
lands only the last, **the digger takes all 200 and the sniper takes none.**

The roll is the tick's beacon, which per §6ba advances at the top of the tick
over a digest of every input applied in it, including other citizens', so a
striker cannot know their own roll when they sign. A citizen digging entirely
alone can, and it does not help them: they are the only ticket either way.

`countedSuccess` was not used, and the reason is written on it: it is Bresenham
and **perfectly predictable**, which §6bn already records as the fault that let
a cook feed the doomed attempt a cheap fish.

### 18c. And it does not need you present

The stone goes to the reservoir holder whether they are standing there or not.
A citizen who dug for a week and logged off before the last swing has still
earned it.

## 6da. The cinder-crown

The dragon took it off a king. He came to kill it: regalia worked into a
war-helm, because a king wore his kingship into the fight and it made him the
odd one out, the marked man, the one the fire found first, and whether the
thing beside him held the line or slipped away is not in this file, and will
not be. The dragon keeps the crown as dragons keep crowns. **None of this is
written anywhere the citizen can read it.** The crown is drawn faithfully and
says nothing, like the island on no road; who he was is for the island to
invent, and it will do it better than a lore entry would.

It is **purely cosmetic**: worn on the head, **absent from `ARMOUR`** so it
soaks nothing and a pure may wear one at the bare-blade's full bonus, no
requirement to don it, no effect while worn. It is the first cosmetic here
that is **fungible**. The hood and the fall-stone are welded to whoever earned
them: the id carries the key, so a stone is legible as *yours* on every one
you ever sold. The crown carries nothing. Every crown is every other crown, so
the whole island holds the same picture of it: not *your* crown, not *that*
crown, just **the crown**, which is what a thing must be before a story about
it can be a story the whole world already knows.

### 6da-i. It is the thing wealth cannot reach, and the world will not price

No keeper buys it and none sells it: it joins the dragonbow, the old chain, a
sigil and a chart among the objects the world **declines to have an opinion
about** (§6l, §7.3a). Unpriced is not worthless: `worthRank` floats it to the
top of a spilled pile, above every priced thing, so in the scramble over a
dead dragon it is the thing a hand reaches for first. It does not alch:
`alchValue` reads the empty price and pays nothing, so the one faucet of gold
in the world cannot melt a crown down. A crown only ever moves the way
everything dearest here moves: **from the citizen who has it to the citizen who
wants it**, at whatever the two of them agree, and no coin can conjure one.

And unlike the dragonbow, **no vault or shelf refuses it** (§7.3a). The bow is
kept from the vault so its bearer cannot opt out of being hunted; the crown has
no such power to protect. It vaults, it stalls, it sells while its owner sleeps.
It is *made* to circulate: the first cosmetic built to be traded rather than
worn as proof, which is the whole of why it exists.

### 6da-ii. One dragon in thirty-two, counted, and it cannot be timed

The crown falls at **2,048 in 65,536: about one dragon in thirty-two**, which across a
world's life is a slow trickle: enough that several are loose at once and one
may be glimpsed on a bold citizen in the Wilds, never so many that it stops
being a rumour. Its rarity is doubled by the dragon's own: a thing that is not
one citizen's fight to begin with, on a twelve-hour tenure.

It is **counted per citizen**, exactly as the old chain, the goo-staff and the
graver are (§6bn, §6br), the killer's private `slain` tally, granted at the
promised rate and at a place in the count that is their own (§60g-ii). It is
emphatically **not** rolled on the
tick's beacon, and the reason is §6ba, the Reading Rule, which §18b records for
the fall-stone and which reaches here the same way: a beacon-judged drop could
be **timed**, hold the dragon at a point of life, read the public beacon, and
withhold the blow until a kind tick comes round, which turns one-in-thirty-two
into a certainty for a party with stacked broth and the patience to wait.
Counted, there is no roll at the kill to read, so no timing can bend it. The
only coordination left is to funnel every last blow to one citizen, and that
buys nothing but the knowledge that **between sixteen and forty-eight dragons
must fall to their hand**: a week and more of a fight nobody wins alone, for a hat that fights
no better than a bare head.

### 6da-iii. It falls where the stones fall

The crown drops to the **shared pile** where the dragon dies, beside the six
stones and the three sets of bones, and belongs to whoever lifts it (§6e). The
tally decides *that a crown appears*, never *who carries it home*. So the
citizen whose blow made it fall is not always the one who leaves with it: the
party stands over one thing that cannot be split four ways, exactly as they
stand over three bone-sets that can, and the crown is the one nobody agreed
how to divide before the dragon fell. The tally is private, read by no window,
so its crossing is a surprise even to the party grinding toward it: the crown
is simply, suddenly, in the grass. What happens next is between citizens, and
the world keeps out of it. It always did. That is what the crown is for.

## 19. The middle of the chain

Three skills went from raw thing straight to finished use. Farming got its
middle in §16 (the mill); these are the other two, and a third that was missing
a step nobody had noticed.

### 19a. The furnace, and why there is exactly one

`iron-rock` gave **`iron`**: a finished bar, ready for the anvil, so the
deepest supply chain in the world was also the shortest: strike the rock, walk
to the forge, done. The seam gives **`iron-ore`** now.

*(The first cut of this pointed the seam at `ore`, which was wrong and is
recorded because it is the kind of wrong that is hard to see: `ore` is the
generic of the FIRST founding, what the plain `rock` gives, from when there was
one tier and it was bronze. A seam giving the retired generic would have made
bronze stock and iron stock the same substance.)*

**One furnace**, at Cragfoot, on the outskirts. Three would have split one small
crowd into three smaller ones. And it is deliberately **not at the forge**: the
world has been saying the shape of this out loud since v6 in Cragfoot's own
crier's line, *"Mine here; the anvil is at Thornbury."*

Every bar is smelted there and nowhere else: `iron`, `quick-ingot`, `gold-bar`.
Bars are refused at the anvil and shapes are refused at the furnace.

**`smelt` is its own verb.** These were briefly folded into `smith` because it
saved teaching two windows and the SDK a new word, a reason to write code a
certain way, not a reason to tell a citizen that running ore into metal and
beating metal into a shape are the same act. Two trades, two places, two verbs.
The `RECIPES` table is shared because the ingredients genuinely are the same
kind of thing; only `SMELTED` says which door each goes through.

**What this is NOT.** It is not a haul with a prize at the end. A vault gives
goods back only at the counter they went into, but the 238 tiles between
furnace and anvil are flavour, and were briefly described here as economics,
which was romance.

### 19b. The fire is the fuel, and somebody has to keep it lit

Coal was an ingredient of the iron bar and of almost nothing else, while steel
gear took iron AND coal at the anvil, and steel itself was never smelted at all.
Three different answers to one question, which is how you can tell nobody had
asked it.

**One answer: the furnace burns.** A bar costs only its ore. The coal goes into
the furnace, by anybody, and while it burns anyone standing there may smelt.
One coal is 540 intervals; the fire will not bank past 3,600, so it cannot be
stoked once and abandoned.

That is the watchfire's design pointed at metal, and it makes a **job** out of a
vending machine. The fireman is paid **26 a coal**: the watchfire pays 20 for a
log, and coal is dearer by every measure this constitution already has (mining
21, hardness 2). *The first cut said twelve, which made the dearer fuel pay
less: the fireman would have been working for the greater good, and nobody does
that twice.*

And he is paid **1 an interval for attendance**, exactly as a firekeeper is,
because a stoke is a moment's work and standing there for the hour it burns,
so the crowd never finds it cold, is the actual job. The furnace has no owner,
so it credits whoever last fed it, and only while they are beside it. Walk off
and the fire burns on for everyone; you simply stop being paid to mind it.

### 19c. The sawpit, and the plank

Logs went to use with nothing between, and a plank already had **three buyers
waiting**: a citizen's stall, a citizen's brewpot, and the deck of the Millbrook
Bridge, whose keeper is *mending* it, and you cannot plank a bridge with a
round log. That last one was always slightly wrong and nobody noticed until
there was a sawpit to make it right. **The toll takes a plank now.**

One sawpit, at the Sawyer's Camp in the Deepwood: a place drawn in the first
week of v7 with a sawyer standing in it and nothing whatever to saw. One log
gives two planks, because the cost of a plank is the WALK, not the timber.

### 19d. Steel is a bar

The last incoherent corner. Every other metal in the world is smelted; steel
gear was forged straight out of **iron and coal at the anvil**, in nine
recipes, which is to say the anvil was doing the furnace's job, for the one
metal that is actually MADE rather than merely shaped.

Iron carburised in a fire is a bar like any other. `steel` smelts from one iron
at the furnace, and the nine recipes buy steel. **No recipe in the world burns
coal at an anvil any more**; the coal goes into the furnace, per §19b, and the
anvil only shapes.

The ladder is legible for the first time: `iron-ore` → `iron` → `steel`, each
step at the furnace, and the shape at Thornbury.

### 19e. Placing things in the right order, and what to do when you cannot

Three faults this founding had the same cause: a pass that runs before the
thing it depends on. They are recorded together because the answer is not
"order the passes correctly": the founding is long and it will grow, but
**make each pass able to correct whatever it finds.**

- **The sealed-enclosure sweep** ran mid-founding and never saw the towns'
  fields, drawn afterwards (§16k). It runs last.
- **The landmark trees** knew nothing of the seam table, so a dead tree stood on
  the mother-lode at 168,249 and the seam pass refused the seam and warned about
  it in a line nobody would read. **A seam outranks scenery**: ninety-six seams
  are the economy of this island and eight hundred trees are decoration, so if a
  piece of decoration is in the way, the decoration moves.
- **The holdings pass deleted every node in its footprint**, unconditionally,
  and it runs after the eighteen hand-drawn places, so a croft laid its
  vegetable patch straight through the apiary and took the pen's fence out from
  under the bees. It never asked whether the ground was reserved. **The whole
  reason for hand-placing is that each thing has its own place**: a holding may
  sweep a stump or a standing stone off its yard, and may not sweep away a
  building somebody drew.
- **The sawpit** tested what stood on its ground, which was not enough, because
  the Greenwood's oaks are sown afterwards and were never in the set. It
  RESERVES its four approaches now, and every later pass respects `taken`.
  Reserving is the only one of these answers that keeps working as the founding
  grows: correcting what you find needs you to run last, and only one pass can.
- **Two nodes may share a tile.** They are keyed by id, not by position, so
  nothing in the engine forbids it and nothing was checking: the apiary's hedge
  and hold5's vegetable patch both stood on 376,280, a croft's garden growing
  through a bee-garden's fence, invisible to every audit. **One thing to a
  tile**, resolved LAST and BY RANK: a place beats a work, a work beats a
  holding, a holding beats a field. The drawn thing wins, because that is what
  hand-placing is for: a place is eighteen buildings somebody sat and drew, a
  field is a pattern stamped over half a shire.

  Ranking rather than ordering, because there are **two separate
  place-drawing paths** in this founding and patching one of them fixed
  nothing. A rule that says who wins does not care who ran first.
- **The training yard** tested `onRoad` per tile and put its west wall hard
  against the lane. Clear of the road's EDGE now, not merely off its tiles:
  the same fault as a stall in a doorway.

## 20. Fires, yards and trees

### 20a. A burning fire cooks

Cooking's bonus lived at a `hearth`, and every hearth on this island is indoors
in a town, so the best place to cook was always somebody's kitchen, and the
fisherman on the quay carried the catch home. Anyone who has fished in a game
like this remembers the other thing: somebody calls for a fire, somebody lays
one, and a crowd cooks together at the water's edge.

**A watchfire that is burning now cooks like a hearth.** Not a rule about quays,
a rule about fires. The docks become the best cooking spot in the world only
because somebody chose to keep a fire there, and it works the same at the Wilds
edge or on the Downs.

**And the fire earns its keeper.** Without this the quayside fire is charity: a
firekeeper stands in the Greenwood because that is where the logs are, and
carrying them to the docks to cook other people's dinners is working for
nothing. He will not, and the fire will never be there. So a cook at a
citizen's fire pays that citizen **6 firemaking**. Site your fire where the
fishermen are and the fishermen are your income: the same bargain as a stall
on a road, which is placed for the traffic and for no other reason.

This is what makes *"fire plz"* something a firekeeper wants to hear.

### 20b. The training yard

Dummies for the melee and butts for the bow, in **one** walled ground on the
heartlands road: the peaceful country, before you venture out, which is where
a person ought to find out what they are carrying. One yard and not two:
separate grounds for archers and swordsmen would split a small population, the
same mistake three furnaces would have been.

**They are MOBS, not furniture**, and that is the whole trick: `attack`,
gambits, a drawn bow and the damage readout all work on them unchanged. A new
verb would have reimplemented combat badly beside the real one.

**A dummy is furniture, and had to be told three times.** `harmless` only ever
meant that its blows do not land: it still drifted a tile or two about its post
like every beast (two shuffled into one square and the yard's labels read
*"dibuttmy"*), still chose a target, still walked toward them, and still swung.
A thing you hit to READ A NUMBER must be exactly where you left it. It now never
wanders, never engages, and never answers.

**And a gambit may be tried on one.** §6af says the gambit is *"deliberately
NOT confined to PvP"*, which was true of the design and false of the code,
because it asked for a player target and nothing else. So the only way to learn
what your own gambit did was to spend it on somebody, which is exactly backward
for a blow whose whole point is choosing the moment.

The shape did not change: the yard's mobs are given **64-hex ids**, so
`targetId` names one without a second field or a second verb. A shape that
already fits is worth more than a tidier name.

No brand, no answering blow, no consequences of any kind: a straw man has
nothing to answer with.

**It teaches to level 20 and not one point after.** Past the cap a dummy still
reports the blow and pays nothing, which keeps the yard useful forever as an
INSTRUMENT, the only place to read your true max hit, feel a weapon, and try a
gambit before you risk it, without ever being a way to train. Measured: at
level 5 a blow deals 24 and teaches 24; at level 60 it deals 58 and teaches
nothing.

### 20c. Trees that are not timber

Every tree on this island could be chopped, so the countryside could only be
wooded where the world wanted woodcutting. A landmark tree is reached by no
verb, so a country can have trees the way a country does: **willows** at the
meres, **dead trees** in the Wilds and the Moor, **pines** in the Crags,
**wind-thorn** on the open Downs. 829 of them.

And the **avenue to Hollybarrow**: 44 oaks, both sides of the road, for its
whole approach. It is the only thing on this island that can mean nothing
except that somebody planted it, on purpose, for show.

*Two mistakes on the way, both about the same false assumption. Planting due
south of the town gave THREE oaks, because roads here are routed and not drawn
and the whole point of that is that they bend. Reading the road's immediate
neighbours gave six, because a road here is TWO TILES WIDE and 144 of 180 tiles
therefore look like corners. Measuring the run: how far the road reaches
up-down against left-right, gave the avenue its length.*

### 20d. A place may not seed a tier

The eighteen hand-drawn places could ask for resource nodes of their own, and
five of them were **gatherable trees**: two oaks and a heartwood at the Sawyer's
Camp, a heartwood in the Kingswood, a gallows-oak at the Ruined Tower.

The seam table's own tree clusters are **three, four and two** nodes. So those
were not decoration standing beside a tier: they were extra tiers, a fourth and
fifth place a woodcutter could stand that nothing sanctioned.

This island already carries two or three clusters per tier where a Schelling
point wants one. It cannot afford five. **A place may not seed any tiered
resource**: a forester walks to the seam and carries the logs to the sawpit,
which is what a sawpit is for.

*(One remains and it is deliberate: the Ruined Tower's gallows-oak is drawn into
the place's own rows rather than requested as a node, and a single tree deep in
the Wilds is not a cluster, nobody travels there for one log when a cluster
exists. If the rule is ever to be absolute, that is the one to take out.)*

## 61. The Moorgrave

Everything a citizen walks into on this island is small. A cottage is three by
four; the training yard is nine by six; the largest drawn place before this was
the Barrow Crown. **That is a world of rooms and no halls**, and a landscape
wants somewhere that takes a while to cross.

Twenty-nine by seventeen on the open moor, and it is placed where it is on
purpose: **thirty-one tiles short of the Gibbet King**, on the way to the worst
fight in the world and on the way back with the bones.

**The ossuary inside is the point.** Kill on the moor, bury on the way home,
consecrated, it closes a loop that had no middle. Without it this would be
scenery, however large.

**It is not the Boneyard again.** The Boneyard is bones lying in the open Wilds
where nobody put them. This is walled, gated, laid out in rows, with a
mort-house, a mourner and yews at the corners. Somebody dug these.

A grave and a yew are LANDMARKS, so a graveyard can be full of them without
being a tier (§20d). And the Moorgrave named its own ground: there are only
eighteen locales, so the nineteenth place had nowhere to stand with half a moor
empty. **A drawing may say `at`.**

### 20e. A dummy is furniture, and a gambit may be tried on one

**v8:** Since §65d any beast may take a gambit, and a dummy takes the real move rather than one ordinary blow.

`harmless` already meant a dummy's blows never landed, but it still **chose a
target, walked toward it and swung**. That is a beast pretending to be
furniture. Two of them shuffled into one square and the yard's labels read
"dibuttmy".

A dummy and a butt now take no action at all and never move, by either path:
not the wander that drifts every beast about its post, and not the pursuit that
brings a beast to the citizen who struck it. **They take hits and do nothing
else, forever.** Measured: forty intervals of being hit, zero tiles moved, zero
damage dealt, no action taken.

**And a gambit may be spent on one.** The rule already allowed it, the note on
`gambit` says it is *"deliberately NOT confined to PvP"*, but the input SHAPE
demanded `hex64`, a player's key, so a strike at `yard-dummy-0-1` was thrown out
before the rule was ever consulted. **Two halves of one permission, disagreeing
quietly**, and the effect was that the only way to see what your own gambit did
was to use it on somebody. That is exactly backwards for a thing you are meant
to spend carefully. The yard is where you find out.

### 20e-ii. And the window could not send it

§20e granted the gambit on a dummy, the input shape took a mob id, the rule
took one and the apply path took one. The window read the armed gambit **on
the citizen branch alone**, so a press on a butt fell through to `goForMob`
and swung an ordinary blow, and the yard, the one place in the world built for
finding out what your own gambit does, was the only place it could not be
spent. Reported as *"the gambit does not work on the butt in the training
area"*.

Two halves of one permission disagreeing quietly, which is the fault §20e
itself describes, one layer out.

- The LEFT press spends it, walking into reach first if it has to: a dagger's
  gambit reaches one tile and a butt is across the yard, and a press that
  merely refused would be the window asking somebody to stand in the right
  square before giving an order.
- The RIGHT press offers it by name and sends nothing, because §7ek holds
  here too, and the row is absent when there is nothing armed.
- A goblin is **not** a yard target. §20e grants the dummy and nothing else,
  so the window says so and leaves the arm set, rather than filing a deed the
  pillar discards without a word.

**And the log named the wrong one.** The yard has two targets and the
announcement read "strikes the butt" for both, so a gambit spent on a pell
told the world somebody had hit the butt.

### 20f. Wystan Yardmaster

Every keeper on this island is an unarmed brown figure, and one of them teaches
people to fight. A newcomer meets him before they own anything, so he ought to
look like the reason to stay: plate, a crested helm, and an **iron flail**,
a weapon this island cannot forge at all.

A beginner sees a legend. A citizen who has been to Thornbury sees a man with a
museum piece. **Both readings are correct, and that is the joke.**

### 20g. Interaction does not belong in the drawing

Five handlers written this founding: the furnace, the sawpit, the mill, the
altar and the rockfall, were placed inside `drawScene` instead of the click
path. Every one of them ran its logic **on every animation frame**, calling an
`adj()` that exists only in the click handler, and threw the moment one came on
screen. A citizen crashed the window by WALKING PAST a thing.

The throw was a mercy. Had it not thrown, `send()` would have fired sixty times
a second: stoking, smelting, sawing and grinding on repeat.

It also explains a report of swinging *"every tick, maybe faster"* at an
incursion. **The engine was innocent**: measured against a real one with a
horn-bow, the gaps between landed blows were 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 4, 2,
a mean of 2.10 ticks and exactly the weapon's cadence. What was fast was
`feed()` and `flashClick()` firing per frame from the drawing loop.

### 61a. Iron railing

The Moorgrave was drawn with the town-boundary node because it was the only
long boundary the vocabulary had. **That node is a town's defence work**: the
thing Norwick keeps a watch on, and a churchyard is not a fort.

`railing` blocks like a wall and reads like a fence: uprights, a top rail, and
daylight between them. **You can see through it, which is most of what a
graveyard wall is for.**

### 61b. Everything must be drawn

A node type or landmark kind the window cannot draw is a thing that is in the
world and invisible in it. Audited against the founding rather than by eye:
**46 of 46 node types named, and every mob.**

Twelve landmark kinds were added and never drawn, the willows, the dead trees,
the pines, the thorns, the graves and yews, the peat and withy stacks, and
would have fallen through to the default. The **scree-imp** drew nothing at
all: four of them live in the South Pass rockfall, so a citizen a week into the
dig would have been bitten by empty air.

The seventeen names still unmatched are all **keeper** kinds (banker, collier,
drover…), which the window draws as people rather than by trade. That is the
intended behaviour and not a gap.

`windrawn.mjs` performs this audit from the built world, so a kind added later
and never drawn will be reported.

## 22. One Schelling point per tier

The seams were made few and findable on purpose: 94 nodes where the old
scatter had 653, because scarcity only makes a MEETING PLACE if there is one
place. Three tiers had drifted into two and three clusters apiece: iron in
three, quick-rock in two, the plain tree in three. **That is not scarcity, it is
the same scarcity divided, and it buys nothing.**

Nineteen nodes moved into their tier's main cluster. Every tier now stands in
one place, with a single deliberate exception: **the plain tree keeps its
Hollybarrow pair**, because a starter tier beside the first town a newcomer
reaches is a second point somebody chose rather than drift.

## 23b. The bridge the windows could not see

The Watersmeet deck was made a rectangle in the generator (§7v) and reported
fixed. A citizen walked there and found **no bridge**, because the fix went into
the world and not into the mirrors, and then a tile-by-tile comparison found a
second, older fault underneath it.

`onBridge4` branches on `b.tag !== 'brm'` to decide whether a crossing spans
east-west or north-south. **The windows' bridge list carried no `tag` at all**,
so the test was true for all five, and the Oxenford, which crosses a march
running east-west and must therefore be spanned north-south: was spanned the
wrong way round. Ninety-three tiles where the pillar said bridge and the citizen
saw water.

The generator has always tagged them. The mirror simply dropped the field, which
is **the quietest way for two implementations to disagree: not a different
answer, an absent question.**

Measured after: 1,845 bridge tiles compared, **0 disagreements**.
`bridgecheck.mjs` keeps it that way.

## 23a. A waymark is for a junction

The waymarks survived the cut of §23 because a mark at a road bend looked
purposeful: somebody puts a stone where the way turns. Measuring it said
otherwise.

One was placed at **every bend**, and a routed road bends constantly, so a
winding stretch collected a mark every few tiles. **133 of them, median
nearest-neighbour distance five tiles, minimum one, and seventy of the
hundred-and-thirty-three with another inside six.** Whatever that is, it is not
"one thing every thirty-five tiles of road".

A mark means SOMETHING HAPPENS HERE: a fork, a ford, a boundary, a pass. So a
bend now qualifies only if nothing else has been marked within **twenty-five
tiles**. That cuts a winding lane to a single mark and leaves the junctions,
because a junction is a place a road actually turns *toward somewhere*.

**133 to 49; median spacing 32 tiles; no two within 25.**

## 23. The generic scatter is off

Every other placement on this island is a hand-written table: the seams, the
camps, the holdings, the fields, the works, the residents, the places. One
scatter was left, and it filled the countries with "things" so the land would
not read as empty. **It read as generated instead**: three carts abreast, four
wells fenced into a two-by-two, a standing stone every few paces of nothing.

The distinction that decides it: **a tree can stand anywhere and read as
landscape, because nobody put it there. A cart cannot.** A cart is evidence of a
person, and evidence of a person in a nonsensical arrangement is worse than bare
ground: it announces that the world was generated, which is the one thing this
island is trying not to say.

So the generic scatter is off: the carts, haystacks, crates, gibbets, bone
piles, eel racks, sunken walls, spoil heaps and stumps that nobody placed. What
survives is hand-drawn or unique: the spider's web, the dragon's burnt ring
and glass, the Drowned Bell, the capes, the mills, the charcoal clamp, the
orchards, and everything inside a drawing.

**And the country got trees instead**, which is the one kind that never looks
placed by a machine: 801 became **1,916**. The heartlands and the fens had no
landmark trees at all: their texture was carts and hurdles, which is precisely
what looked wrong, and now carry hedgerow oaks and fen willows in the ones and
twos a farmed country actually has.

## 24. A country wants a creature of its own

Four species did all the work across seven countries: 168 goblins, 166
skeleton-knights, 113 wolves, 64 trolls, and they overlapped so completely that
none of them belonged anywhere. Skeleton-knights in the Wilds **and in the
meadow outside Anchor**. Trolls in the Crags **and** the Wilds. Goblins in the
Fens **and** the heartlands. Walk anywhere and meet the same four things.

Meanwhile **the Moor held the Gibbet King and two sheep.**

Seventeen camps moved home: goblins to the Fens, skeletons to the Wilds, wolves
to the Greenwood, trolls to the Crags. **No hostile camp is seated in the
heartlands at all now**, which is what a starting country is for, and what the
training yard standing in it already implied.

And five creatures that belong somewhere. **None of them drops anything new**, and
that is fine: a creature that exists so the Fens do not feel like the Downs is
doing a job, the same argument as the landmark trees, one layer up.

- **boar**, the Greenwood. Heavy and short-sighted, and it charges: the one
  beast in the wood that comes at you rather than waiting to be found.
- **mountain-goat**, the Crags, and **harmless**. The island had exactly two
  things a pure could train on and both were at sea level.
- **carrion-crow**: the Moor. Weak alone, always in numbers, over a country of
  graves.
- **fen-adder**: the Fens. Small, low, and it bites hard for its size.
- **barrow-wight**: the Moor, and the reason to be careful there.

## 25. Holy water, and the thing it lets you kill

An ossuary paid experience and nothing else, so consecrated ground was a better
*rate* rather than a *place*. **Ten bones buried in it now give a flask of holy
water**: counted on the citizen and not the node, so a burial at the Moorgrave
and one at the monastery are the same errand and neither can be farmed alone.

It is the only thing in this world made by an act of respect rather than by
labour.

**And the barrow-wight is warded.** Every blow lands for ONE unless the citizen
striking it carries holy water, and the flask is spent when the wight falls.
Measured with a quick-sword at level 90: **2 damage in sixty intervals without a
flask; 66 and a kill with one.**

**It is the only gate in this world that is not a level or a tool.** You cannot
buy past it, smith past it, or out-level it. You go and bury the dead first,
which is a strange requirement, and the point: the Moor is a country of graves,
and the thing that walks there answers to the only courtesy anybody ever paid
it.

What it carries is **grave-silver**: worth seven hundred, made by nothing, mined
nowhere, and reachable only through the ossuary.

### 24a. A folded flock

Fifty-two sheep loose across the Downs, and **a sheep on an open hillside is
wallpaper**: you walk past it, kill one in passing, and it means nothing.

The Sheepfolds have stood since the first week as **six empty pens with a
shepherd beside them**. Six empty pens. Twenty-one head are in them now, on a
tight radius so they stay in the pens they belong to.

Same argument as the goblin pound and the training yard: **a thing behind a
fence is a destination, and a thing roaming loose is scenery.**

*(And the fen-adders were seated on the DOWNS, four of them, in the wrong
country, by the very pass that was meant to give each country its own. The
seat-picker read ground kind where it should have read biome. They are in the
fens.)*

### 25a. And the pound means more than it did

When wild goblins were seated in the meadow as well, a penned goblin was just a
goblin with a hedge round it. **The heartlands hold no hostile camp now**, so
those are the only goblins in the home country and the fence is the whole
story: somebody caught them, and somebody is guarding them.

It is also the safest fight on the island, a real beast, cornered, with four
guards standing over it, which is what a newcomer wants and what the training
yard down the road cannot give. The same argument as folding the sheep: **a
penned thing is a place; a thing roaming loose is scenery.**

## 26. The spade

Prowess came from melee and from nowhere else, so a citizen who wanted a strong
arm had to want to be a fighter, and the only arm in the world was a fighter's.
(This section was written when strength was its own ladder and every point of
it dragged hitpoints along; §5j made those four one number, so there is nothing
left to drag.)

Digging is the obvious answer, and this world already had two things worth
digging: the muck heaps of the farm country and the rockfall shutting the South
Pass. A **spade** in the hand instead of a sword turns a shift at either into
strength.

It is a poor weapon (`hit 0, every 3, acc −8`), it comes off a barrow-wight
about **one kill in eleven**, and using it costs a citizen their weapon slot.
(Written here and in the engine as "one time in six thousand" for as long as
both existed. The table says 6144 out of a `DROP_DEN` of 65536, which is one in
ten point seven, and it is COUNTED rather than rolled, so it is exact. The cost
of a spade is the wight, which is a real fight at ninety-five health; it is not
the finding.) Measured
over 200 intervals at a muck heap: **barehanded, farming 96 and one nitre; with
a spade, farming 384, STRENGTH 136, and eight nitre.**

It also gives grave-silver company. Silver is a store of value and nothing else,
which is a fine thing for a haul to be, but a wight that drops only money is
a wight worth killing once.

### 26a. And the Barrow was a farm

Forty-six skeletons were raised around the mound's edge and came out shoulder to
shoulder: **a fence of skeletons**, which reads as a spawner rather than as a
haunting. Twelve are raised now and eleven stand.

The Barrow is the one dangerous thing in the safe country and it works by being
UNEXPECTED, not by being crowded. Three or four among the stones is more
frightening than forty, because forty is obviously a farm.

### 26b. A table rewritten from a derived list loses what the derivation missed

§22's consolidation rebuilt the whole seam table from the *built world*, and
dropped every kind it had no cluster rule for. **The seven muck heaps simply
vanished**, and with them saltpetre, and with that gunpowder, and with that
every shot the handgonne fires.

Nothing failed. No audit fired. The world founded cleanly with an entire supply
chain missing, and it was found only because a spade needed somewhere to dig.

## 27. The siphon

A brass tube on a pump, and what comes out of it sticks and keeps burning.

Fire is the one thing in this world already written to go **round** armour: the
dragon's breath takes no soak and the note on it says so in as many words, so a
weapon that throws fire inherits that and needs no new rule. `pierces` is the
flail's word for it, used here unchanged. Reach **two**, because you do not
stand next to something you are setting alight, and `burns`, so it goes on
burning after the blow.

Measured over 40 intervals against a citizen in a full star suit: the siphon
deals **51 at one tile and 51 at two**; a quick-sword deals 32 adjacent and
**nothing** at two.

The cost is brimstone, six of it, the Crags' scarcest thing, which until now
was spent on nothing but endgame plate. **It is not a gonne**: a gonne is a bang
and a ball and a supply line three countries long. This is a nasty short-ranged
thing a citizen builds once and carries forever, and it answers armour rather
than distance.

### 27d. A spade does not dig like a hatchet

The gather animation chose its tool from the node's FAMILY: rod for fishing,
pick for rock, and **axe for everything else**. So digging a muck heap drew the
citizen swinging a hatchet: the one trade that pays a farmer looked exactly like
felling a tree, and the spade that pays strength looked like nothing at all.

A spade now has its own motion, long haft, broad blade, a low steady lift with
earth on it, and bare hands have theirs, a reach and a scoop with no haft.
Three ways of working three things.

**And the muck heap itself was never drawn.** A node type, gathered, paying
farming and strength, and it drew NOTHING, so a citizen who walked to the only
nitre in the world found bare grass. 47 of 47 node types are drawn now, checked
against the built world by `windrawn.mjs`.

### 27c. And the siphon eats

A weapon that pierces plate at reach two and costs nothing to swing is a weapon
nobody puts down. So it burns **brimstone, one measure to every eight blows**,
and a dry siphon does not light at all: the action ends rather than swinging
for nothing, so a citizen finds out at once. A blow is a swing, landed or not,
on a beast or on a citizen, and a gambit counts as one.

That gives the Crags' scarcest thing an ongoing buyer instead of a one-off, and
it means a long fight has a bottom to it. Measured: **53 damage in 40 intervals
fuelled, 0 dry.**

It teaches **attack and strength**, not ranged: it is a reach-two melee weapon
like the spear, and a siphon is a thing you spray at somebody close rather than
loose across a field. It takes no nitre: powder is the gonne's, and one weapon
per supply line is the point of both.

Its gambit is `now`: **no flurry, no volley, one sustained gout, out of
rhythm, when you decide.** A flurry belongs to a dagger and a volley to a bow.

*(The dry guard went into the mob path alone at first, so an empty siphon still
burned citizens: the same one-path-of-two mistake as the wight's ward and the
smelt rule. A weapon that needs fuel needs it against everything.)*

### 27a. The spade digs for prowess and nothing else

The spade also doubled what it dug, which quietly made it a **nitre** tool: 240
saltpetre an hour from one digger, against a powder economy built on a scarce
farm byproduct. A spade is for strength. What it digs comes out at the rate
hands do, and the citizen pays their weapon slot for the muscle.

*(Prowess at a muck heap works out near 4,000 an hour before vault runs, which
is under melee. It cost no hitpoints when hitpoints was a skill, which was the
whole point of it then; §5j made the frame flat, so what it buys now is simply
an arm without a fight.)*

### 27b. There is no mob in a duel

Adding the dummy flag to "the teachMelee call sites" caught one in the
**attackp** path: citizen against citizen, where no mob is in scope at all. It
threw a ReferenceError on **every PvP blow**: a crash in the middle of the only
fight this world takes seriously, found by a test that was looking at something
else entirely. A citizen is never a dummy.

## 28a. The third great arm

The great tier had a **sword** for attack and a **crossbow** for ranged, and
nothing for strength. That was invisible while mells were gated on attack, and
glaring the moment they were not: a citizen who trained strength alone had a
ladder that stopped two rungs short of the world.

**`great-mell`**, strength 70, `hit 16`, `acc −10`, `breaks`, `burns`; eleven
quick-ingots, twenty-four brimstone and a heartwood haft. It keeps the mell
line's whole character: the biggest blow in the world, bought with the worst
accuracy in it.

Measured at attack 1 / strength 75, a citizen may wield all three mells and
neither sword; at attack 75 / strength 1, both swords and no mell. **Two
ladders that reach the top and never cross.**

**And the great line is not quickmetal.** The mell was drawn first in
the blue of quickmetal and read as a quick-mell with a bigger head, but every other great
arm on this island is near-black steel with molten orange running in the
cracks, because brimstone is what quenched it. **The recipe said so all along;
only the sprite disagreed.** A family that shares a material should look like
it, and twenty-four brimstone is not a thing you can paint blue.

And it settles a rule that had been true by accident: **every brimstone arm
burns.** The great sword, the great crossbow and the siphon all carry `burns`,
and now so does this, brimstone is the world's fire, and anything quenched in
twenty-four of it comes off the anvil still smoking.

## 28. A mell answers to prowess

Every mell was gated on **attack**, which is the finesse stat, and a mell is
the one weapon in the world that has no finesse: `acc: -12`, the worst accuracy
on the table, bought with the largest blow. **It was asking for the exact
quality it does not have.**

It also left a build with nowhere to go. The spade (§26) gave strength a way to
rise without fighting, and a citizen who took it had nothing worth wielding at
the end of it, because every weapon in the world wanted attack. **A strength
pure can pick up a mell now**, which is what a strength pure would pick up.

Measured: at attack 1 / strength 60 a citizen may wield the steel and star
mells and nothing else; at attack 60 / strength 1 they may wield the swords and
neither mell.

No new item was needed, which is the argument for doing it this way. A weapon
invented to serve a build is a patch; a weapon whose requirement was simply
*wrong* is a correction.

*(The siphon stays on attack 60: it is a sprayed weapon that wants a steady
hand, and it is already the answer to armour. One build does not get every
answer.)*

## 29. A town, not three terraces

Oxenford was **one long rectangle spanning the town's full width**, chopped into
rooms by partition walls, with doors punched along its bottom edge: then a
straight street, then another terrace, then another. Every building shared its
neighbours' walls, every roofline was identical, every door faced the same way,
and every street was a horizontal gap of uniform width.

It read as a spreadsheet with a hedge round it. Held against a map of Varrock
the difference is not detail, it is **kind**: Varrock's buildings are separate
structures of wildly different sizes at different setbacks, with lanes that bend
round them.

Rebuilt on five rules taken off that map:

- **Separate footprints.** Every building has its own four walls and ground
  between it and the next. Nothing shares a wall with anything.
- **Sizes that differ wildly.** A 4×3 cot beside a 9×6 hall. Eleven identical
  rooms is a barracks; a town has a big house and a shed.
- **Broken alignment.** One sits back from the lane, its neighbour juts forward.
  No two doors on a line.
- **Lanes that bend**, fork, vary in width and dead-end. You navigate a town;
  you do not scan it.
- **An anchor and a square.** The hall holds the north; the fountain and its
  open ground sit off-centre, where a ford road would put them.

**The validator earned its keep three times.** `checkPlanConnected` refused the
drawing at (330,307), then (333,308), then (346,308): a cot I kept trying to
put in the southern band, which is water and blocked ground. The old plan had
left that whole band empty and never said why. The lane runs south to the ford
now and nothing stands on it.

Measured after: **0 of 72 town rooms sealed, 0 stalls unseated or misplaced.**

### 29a. Two more drawings before it was right

The first rebuild got the principle and missed the execution: lanes four and
five tiles across, which reads as a courtyard, and nothing dominating, 7x6
beside 6x4 beside 5x4 is one register, not a town. Four of its seven buildings
had no keeper, which is §16's fault committed again in a town built to fix a
different one.

The second drawing is nine buildings from **13x7 down to 3x3**, a keeper in
every one, lanes one tile wide, three streets running north-south and one across
the width, and the forge on a dead-end spur. **Four of them had no door**: I
drew sealed boxes, and the east-west lane ran straight through the smithy's
wall. `checkPlanConnected` named all four by name and coordinate.

### 29b. A lane is a lane

Two rules widened every street in turn, and each looked right until it was
drawn. `townPaved` first flagged anything within one tile of anything BUILT:
fine for three long terraces with wide bands between them, and for scattered
houses it makes the whole interior **one sheet of flagstone**. Corrected to pave
every ',' and its four neighbours, but **a room's floor is ',' too**, so the
ring around every building paved as well and a lane drawn ONE tile wide came out
THREE.

A lane is a ',' that is not indoors. Nothing else. **The grass comes right up to
the wall, which is what it does in a town.**

### 29c. Millbrook, and the anvil that should not have existed

Oxenford's second drawing gave it a smithy -- 's' and 'A' -- which put a
**SECOND ANVIL** on an island whose own crier says, at Cragfoot, *"Mine here;
the anvil is at Thornbury."* One anvil is a rule this world states aloud and
builds a two-hundred-tile errand around; a drawing does not get to quietly add
another. Oxenford has a wheelwright now: a hearth, a bench and a man, no forge.

Millbrook is thirteen buildings from a 14x7 market hall to a 3x3 shed, round
four sides of an open square, with the great road running two tiles wide between
the gates and every other lane at one. **The middle is left empty on purpose**:
7k lays plaza where the centre is open and clear of walls, and that plaza is the
only ground on Tallyholm a citizen may raise a stall on.

*(Written first over `PLAN_ROOMS.millbrook` -- the stall seater's room list,
which carries the same key in the same file -- which took `LEGEND_V6` out of the
module's exports and stopped four worlds founding. Two tables, one key, and no
error until load.)*

### 29d. What "terrain has sealed off" actually means

Millbrook was attempted three times and refused three times, each with the
message *"terrain has sealed off N essential(s)"*. **The terrain under Millbrook
refuses nothing.** Mapped tile by tile across the whole 52x36 seat: not one tile
of water, not one blocked. The message names the wrong cause, and I redrew whole
quarters twice on the strength of it.

`checkPlanConnected` floods the WORLD, after every other pass has run -- the
roads, the hedges, the field ring, the holdings. A drawing whose door opens onto
a tile another pass has since filled is cut off, and the loader calls that
terrain.

`planlint.mjs` was written to answer the drawing's own half of the question: it
finds the connected components of a plan and names every essential not on the
main one, in a second, without building a world. It clears all ten current towns
and it cleared the third Millbrook -- which the loader then still refused,
**which is exactly how the two halves were told apart.**

It was not the world's blockers either. Mapped: **zero foreign nodes inside
Millbrook's whole 52x36 footprint.** Reading `checkPlanConnected` gave the
answer the message never did --

- the flood passes through `.`, `@`, `,`, blank and QUAY **only**. Furniture is
  not walkable: a hearth stops it as surely as a wall.
- an essential is stranded unless one of its **four orthogonal** neighbours is
  in the flood. Diagonals do not count.

So the three houses that failed all had **furniture standing in the doorway** --
a hearth on the tile inside one door, a table inside the vault's. A room whose
threshold is furnished is a room with no door at all, and no amount of redrawing
the quarter would ever have found it.

`planlint.mjs` is a faithful replica of that function over the drawing alone. It
clears all ten towns, and on the failing draft it named **the same six
essentials the loader named**. With furniture kept out of every doorway and a
spur carved from each door to the nearest lane, it went to zero -- **and the
loader accepted the drawing first time.**

### 29e. A drawing and its room list are one thing in two files

`PLAN_ROOMS.millbrook` names the interiors the stall seater may put a rostered
stall in, and it still held the six shop-fronts of the four-a-side Millbrook.
The third drawing leaves that ground OPEN -- so the seater found no room at any
of them and dropped **five rostered stalls in the middle of the market square**,
in the open, which is the one thing 7k says a rostered stall may never be.

Nothing in the loader said so. `check-stalls` reported zero unseated and zero
outside their town, because they were seated, and they were in Millbrook. They
were simply in the wrong kind of place.

**Redraw a town and the room list must move with it**, and no audit couples
them. Two more faults sat behind it:

**A room finder must stop at the door.** The first one flooded interiors and ran
straight OUT through the doorways, so a house and the street it opens onto came
back as one room. A DOOR is a floor tile with wall on both opposite sides;
flooding without ever stepping on one gives seventeen rooms in Millbrook,
seventeen in Anchor, seven in Oxenford -- the exact counts drawn.

**And a shop must be left empty.** A room qualifies to hold a rostered stall
only if it holds none of vault, store, anvil, smith, keeper, waystone, well or
fountain -- *and a stall brings its own keeper*. "A keeper in every house" was
the right lesson from Oxenford and the wrong rule here: it disqualified all
seventeen rooms at once, so the seater fell back to the ring round the wall and
five stalls stood in the open market square. Twelve ranges are left unkept now.
They are not empty rooms; they are the shops, waiting for the trade the roster
puts in them.

Measured: **all five of Millbrook's rostered stalls stand indoors.**

### 29f. A rule learned in one town is not a rule

Millbrook needed rooms left unkept, because a rostered stall brings its own
keeper and will not seat in an occupied house. Anchor was drawn the same way --
and **6am puts EVERY specialist stall at Millbrook**, so the market has one
answer and one journey. Anchor gets no rostered stall at all. Nine of its
seventeen houses were emptied for traders who are never coming, and **twelve of
seventeen stood with nobody in them**.

The number mattered in Millbrook too: six unkept rooms left two stalls in the
open, twelve left seven houses empty, **nine is right** -- five stalls indoors,
one spare, everybody else at home.

### 29g. A drawing's later strokes overwrite its earlier ones without a word

Anchor's east house was drawn with a door in its south wall, and the gaol's
curtain -- laid afterwards in the same drawing -- ran straight over that wall
and the doorway with it. A house with a keeper and no way out. `planlint`
named it before the loader ever saw it; its door opens west now.

### 29h. Twice is a pattern: no town plan may hold an anvil

Oxenford's second drawing was given a smithy, which put a second anvil on an
island whose crier says *"Mine here; the anvil is at Thornbury."* Anchor's
drawing did the identical thing. **Once is a slip; twice is a rule that was
never written down.** It is written now: a town plan may not contain `A` or
`s`. Anchor has a chandler instead.

### 29i. Two vaults that close are one vault drawn twice

Anchor's counters were `qBBB` -- three vault tiles shoulder to shoulder, which
is a row of desks rather than a vault -- with a fourth twenty tiles away in the
gaol. **Varrock's east and west vaults are a journey apart, and that journey is
the whole reason it has two.** One counter in the keep, one in the far
south-west: **28 tiles**, the longest walk the drawing allows.

*(The towns are not too small. 52x36 is a good size for Anchor. What was small
was the distance between things that should be far apart.)*

### 29j. Thornbury: the forge is the town

The island's only anvil sat in the middle terrace band **between a bed and a
barrel** -- the single most important object on Tallyholm, drawn as furniture
in a row of cottages.

The forge is 11x8 now, alone in its own yard inside the wall, the largest
building in the town by a long way, with everything else standing outside
looking at it. A citizen who walks two hundred tiles on the strength of
Cragfoot's crier should arrive somewhere that looks like the reason.

### 29k. Draw a town the way it is walked

Four towns were drawn houses-first, doors by hand, lanes afterwards -- and every
one cost several passes to the same three faults: **a door a later stroke
overwrote, furniture set on the threshold, and a door opening onto ground no
lane ever reached.**

The order was wrong. A town is a set of STREETS with buildings put along them.
`townkit.mjs` lays the lanes first, then each house chooses the wall with the
most street against it and puts its door there, and refuses to place furniture
within a tile of that threshold. **It cannot commit any of the three**, and it
throws by name -- *"no lane touches this house at 3,27"* -- before a world is
ever built.

Cragfoot's own lesson came out of that refusal: nothing stands below the last
retaining wall, because that band is three rows deep and **a house needs three
for itself and a fourth for the street it faces.** Two cots were drawn there
anyway; the kit named them. The lower terrace is the town's approach now -- open
ground, a fire, and the road out to the seam.

### 29l. One table, two readers, and a lane that looks like a floor

`PLAN_ROOMS` has two readers wanting different things. The stall seater treats
it as *"rooms a rostered stall may stand in"*, so the redrawn towns listed only
the ones left unkept. But **`isIndoor` reads the same table** to answer *"is
this tile inside a building"* -- and the paving consults it, so **every room not
listed was outdoors as far as the world was concerned, and its floor was
flagged as street.** Listing every room satisfies both: isIndoor gets the truth
and the seater filters by what is occupied, which its `busy` test was always for.

The lists are generated by `roomfind` rather than typed, so a redrawn town's
rooms cannot drift from its drawing again.

**And the same character fooled the chart.** `ROOMY` holds `,`, which is a
room's floor AND -- in every redrawn town -- the street outside it, so
`buildingsOf` ran from an interior straight out through the doorway and along
the lanes. Anchor came back as **one building, 49x32**; Cragfoot as **none at
all**. Stopping at doors: Cragfoot 0 to 12, Anchor 1 to 18, Millbrook 7 to 18,
Thornbury 9 to 15.

*A lane drawn with the same character as a floor is indistinguishable from a
floor to anything that does not know where the doors are.*

### 29m. Eastmere, and two rooms nobody could ever enter

The port was three terrace bands with the sea to the east -- a town whose whole
reason is the water, arranged so that almost nothing faced it. A port is a ROAD
ALONG THE WATER with the town pressed against it: the quayside street runs the
length of the shore, three ways lead down to the jetties, warehouses on the
quay, houses behind, cots behind those.

*(The first draft laid its warehouses straight across the jetties and took six
of the twenty-one deck tiles -- a later stroke over an earlier one, and this
time over the thing the whole town is for.)*

**And listing every room found two that had never been enterable.** Oxenford has
a 3x1 interior with three pieces of furniture in it and a 2x2 with four: no tile
to stand on. They were sealed from the day they were drawn and no audit could
see them, because `PLAN_ROOMS` listed only shops and the door audit only checks
listed rooms. **A room needs a tile with nothing on it** -- and an audit only
finds what its table lets it look at.

### 29n. A fact about one town is not a rule about towns

Millbrook needed rooms left unkept so its rostered stalls could seat indoors,
and that was written down as *Millbrook's* lesson. Eastmere was then drawn with
a keeper in every room and **its fishmonger stood in the open** -- the identical
fault, one town later. Two quayside rooms are empty on purpose now.

This is the third time a rule learned in one town has failed in the next: the
anvil (7as, twice), the unkept shops (7aw, now twice). **Any town holding a
rostered stall needs a room with nobody in it**, and that belongs in the drawing
kit rather than in a memory of Millbrook.

### 29p. A room with nobody in it was invisible to every check

`planlint` guarded ESSENTIALS -- keepers, vaults, stores -- and pronounced
Oxenford sound. Oxenford has a room holding a barrel, a table and a hearth and
**no keeper at all**, sealed since the day it was drawn, and nothing was ever
looking at it. The door audit saw it only because 7bd finally listed every room.

**A room a citizen cannot enter is a fault whether or not anybody lives in it.**
The linter reports every unreachable FLOOR tile now, and names essentials
separately as the worse case. Run against the ten towns it finds:

    oxenford    11 unreachable floor tiles
    eastmere     8
    cragfoot     6
    thornbury    4

Three of those four I drew myself, with a tool that guarantees every house a
door. **A door is not enough**: a later stroke can seal the lane it opens onto,
and nothing checked the drawing as a whole until now. Proved by refusal -- a
sound drawing passes, and walling one stretch of its lane afterwards is thrown
out naming thirteen tiles and the first of them.

### 29q. Open a way in, rather than repairing a wall at a time

`planopen.mjs` is 16k's answer applied to drawings: find every unreachable floor
tile and cut ONE wall panel between it and ground the town can walk. Hand-fixing
twenty-nine tiles across four towns is how Millbrook cost five passes.

Eleven panels opened three of them outright. Cragfoot kept two tiles that had no
wall to cut at all: **a floor tile with a hearth on one side and a bed on the
other**, walled in by the room's own contents. So the repair takes a piece of
furniture out instead -- a room with a gap in its furnishing is still a room.

### 29r. Fenmarch, and a drawing's '=' is a request

The fen town was a pier with the SAME blocks either side of it, twice over: four
identical 9x4s, then four more, in perfect bilateral symmetry. A town does not
grow symmetrically and a fen town least of all, because it grows where the reed
lets it. The pier stays -- it is the one dry line through the marsh -- and the
walks now branch off at different lengths on each side, with a 10x6 eel house
holding the east and a 3x5 cot hanging off a walk on the other.

*(It also held a SMITH, which 7as forbids and nobody had noticed, because the
rule lived in a comment rather than in the tool.)*

**A BOARDWALK IS A STREET.** `townkit` counted only ',' as a lane, so in a town
that is nothing but decking not one house could find a frontage and the entire
drawing was refused. Decking is footing; it is what a fen town walks on.

**And a drawing's '=' is a REQUEST, not a fact.** The plan asks for decking and
the coast decides where it is laid. The eel house passed `planlint` -- which
reads the drawing -- and the loader sealed it anyway. It has two doors now, south
onto the walk and west onto the pier, and it opens.

**The part worth keeping is how I nearly talked myself out of it.** I wrote a
quick trace to second-guess the audit and it reported the room reachable -- door,
threshold, interior, all of it -- because the walkable set I typed included
`landmark`, and a landmark blocks. **The audit was right and the check I invented
to doubt it was wrong.** A permissive walkability model will tell you anything
you want to hear.

### 29s. The last three, and what the rule caught

Norwick, Greenhollow and Hollybarrow were the same two-by-two of near-identical
blocks -- **and all three held a SMITH**, which 7as forbids. Three towns had
been carrying a second, third and fourth forge since v5, and nobody had seen
them, because the rule lived in a comment until `townkit` was taught to refuse
it. **Two smith characters remain in the ten plans and both are Thornbury's
own.**

- **Norwick** keeps its curtain wall -- a place holding both a garrison and the
  only ossuary outside the Boneyard is walled -- with the monastery hall in the
  north-west and the waystone in it.
- **Greenhollow** is a clearing, so the wood closes in raggedly rather than
  bordering the town in a neat line. The log hall holds the centre.
- **Hollybarrow** is a yard with buildings round it. **A farm's biggest building
  is not a house**: the great barn is 13x7, with the farmhouse, byres and cots
  round the yard and the ploughed strips where the hedge lets them run.

### 29t. There are no waystones in v7

Norwick's first drawing put a `W` in the monastery hall and the comment beside
it called the thing a waystone. **They were taken out of this world
deliberately**: there is no recall here, and a stone that moves a citizen across
the island would undo the tolls, the roads, the two hundred tiles between the
seam and the anvil, and the flight rule with them.

Nothing was placed, because the engine no longer knows the type -- **which is
worse, not better.** A character the loader silently drops is a landmine that
arms itself the day somebody makes the type valid again. It is gone from the
drawing.

### 29u. A stall outranks a lodger

Rooms were left unkept for the roster and the RESIDENTS pass -- which runs first
-- moved people into them, so the seater arrived at a full town and put its
stall in the square. Stripping more keepers only gave the residents more homes:
the two passes were competing for the same rooms and the roster always lost.

A rostered stall is a world institution -- the arms of Millbrook, the fishmonger
of Eastmere. A lodger is a name in a table. When no empty house remains, the
lodger moves out.

*(And the check I was measuring with was wrong: it asked whether a wall stood
within one tile, so a stall in the middle of a WIDE room read as outdoors. Six
of seven were always indoors. The seventh is Eastmere's fishmonger, still on
the quay.)*

### 29v. A doorway may be two tiles wide, and no wider

Anchor's keep has a two-tile gate, and every door detector in this codebase
asked for wall immediately on BOTH opposite sides -- so a two-tile gap was not a
door at all, the flood ran straight out through it, and **the biggest building
in the capital was not a room.** Its floor was painted indoors from PLAN_ROOMS
while the chart drew no building round it, which is why the ground looked
random: brown rectangles lining up with nothing.

Widening the scan to three tiles each way was worse -- it called ordinary floor
near a wall a door and cut the ten towns from **105 rooms to 49**. Exactly two
cases, then: wall on both sides, or wall on one side with a single floor tile
and then wall.

The keep is a 14x6 room now and every floor patch lines up with a building.

**All ten towns redrawn. 99 rooms, 0 of 89 sealed in the world, 0 stalls
unseated, 1 anvil, 0 waystones.**
That last number is against the full room list for the first time; every "0 of
59" before it was measuring a subset.

### 29o. Put the rules in the tool, not in the drawer's memory

Three lessons were taken in one town and broken in the next, because each was
remembered as a fact about that town rather than as a rule about towns. They are
in `townkit` now and they throw, by name, the moment a drawing is finished:

- **the one anvil is Thornbury's** -- a plan containing `A` or `s` is refused
  unless it is Thornbury's own;
- **a town holding a rostered stall needs a room with nobody in it** -- a stall
  brings its own keeper and will not seat in an occupied house;
- **a room needs a tile with nothing on it** -- a backstop for hand-drawn plans,
  since the kit's own furnishing cannot fill a floor.

Verified by refusal: an anvil plan, and a stall town with every room kept, are
both thrown out; a sound drawing passes.

**A rule a person has to remember is a rule that will be broken.** Three times
was the evidence.

*(And the plans are clean of the third: no room in any town is furnished to its
walls. Oxenford's two unenterable rooms are therefore not a drawing fault -- the
rects `roomfind` produced for them do not match the rooms the door audit walks,
and that discrepancy is the open question.)*

*(Eastmere is still boxy -- thirteen buildings between 2x2 and 5x3, in three
columns and four rows. "Sizes that differ wildly" was written at Oxenford and
not done here. A net loft big enough to dominate the quay is drafted and lints
one essential short; it is not installed.)*

Measured: **2 of 100 town rooms sealed (the Oxenford pair, still open), 2 of 7
stalls in the open (Millbrook's lumber, which moved when the room list grew, and
Hollybarrow's seed stall, which stands in a farmyard by design), 1 anvil.** Six
of ten towns are redrawn. Four are still terraces.

## 30. Marksmanship has more friction than melee

Melee trains itself: pick up a sword or nothing at all and keep swinging,
forever, for free. Ranged asks for a continuous supply of arrows AND falls apart
the moment a beast closes -- `clubbed` says a drawn bow at arm's length is a
stick. An archer looses two or three, gets rushed, and is holding an expensive
club. That is a lot of friction on one skill's ladder and none on another's.

Two answers, **both only part-built, and recorded here so nobody mistakes them
for finished**:

**THE HOLLOW BOW** -- bone and gut, four bones and a log at fletching 12, no
metal at all. `noAmmo` rather than `selfAmmo`: selfAmmo means THE PACK IS THE
MAGAZINE, which is right for a javelin and wrong here, because a bow in the
weapon slot is not in the pack and the first cut could not shoot at all. It is
deliberately poor -- hit 2 against the horn bow's 8, accuracy -10, reach 3
against 5 -- so nobody carries it into the Wilds who can afford arrows.

**It shoots now.** 43 damage at reach three over 40 intervals, spending
nothing, against the horn bow's 79 and twenty arrows. An archer can train.

*The bug is worth more than the weapon: the RULE and the RESOLVER were both
taught about `noAmmo` and a THIRD ammo test in the swing path was not, so the
hollow bow validated at range and then found no arrow and did nothing. Fourth
time this session that validate and apply have been two doors and I walked
through one.*

**FIRE ARROWS** -- four shafts and a measure of brimstone, at fletching 24.
Meant to set the target alight, fly shorter (heavy and dirty in the air) and be
BAD against armour, since there is no point on them to drive through plate --
the exact opposite of the siphon, which is fire that goes round armour. They are
declared, priced and fletchable.

**The range works**: a horn bow reaches five and a fire arrow three, so at four
tiles it simply cannot reach -- 0 damage, where a plain shaft kills.

**And the armour penalty works, once I stopped tuning the wrong number.** Three
shapes failed first: a flat +4 soak made them worse against a NAKED citizen too
(57 against 79), which is not "bad against armour", it is just bad. Doubling the
soak let the burn outweigh it, so a fire arrow beat a plain shaft through a star
suit -- 65 against 57. Stopping the burn catching on plate levelled them at 26
apiece.

**Because `soak` is zero. Everywhere.** §6ap put armour in the ROLL and not the
damage, and `const soak = 0` survives in three places as a seam. Every attempt
to subtract from the blow was multiplying zero.

The lever was always `hitChance256`'s fourth argument. A flail passes **0** and
ignores armour entirely; **a fire arrow passes armour DOUBLED**, which is the
exact inverse and costs nothing against bare skin, because the term is zero
either way.

Measured over twelve fights of thirty intervals at level 80:

    plain arrows @3    53.7 unarmoured    39.3 through a star suit
    fire  arrows @3    60.1               28.3
    fire  arrows @4     0.0                0.0   -- out of reach
    plain arrows @4    58.3               33.0

**Better than a plain shaft against the unarmoured, a third worse through plate,
and it cannot reach as far as either.** That is a choice, which is what ranged
did not have.

### 30a. And a choice needs a way to make it

`ammoOf` took plain arrows whenever any were carried, so **an archer holding
both always shot plain** and the choice could not be made at all. There is no
swap, no drag, no reorder anywhere in this world -- a citizen cannot rearrange
their pack -- so slot order could not carry it either.

One verb. **`nock` a slot and that is what the bow draws** until you nock
something else or run out, at which point it falls back to whatever remains. In
the window it is a tap on the quiver, which is how a citizen meeting a naked
goblin and a plated citizen in the same hour changes shaft between them.

Measured, carrying 300 of each over 20 intervals: nocking nothing spends 10
plain and 0 fire; nocking the fire quiver spends 10 fire and **0 plain**.

## 31. Whiting Isle, and the boat to it

The sea was a border and not a place. **An island you can walk to is a
peninsula**, so this one has no bridge, no ford and no shallows: a ferry at
Eastmere's quay, a ferry on the isle, and nothing else touches it.

**A FERRY IS NOT A WAYSTONE.** Waystones were taken out of this world on purpose
-- recall dissolves the tolls, the roads, the two hundred and thirty-eight tiles
between the seam and the anvil, and the flight rule with them. A boat does the
opposite: it runs between two named points and nowhere else, you must walk to
the quay to take it, and what it reaches cannot be reached any other way. That
is geography, not a shortcut, and it is why Karamja feels far rather than near.

### 31a. And an island needs a reason that is not a tier

The first plan was to move the master fishing here. It is the wrong shape: a
tier could stand anywhere, and an island whose only draw is one is a boat with a
fishing spot on the end.

**A SALTERN.** Shallow pans cut in the rock, the sea let in, the wind taking the
water. Salt needs a windy shore with nothing behind it and there is exactly one
such place. It needed **no new verb** -- `cook` already means "turn this raw
thing into food where you are standing", and where you are standing is the whole
difference. At a fire a fish is cooked; at the pans it is SALTED.

Measured, two of each raw fish:

    at the pans     4 salt-fish + 2 salt-deep-fish   in 2 slots, none lost
    at a hearth     1 cooked fish                    in 6 slots, five burnt

Three differences, all deliberate: **it stacks**, so a citizen crosses with an
empty pack and comes home with a column; **it never burns**, which is the
compensation for a trade you can only do on an island; and **it heals two less**,
so the cooked fish is still the better bite. The same argument ale won against
bread (16d).

And the deep fishing stays in the north-western sea. If it were here the isle
would be one tier and a boat; as it is, **the two places need each other** --
the most valuable fish in the world is caught at one end of the island and
becomes cargo at the other.

### 31b. Two arbitrary lines, both mine

**Only the common fish could be salted.** There are three raw foods --
`raw-fish`, `deep-fish`, `eel` -- and the resolver asked for `'raw-fish'` by
name, so a deep fish carried all that way could not be salted at all. A note at
the top of that same rule already describes this exact fault about COOKING deep
fish. Second time, same function.

**And the salted deep fish healed FOURTEEN against a cooked one's ten** -- better
than the thing it is meant to be a compromise for, on the one axis where it is
supposed to lose. I scaled it from the deep fish's PRICE (11 against 3) and never
looked at the heal it had to sit under. Salting would have strictly dominated
cooking: better to eat, stacks, cannot burn, no reason ever to cook one.

    common fish     cooked 6    salted 4
    deep fish       cooked 10   salted 8

Two less either way.

## 32. The founding was two minutes and forty seconds

Profiled rather than guessed, and the answer was not where I would have looked.

**`loneRooms` rebuilt a list of every interior tile in the world once per tile
queried** -- 458,752 times, thousands of one-tile rects each. `groundKindAt`
calls it per tile. Memoised, and the lookup made a Set: **2:37 to 1:55.**

**And one line was NOT seventy per cent of what remains, though I said it was.**

The profiler put the camp-ring's `Object.values(w.nodes).some(...)` at 3.5
billion ticks against the next line's 1.0 billion, and I reported that as
seventy per cent of the founding. **It is a misreading.** V8's `positionTicks`
attribute a sample to the line it landed on, and for an inlined closure inside a
hot loop that attribution is not trustworthy.

The arithmetic that should have been done first: seventeen camps, about 113
candidate tiles in each ring, 9,619 nodes scanned per tile -- **18 million
comparisons, about two tenths of a second.** Not seventy.

The index is in now anyway, at the right scope this time, because a Set lookup
is the correct shape whatever it saves. **It saved nothing measurable**: 115s
before, 114s after, which is noise.

**So the founding's two minutes is still unexplained.** `loneRooms` was real and
worth 42 seconds; the rest is somewhere I have not looked, and the profile's line
numbers are not where to look for it. A profiler that names a line is telling you
where a sample landed, not where the time went.

*A slow founding is not only slow: the last four fixes before this were guesses
rather than measurements, because looking at the world cost five minutes.*

## 33. A hauler's risk is a worth, not a count

The counter said *"9 slots aboard"*, which tells the hauler almost nothing and
tells anyone watching them less: nine slots of logs and nine of quick-ingots are
the same sentence. **Worth is what makes somebody a target**, and it is what a
hauler is actually deciding about when they seal a pack.

Both halves are shown now. The hauler's own bar carries the total at stake, and
a carrier's pack is **bound in rope, in a strap, or in gold** by what is in it --
so a rival at twenty paces can tell a porter of logs from a porter of ingots
without reading a number, which is the decision they are making.

*And a thing worth watching for once this is live: a sealed consignment is
public, verifiable and unbankable, and two bearers may strike each other
anywhere. That is a DUEL with agreed stakes, and nobody designed it -- it falls
out of 11d and the seal. If citizens start using consignments to stake fights
rather than to move goods, the right response is probably to let them.*

## 34. The hollow bow is earned, not made

It was four bones and a log at fletching 12 -- an hour's work for a weapon that
removes the arrow economy from training altogether. **A bow that needs no
ammunition is a large thing to hand out for the price of a log**, however poor
its numbers, because what it costs is not damage: it is the SUPPLY LINE, and
that is the whole of ranged's asymmetry.

It comes off a skeleton-knight, **one in five hundred** -- rarer than the
quick-helm at one in two hundred, which is right: the helm is a prize and this is
a rarer one. An archer who wants to train without arrows goes and earns it.

## 35. The gold chain

Gold armour is star armour's equal in defence and nothing more -- a pure
cosmetic, worn because it is worth being seen in. Melee had no such thing, so a
citizen who wanted to look like they had arrived could dress the part and not
arm it.

The OLD CHAIN is the one to gild, and the joke is the reason: it is a length
of rusted chain that LOOKS like the worst weapon in the world and is one of
the two best in it. Its hit bonus is 1, the lowest of anything that does
damage at all -- and a blow is `1 + floor(prowess/10) + the weapon`, so at
ninety the base is nine and the bonus barely matters. What matters is that it
swings EVERY tick where a mell swings every two, at perfect accuracy where a
mell is at minus ten. The engine measures the handgonne losing to it 9:31.

It is also the one item in the world with no price at any store: it falls
from a troll at two in sixty-five thousand and can only ever pass between
citizens. Gold cannot be turned into it except by asking somebody who has
one. **Ten gold bars and the chain itself, and the numbers are identical.**
It is a WEAPON and it is held in the weapon hand: not a chain for a neck.
A cosmetic flex has to be visibly the same object as the thing it flatters,
or there is nothing to flex.
Somebody will carry it.

**This section was wrong twice and the engine was right both times.** The
prose said twelve gold bars where the generated table three thousand lines
above says ten, and it called the old chain the WORST weapon in the world
where the engine's own measurement calls it one of the two best. A
hand-written number beside a generated one, and a hand-written judgement
beside a measured one: the same fault this project keeps finding in windows,
found here inside the constitution itself.

## 36. Six blows, six splats

A hit splat is made by DIFFING hitpoints between ticks, so a dagger's flurry of
six came out as a single number. All the information existed in the engine and
was thrown away at the door: `3,0,5,2,0,4` read as 14, and a citizen could not
tell a lucky burst from an even one or see the two that missed.

The engine records each blow in `blows`, cleared at the top of the next tick so
it holds only what happened this interval and cannot grow. **It is state, so it
is in the hash and validated** -- a cosmetic that lies is worse than no
cosmetic, and the only honest way to show six numbers is for the engine to have
said six.

Measured, a quick-dagger at level 90: `[10,6,8,7,4]` for 35, `[10,7,4]` for 21,
`[6,2,4]` for 12. A miss is written down as a nought, so the list is as long as
the gambit was, up to eight.

**A beast carries the same list.** A gambit thrown at one says what each blow did
to it, by the same rule and cleared at the same moment, so a flurry on a troll
is as many numbers as a flurry on a citizen.

**And the window falls back when the two disagree.** If a blow list does not
account for the whole hitpoint drop, the diff is the truth and the fan is a
guess -- one honest number beats six invented ones.

## 37. On multiplying every number by ten

Considered and declined. RuneScape's 2011 change bought finer granularity, and
this world does not need it for two reasons.

**Combat here is differentiated by cadence, reach, the accuracy RATIO, and by
flags -- pierces, burns, breaks, noAmmo -- not by fine damage steps.** A
mell answers plate by hitting harder than armour can absorb; a flail answers it
by ignoring the term entirely; a fire arrow by doubling it. None of those get
sharper at ten times the scale.

**And damage IS experience.** `p.skills.attack += dmg` -- so a tenfold hit is a
tenfold skill unless every XP constant moves with it, and the heals, the prices,
the max-hit tables and every measurement written into this document move too.
That is a very large blast radius for a change whose whole benefit is that the
numbers on screen look bigger.

*The place granularity would genuinely help is armour, and armour is already
fine-grained: 6ap put it in the roll as a ratio rather than a subtraction,
precisely so that every level keeps buying something.*

## 38. The thing behind the bars

`canClaw` is `best === 1` -- a beast strikes at one tile and no further. **That
is why a creature behind railing costs no new mechanic to imprison**: it cannot
reach out, and railing blocks a citizen from reaching in. The cage is geometry,
not a rule.

But a caged thing that can only be shot at and cannot answer is a butt with
drops, and this world already has butts, at the yard, and they teach nothing
above level 20. So `hurls` gives it a throwing arm.

**THE GIBBET-DEAD**, in a ring of iron in the Moorgrave -- what the Mourner
keeps behind the bars. 120 hitpoints, hits for 11 at four tiles, never wanders
because there is nowhere to go. It drops grave-silver, and the hollow bow at one
in two hundred and fifty.

It is **the only fight in the world conducted entirely at distance by both
sides** -- the mirror of every dragon that must be met with steel and company,
and a place ranged has that melee does not.

*The first cage was a 5x5 ring, which put the bars two tiles out and let anybody
walk up and stab it. Measured: the eight tiles around it now read `RRRRRRRR`.*

*(`dummy` would have stopped it wandering and also stopped it fighting. `rooted`
is the half of that flag it wanted.)*

## 39. Armed should look armed

The gambit button already toggled -- tapping an armed one stood it down -- but
it said so in a slightly darker brown, which is not a state anybody notices mid
fight. **A citizen who did not notice could not tell whether the next tap arms
or disarms**, which is the worst possible reading of a toggle.

Red, a gold ring, a glow, and the words *"ARMED -- strike a target, or tap again
to stand down"*. And it says so in the feed both ways, because the thumb is not
the only place a state should live.

## 40. Fall in

Two citizens walking somewhere together should be able to walk together. The
question was whether it belongs in the Wilds, and the answer came from how it
was actually used: **a small band patrolling the hot spots behind one navigator,
so a victim sees two people and is hit by six.**

That is the best version of this, not the dangerous one -- **because every one
of the six pressed the button.** The follow moved their feet and never their
swords.

So: `follow` moves your feet and nothing else. If you want to strike what the
leader struck, you strike it yourself. It works everywhere, the Wilds included,
because a band crossing the Wilds behind one navigator is the whole point of the
thing. **A follow that acts for you is a bot with extra steps**, and that is the
line, not the geography.

**And a follower's step is a step.** It clears the action on the same line the
flight rule lives on (2b-i) -- so a follower carried into reach cannot also
swing that interval. *A pursuer who moves cannot swing* is true of feet whoever
chose the direction. Measured: a follower with an attack queued, pulled one tile
after its leader, comes out of the interval with `action = null`.

It closes to one tile and holds there, and it lapses by itself at twelve tiles
-- you have lost them. It does not lapse for being in danger.

*(The first cut ran at the top of the tick and died reaching for a context that
had not been built yet: it asks the same passability questions a walker asks,
and those need it. A follower may not walk through what a walker may not.)*

## 41. The second book

Magic here was four unrelated verbs -- `still`, `seal`, `char`, `alch` -- each
with its own requirement and no sense of WHICH magic a citizen is doing.

What makes a second spellbook worth having is not that its spells are stronger.
**It is that you walk to it, that it changes your whole hand at once, and that it
takes something away.** A book that only gives is a tier with a ceremony
attached.

### 41a. Two books, and nothing in both

Magic in this world was built as **the rejection of combat** (8b). Stilling ends
a fight, sealing shuts a way, charring unmakes, alching turns a thing into money.
Not one of them hurts anybody, and that is the whole argument for the skill: a
caster is somebody who has decided not to swing.

**A book of the dead is therefore not an addition to that. It is the reversal of
it** -- and the honest form of a reversal is that you cannot hold both.

The first cut took only `alch` away, which made the barrow-work *"the common
book plus a war spell"* -- the exact tier-with-a-ceremony it had just been
written not to be. The lists are disjoint now and every spell asks the same
question through one gate:

    common   still  seal  char  alch        the refusal
    barrow   waking                         and the turning of it

**THE BARROW-WORK** is turned to at an ossuary -- the Boneyard's, Norwick's, or
the Moorgrave's -- a journey wherever you start from, and `turn` again closes it.
A citizen at an ossuary is choosing **which kind of caster they are**, and walks
back to change their mind. The announcement names what was given up, both ways,
because nobody should discover it by finding a spell missing in a fight.

**THE WAKING** strikes your mark and everything standing round it -- the one
thing no other spell, arrow or blade here does, and the reason a band walks to an
ossuary together. Measured, three in a clump with a fourth four tiles off:

    m1  5      m2  2      m3  3      the one standing apart  0

    common book, alch works?   true
    barrow book, alch works?   false
    barrow book, still works?  false

Magic 55, three sigils a cast, six tiles' reach, and it clears the caster's
action like any other step or swing.

### 41b. Every spell, and one that was not one

Three were missed and one did not belong.

**`mendp` and `unmake`** were ungated -- I gated the four I happened to grep for.
**`mend` lives inside `cast`**, not as a verb of its own, so a turned caster
could still close their own wounds. (`anchor` lived there too and has since been
repealed, §6k.)

**And `char` is not a spell at all.** It wants a lit watchfire and a FIREMAKING
level and no sigil -- it is what a fire-tender does to wood, and I gated it
because it lives in the same switch as the ones that are.

The book is the seven that spend a sigil:

    alch      turn a thing into money
    mend      close your own wounds
    mendp     close somebody else's, with a wand
    still     end a fight
    seal      shut a way
    unmake    take a thing apart
    anchor    the recall to Anchor

**Every one of them refuses, repairs or unmakes. Not one hurts anybody.** That
is 8b, and it is why the barrow-work has to be a reversal rather than an
addition.

### 41c. The ladder, reasoned

The common ladder is sparser than it looks: **alch 1, mend 50, stilling 85** --
and the top is the highest requirement of any spell here, because ending a fight
outright is the strongest thing magic does.

    common     alch 1      mend 50       stilling 85
    barrow     rot 40      taking 60     waking 75    withering 88

**ROT at 40** is below mend: it is what a turned caster has instead of a first
useful spell, and must be reachable or nobody would turn before 50. **TAKING at
60** is ten above the mend it stands in for, because taking life is a worse
thing to know than mending it and this world charges for the worse thing. **THE
WAKING at 75** is below the stilling, because striking a clump is a lesser thing
than stopping a fight, and above the rest because it is the reason to walk to an
ossuary at all.

### 41d. The rot, and the taking

**THE ROT** does nothing the interval it is cast. It costs the caster the
opening of the fight and pays over the next twenty-four, and **armour does not
enter into it** -- plate does not stop decay, the exact inverse of the fire
arrow. Measured at magic 60 against a level-80 target: 0 on the cast, 24 over the
next 28, identical through a full star suit.

**THE TAKING** is priced against the mend it replaces. Mend is +20 every
twenty-five; the taking is +8 every twelve, and what it costs on top of the time
is somebody else. It MOVES hitpoints rather
than making them:

    caster down 30, target whole      you +8    them -8
    caster nearly whole               you +3    them -3
    target has only 5 left            you +5    them -5
    caster at full                    nothing, and no sigil spent

It can never heal more than they had left or more than you lacked. Two sigils,
three tiles -- close enough to see whose life you are moving.

### 41e. The bone staff, and why a staff at all

The wands are terrible on purpose -- a caster is somebody who has decided not to
swing -- so a barrow staff cannot be a better weapon without wrecking that. And
the barrow spells did not need one: the rot, the taking and the waking all
worked out of an empty hand, which made **the wand's own rule look arbitrary
rather than principled.**

The rule is already written: *A WAND SENDS WHAT A BARE HAND KEEPS.* A caster
mends themselves bare-handed and needs a wand to mend anybody else.

**THE BONE STAFF SENDS WHAT THE BARROW BOOK KEEPS**, and it is the WORST weapon
in the world by accuracy -- worse than the wand, which was already terrible on
purpose -- because a caster who has turned to the dead has given up hitting
people with a stick even harder than an ordinary one has. Two logs, twelve bones
and a piece of grave-silver, at fletching 45. It is not an upgrade. It is the
instrument, and it is the only thing that will carry these four.

*So turning is two steps and both are visible: the book in the hand and the skull
on the staff.*

### 41f. The withering

An endgame spell cannot be a bigger number, because a bigger number is a tier.
It has to be the inverse of the thing at the top of the other book.

The common book's top is the STILLING at 85: it **ends a fight outright**, the
highest requirement in the world. So the barrow book's answer at **88** -- the
last thing anybody learns -- is its exact reversal: the stilling stops a fight,
and the withering makes one **impossible to survive by the usual means.**

For sixteen intervals the marked citizen **cannot be healed by anything.** Not
food, not a mend, not another caster's mend, not a taking. Measured:

    before        a cooked fish heals   +6
    withered      a cooked fish heals   +0
    withered      a self-mend heals     +0
    after 16      a cooked fish heals   +6

It is terrifying because **eating is how you live in a fight here** --
twelve slots of cooked fish is what a duel is made of -- and this shuts
that door while the blows keep landing. And it is the right price for what the
book gave up: **a caster who surrendered the mending of anybody, including
themselves, gets in exchange the power to deny it to everybody.**

Four sigils, two tiles. You must be close enough to be in the fight yourself.

*(A withered caster's own taking still costs them and still hurts the target --
the life leaves whether or not there is anywhere for it to go.)*

### 41g. And you can see which book somebody carries

`book` is already public state, so this needs nothing new in the engine and
should not have it: a book in a hand is scenery, exactly as the fountain's basin
and the ferry's hull are. A caster holding a wand carries theirs -- **pale boards
for the common one, dark with a red device for the barrow-work.**

A citizen walking up can tell whether they are meeting somebody who refuses
fights or somebody very good at one, BEFORE the first spell. **The two books are
a visible choice rather than a hidden one**, which is most of what makes the
choice mean anything -- and a PKer holding the book of the dead is spooky at
twenty paces, which is the correct amount of information for a stranger to have.

*The rot shows too, on the rotting: a green haze and drifting motes. A fight you
do not know you are losing is not a fight you can decide about.*

## 42. The barrow book had no cadence

A citizen submits **one input an interval**, enforced -- two in the same tick are
both dropped as a duplicate pair -- so nothing can be cast twice in a tick, and
casting does not stop you loosing an arrow the interval after. The bone staff is
in your hand though, so switching weapons is its own interval.

**But nothing stopped the WAKING going off every single interval forever**, nine
damage to a whole clump for three sigils, or the TAKING moving eight hitpoints a
tick. The common book has leashes everywhere -- MEND_EVERY 25, STILL_CD 150 --
and I gave the new one none, then wrote in this document that the taking has *"no
leash at all"* as though that were the design rather than an omission.

The rot and the withering were already self-limiting: neither stacks on somebody
who has it. The other two get the same kind of leash the common book uses:

    TAKING every 12    half of mend's 25, because it heals less than half of
                       mend's 20 and takes it from somebody who felt it
    WAKING every 40    a quarter of the stilling's 150, because stopping a
                       fight is worth more than hurting everybody in it

Measured: the taking tried every interval for 60 landed **5 times**; the waking
tried every interval for 120 landed **2 times**.

### 42a. §7co: the barrow book is spoken standing

A blade or a bow is an ORDER, and a step ends the order (§2b-i): whoever walks
does not strike. A spell is one deed in one interval. It has no order to end,
and the rot goes on biting by itself, so a sorcerer could walk away from
somebody and go on winning the fight while nobody else in it could.

Every step a citizen takes on their own feet, by `move`, by `walk` or by
`follow`, writes `lastStep`: the tick of the state it produced. At tick `T` a
citizen is **afoot** iff `T - lastStep <= 1`, which is a step in either of the
last two intervals. Then:

- `rot`, `taking`, `waking` and `withering` are invalid from a citizen afoot.
- A bite of the rot that falls due while its caster is afoot is **lost**. It is
  not owed: the next one falls when it always would have. A caster who is gone
  from the world is not walking, and their rot bites.
- `rot` is refused on somebody already rotting, **unless** whoever laid that rot
  is afoot and is not the one casting. Then the new one takes its place and runs
  its whole length. A friend's rot laid on somebody and walked away from never
  bit, and it shut every other one out.

Being carried is not a step: not a ferry, not a recall, not rising again. The
common book is untouched, and a mend may be spoken on the move.

**AND A TRUCE LAID IN THE SAME INTERVAL HOLDS.** All four are refused against
somebody stilled, and that is asked again when the spell applies, so a stilling
that came first in the interval shields its target from a spell that came
second. A spell refused this way spends nothing.

## 43. A name you keep

There was no way to remember anybody. Two citizens who walked to the ferry
together and want to do it again had to be in the same place at the same time by
accident, forever -- and `follow` takes a targetId, so **the one social verb in
this world could only be aimed at somebody already on your screen.**

`befriend` is **a list of names and nothing else.** No chat, no channel, no
presence, no whereabouts.

That last one is deliberate and it is the whole design: this world's argument is
that **distance is real**. A friends list that told you where your friends were
standing would repeal that as surely as a waystone -- it is the same thing
wearing a friendlier coat. What the list says is *"I know this person"*, which is
enough to greet them by name, to fall in behind them without hunting for a
target, and to know whose consignment you are looking at.

### 43a. And you must be where they are

The first cut needed only that the other citizen exist, which made it a contact
book: a stranger could add you from the far side of the island, and a name could
be kept by somebody you have never been in the same COUNTRY as.

**Adjacency was the obvious fix and it is too narrow.** Two people who spent an
afternoon at the same seam, or walked the same road a hundred tiles abreast,
never touched. What makes somebody a friend here is having been in the same
PLACE, not the same square.

**Twelve tiles, and the number is not invented.** `FOLLOW_LOSE` is twelve --
past that you have lost them and a fall-in lapses. *The distance at which this
world already says you are no longer together is exactly the distance at which
it should refuse to say you were.*

    11 tiles apart   remembered
    12 tiles apart   remembered
    13 tiles apart   refused

So the list cannot be built from a menu of everybody alive. **To keep somebody's
name you have to go and stand where they are standing** -- which, in a world
built on the walk being real, is the only honest way to have met them.

*The friends a citizen keeps here are not the ones they typed at. They are the
ones who were THERE: who happened to be at the same rock, who fell in behind
without being asked, who they ended up walking to the same places with often
enough that it stopped being coincidence. A chat window would have made that
meaningless -- why go anywhere together if you can talk from anywhere?*

Sixty-four names, bounded because it is state and every node carries it forever.

### 43b. And a thumb can reach it

Tapping any citizen now offers **remember**, **forget** and **fall in behind**
-- on every tap, whether or not you may fight them, because none of the three is
a fight. Before this a plain stranger got a trade prompt and nothing else, and
`follow` and `befriend` were verbs only an SDK could speak.

**The window refuses before the rule does**, and says why: *"You have not been
anywhere with Cuthbert. To keep somebody's name you must have stood where they
were standing -- within twelve tiles, which is as far as you can follow them
before you lose them. They are 40 away."* A verb the rule silently refuses is
indistinguishable from a broken button.

The panel lists the names and **whether each one is in front of you right now**,
which you can see with your eyes anyway. It does not say where anybody is.

## 44. A verb with one of its four recipes wired is not a wired verb

`saw` and `smelt` were recorded as having no button in either window. **That was
wrong** -- both had handlers, and both worked. What was actually missing was
worse, because it looked done:

**The flat window's furnace offered only IRON.** Steel, quick-ingots and gold bars
were reachable from an SDK and from nowhere else. It offers whichever of the four
you can actually make, chooses for you when there is only one, and when there is
none it says what each takes rather than "bring ore".

**The lantern window listed three of four and left out STEEL** -- the one that
gates every steel weapon in the world. A citizen with a bar of iron and a lit
furnace had no way to make it into anything.

*(And the flat window's new table said gold was two ore. It is five --
`GOLD_ORE_PER_BAR`. A menu that offers a smelt the rule refuses is worse than no
menu, because the button does nothing and says nothing.)*

**The sawpit said "Bring logs."** which names what is missing and not why anybody
would want it. It now says a log gives two boards, and that boards are the toll
on the Millbrook bridge and what a stall and a brewpot are built from -- because
nothing else in the world makes them.

## 45. A built thing is built of boards

The stall cost **sixteen logs** and eight ore -- twenty-four slots of a pack of
twenty-eight -- and it still did after the sawpit and planks were added. The
brewpot cost four logs. So the toll at Millbrook took planks and **nothing else
in the world did**, and the whole middle of that chain existed for one
bridge-keeper.

A log is a tree you dragged. A board is a thing somebody made. **Everything this
world BUILDS is built of the second now**, and the sawpit is where the first
becomes it.

    stall     32 planks + 8 ore     (was 16 logs + 8 ore)
    brewpot    8 planks + 2 ore     (was  4 logs + 2 ore)

**The arithmetic is deliberate.** Sixteen logs sawn is thirty-two planks, so a
stall costs the same wood and MORE WORK -- fell sixteen, walk to a sawpit, saw
sixteen, then build.

> **Corrected before founding.** This paragraph continued: *because planks
> stack and logs do not, twenty-four slots becomes two.* `planks` is not in
> `STACKABLE` and never was, so the trade it describes was never available.
> A recipe payable in one trip is capped by the pack (§5t), and the stall's
> cost was set to ten planks and two iron-ore, twelve slots, the whole of
> it, rather than to a number the pack cannot hold.

*Nine places knew the old cost and every one had to move: the rule, the raising,
the genesis shape (`buildLogs` is a KEY NAME in a validated object -- leaving it
would have rejected every world), the dismantle refund, and five windows. The
refund was the interesting one: it handed back LOGS for a pot built of boards,
so a citizen could have turned boards into logs by building and unbuilding.*

## 46. There was no spellbook

`alch` lived on an inventory slot, `still` on a citizen tap, `turn` at an
ossuary -- and **the four barrow spells lived nowhere.** They were in the engine,
the SDK and both windows' input mapping, and no thumb could reach any of them.

**A citizen who walked to an ossuary, turned to the barrow-work and gave up five
spells got four they could not cast.** That is the worst version of this fault
in the whole session, because the turning is irreversible until you walk back.

The panel follows the gambit-attack button, which already works this way and
which citizens already understand: **arm a spell, then tap what it lands on.**

It shows the book you are actually reading -- common or barrow, never both --
greys what you cannot speak and says why: the level, the sigils, the staff. An
armed spell lands on a citizen or a beast, whichever you tap, and three of the
four barrow spells work on either. *The gibbet-dead behind its railing can be
reached by nothing else.*

    the rot          40    1 sigil    nothing now; twenty-four intervals of decay
    the taking       60    2          eight of their life becomes yours
    the waking       75    3          your mark and everything round it
    the withering    88    4          sixteen intervals in which nothing heals them

*A verb that exists in the engine and nowhere a thumb can reach is not a feature.
This session shipped `saw`, `smelt`, `nock`, `sail`, `turn`, `follow`,
`befriend`, `rot`, `taking`, `waking` and `withering` before any of them had a
button, and every one had to be found and fixed afterwards. The rule worth
keeping: the window is part of the verb, not a later job.*

## 47. A spell that leaves no mark is a mis-tap

The stilling has had an expanding white ring since v0.81. **The turning, the rot,
the taking, the waking and the withering had not one mark between them** -- and
three of those four change no hitpoints at all the interval they land, so a
citizen who spoke the withering saw the world look exactly as it had. It is
indistinguishable from having tapped the wrong thing.

Each gets **the shape of what it does**, not a colour swap:

    the turning     a ring going IN, not out -- the ossuary answering
    the rot         a slow green stain
    the taking      a line that travels FROM them TO you
    the waking      two rings opening where the clump is
    the withering   five bars closing, a door being shut

**The marks are raised on the tap, not from a state diff.** A hit splat is made
by diffing hitpoints between intervals, and that is exactly the mechanism these
four defeat: nothing to diff.

### 47a. And the gibbet-dead was drawing nothing

The same fault the scree-imps had -- a creature in the world the window does not
know about is **empty air with hitpoints** -- and this one stands in a lit cage
in the Moorgrave where everybody will look at it.

It is hunched and wrong, and **it winds up to throw on the beat of its own
`every: 4`**, so the arm comes back before the stone lands. At four tiles, with
no way to reach it and no way for it to reach you, that wind-up is the only
warning a citizen gets.

## 48. Ten ossuaries

The turning happens at an ossuary, and there were **ten of them.** Six were the
Boneyard's own drawing -- a ring of them as scenery -- plus the Barrow, the
Chalk Barrow, the Moorgrave and the monastery.

**A choice you can make in ten places is not a journey**, and 41 says the whole
point of the second book is that you walk to it. The Boneyard's six were also
the same spot six times, which is scenery pretending to be a destination.

Three now, and each is a reason:

    the monastery at Norwick    the one ossuary outside the Boneyard, and why
                               anybody walks to Norwick
    the Boneyard                out in the Wilds, which is the walk it should be
    the Moorgrave               what the Mourner keeps

The rest are GRAVES, which is what they always looked like and what a boneyard
is actually full of.

## 49. The Lists

**v8:** §65a: a blow may be struck between any two citizens on the isle, which lies outside the Wilds on this island.

A second crossing, **off Fenmarch and not off Eastmere** -- one quay with two
boats is a hub, and the ferry would become a coach service. Two pairs, each with
its own port and its own walk.

*"It would only make sense if the island is Wilds. Otherwise what's the point?"*
-- that is the load-bearing observation. **A rule that removes something is only
interesting where the thing mattered**, and armour and magic only matter where
people fight.

**No armour. No magic. No prayer. Anyone may strike anyone.** Nothing is on the
isle but ground, a ring of standing stones, and the boat -- nothing to gather,
nothing to build, nothing to carry home. What it has is a rule.

The three refusals do different work:

- **no armour** makes the accuracy ratio the whole game (6ap put armour in the
  ROLL, so removing it removes the roll's other half) and it is the first place
  the bare-blade bonus is worth anything;
- **no magic** means the barrow book is real everywhere EXCEPT where people go to
  fight, which is a better trade than making it real there;
- **no prayer** means always full risk. Prayer's one effect is that your dearest
  priced thing survives your death; on the Lists nothing does.

**Enforced at the quay, not on the ground.** The boat will not take you wearing
armour -- if you cannot bring it you cannot wear it, and that is one check when
you sail rather than a check every interval forever. Measured: sailing in plate
is refused, sailing bare crosses, and the rot refuses to speak on the isle.

### 49a. And the boat is not an escape hatch

**v8:** There is no Brand (§65c), so the boat refuses nobody for one; the eight intervals after a blow still hold.

`sail` refused **nothing** -- not rooted, not branded, not mid-fight. So on the
Lists it was a keystroke that ended any fight you were losing, from a tile whose
location everybody knows.

**That is exactly what 2k forbids the ANCHOR for**: *"the walk out, the decision
whether to keep going with a full pack, was answered by a keystroke."* The Lists
is Wilds ground and its boat was doing the thing the Wilds exists to prevent.

A boat is not a recall and must not become one. It answers to the anchor's two
rules and to a third of its own -- **a fight you are in is a fight you are in**:

    standing quietly              it takes you
    you swung two intervals ago   no
    you swung nine intervals ago  yes
    rooted                        no
    branded                       no
    somebody is swinging at you   no
    they stopped ten ago          yes

Eight intervals after a blow struck or taken. Long enough that fleeing is a
decision rather than a reflex; short enough that a fight which is genuinely over
lets you go home.

*So the isle is 159 walkable tiles with no cover and one way off, and that way is
shut while anybody is still swinging. Leaving is possible and it is never free.*

*One line closed all eleven spells, because every spell in both books asks
`speaks` -- which is exactly what 7cf was written for. And `prayerKeeps` took
`genesis` and not `state`: the check would have compiled, read undefined, and
quietly granted the mourner's grace on an isle whose whole point is that there
is none.*

## 50. An isle is ground, and had none

`groundKindAt` fell through to `null` on every isle tile, and **a window paints
null as SEA** -- so Whiting and the Lists were drawn as open water: ground a
citizen can walk on and cannot see. The shrine isle only ever looked right BY
ACCIDENT, because it is small enough that every tile of it is caught by the
`sand` shoreline rule one line earlier.

**And five window mirrors plus the chart had two isles when the world has four.**
The same drift the bridge check was written for.

Fixed in seven places, and proved rather than asserted: `window-web`,
`window-diablo` and `site/map.html` each compared against the world across
**1,790 tiles round all four isles, 0 disagreements.**

Their ground follows what they are -- **Whiting is `shingle`**, a salt shore,
pale and crusted; **the Lists is `trodden`**, bare beaten earth with nothing
growing on it, because nothing on it is allowed to grow.

## 51. The charter

A master explorer at 90 already makes CHARTS, and the engine says of them: *"it
opens no doors, nobody travels by it, it is the export of a trade whose whole
product was previously experience."* **That sentence is worth keeping true**, so
the charter is not a chart -- it is what a master draws UP from one, which is
what the word has always meant: a licence for a voyage.

**It is spent on the boat to the LISTS and not on the boat to Whiting.** Whiting
is work -- salt, and the fish that becomes cargo -- and gating a trade behind
somebody else's skill puts a toll on a living. The Lists is a place you go to
fight, and a fight can afford a price.

Only the crossing OUT wants one. The boat home is free, because **an isle you can
be stranded on is a prison** and this one is a duelling ground.

### 51a. Spent once, and you are chartered for good

It was consumed on EVERY crossing out -- and **death returns a citizen to spawn,
142 tiles from the Fenmarch quay.** So on a duelling isle whose whole point is
fighting repeatedly and losing everything, each death cost a fresh charter and a
walk across the island.

**That is friction, not risk, and the two are not the same thing.** Risk makes a
decision interesting; friction makes it tiresome. The Lists already takes
everything you carry -- it does not also need to take the afternoon.

Spent once. After that the boat knows you.

    no charter                 refused
    two charters               sailed, one left
    already chartered, none    sailed, spends nothing
    exploration 89             cannot draw one up
    exploration 90             chart becomes charter

**What the explorer sells is not a ticket but an INTRODUCTION.** Every citizen
buys exactly one, ever -- so the market is every citizen who ever decides to
fight, rather than every fight anybody has. A smaller trade and a permanent one.

*(It is also the honest version of what a charter IS. A licence for a voyage is
something you are granted, not something you hand over at a gate each time.)*

**What it buys is an economy nobody designed.** The master explorer is a citizen
who has done nothing but walk, peacefully, for a very long time -- and he turns
out to be the person who supplies the fighters. Ninety levels of wandering, sold
to people about to lose everything they carry.

## 52. What two citizens need each other for

The rune-runner and the crafter worked because **one person's cap was another
person's floor.** The crafter could craft without limit and carry twenty-eight;
the runner could carry and could not craft. Neither was complete, so they met.

That shape is already in this world -- in more places than it looked -- and what
was missing is that **nothing ever said so.**

    THE INGOT RUN     a quick-ingot is 20 quick-stone; quick-stone does not
                      stack and the pack is 28, so one ingot is ONE TRIP into
                      the Wilds and back to the one furnace at Cragfoot. A
                      GREAT MAUL is eleven ingots: 220 stones, eleven journeys.
                      Smelting one wants smithing 45. The miner has the legs
                      and the danger; the smith has the level.

    THE FIRE          the furnace burns coal and pays whoever feeds it -- 26
                      smithing a coal, and 1 an interval for standing there.
                      A fire-keeper earns from other people's smelting.

    THE GRAVE         holy water is ten consecrated burials at an ossuary, and
                      there are now THREE ossuaries. Bones come off things that
                      are killed. A gravedigger makes flasks; a wight-hunter
                      needs them and is not at a graveyard.

    THE PANS          salting is `cook` at Whiting Isle, which is a boat away.
                      A cook who lives there salts other people's catch.

    THE CHARTER       a master explorer, ninety levels of peaceful walking,
                      turns out to be the only person who can let a fighter
                      reach the Lists.

    THE TOLL          the bridge takes PLANKS, and only a sawpit makes them.

**The furnace now names its half of the bargain.** A citizen with twenty stones
and no craft is told somebody at that fire could smelt for them; a citizen with
the craft and nothing to smelt is told the stones come out of the Wilds and
somebody who walks there would carry them.

*A trade that is possible and invisible is a trade that does not happen. This is
the cheapest kind of design there is: not a new mechanic, a sentence.*

### 52a. And who works here

Naming the bargain is not enough if the other half of it cannot be found. **The
rune-crafter was findable because they STOOD at the altar for hours** and you
could see them -- and this world will not have a directory of who is online and
where, because that repeals the walk as surely as a waystone.

**A trace, then, and not a tracker.** A work remembers the last five citizens
who used it and how long ago, and tells you when you stand beside it:

    Hands that have been here: Wulf (just now), Hesta (4 minutes ago),
    Osric (2 minutes ago).

It says **who works here. It does not say where they are.** A citizen still has
to walk to the furnace to learn who works the furnace, and still has to find
them themselves -- what it ends is a specialist being *invisible*, which is the
thing that stops the trade happening at all.

It fades after six thousand intervals, so a work speaks about the people
currently keeping it rather than everybody who ever touched it. The furnace, the
sawpit and the anvil keep one each.

*(The furnace already had `stokedBy` -- one name, for paying the fire-keeper.
This is that idea admitted to be general.)*

## 53. Rubble did nothing, and farming took nothing

Two mentions of `rubble` in the whole engine: the rockfall that yields it, and
the item list. **You could mine it and it fed nothing, bought nothing, built
nothing** -- a gather with no consequence, which is the only kind of work this
world has that is not work.

And **farming took nothing from any other skill.** Seeds in, twelve minutes,
grain out. No tool, no input, no reason to have done anything else first. The
most isolated skill on the island.

**So the two answer each other.** Rubble is broken stone, and broken stone
spread on a row is what makes ground drain and warm: MARL. Sow with two in the
pack and the crop comes on in two thirds the time.

    bare ground        ripe after  720 intervals
    two rubble spread  ripe after  480
    saved              240, a third of the wait

**It is the WAIT and not the yield.** A farmer's harvest is farming's business;
what a farmer actually spends is time. And a miner who has never sown now makes
something a farmer wants, out of a node that was previously a way to waste a
pickaxe.

*It needed no new state. `crops[plotId]` is the tick a row was sown, and a
marled row is simply sown EARLIER. Ripeness is `tick - sown >= GROW_TICKS_RIPE`
in two places and both got this for nothing -- which is the only way to change a
rule that lives in two places without them drifting apart, and this session has
found six pairs that did drift.*

### 53a. And it changes nothing about the South Pass

Marl spends the rubble a strike ALREADY produced. Rubble per strike: one, before
and after. Strikes to retire a stone: a thousand, before and after. **The pass
takes exactly as long as it did** -- 40 stones, a tunnel five deep, 3.6 strikes
an hour per stone however many citizens swing, so a floor near twelve days of
continuous work and in a world with sleep in it, weeks.

*What marl does is give the byproduct a use. A citizen digging at the pass was
throwing the spoil away.*

### 53b. And the supply, which I nearly got wrong twice

**41 rockfalls**, each retiring after a thousand strikes and each dark for a
thousand intervals between them:

    total rubble that will ever exist    41,000  ->  20,500 marled sowings
    the rate, world-wide                 41 per 1000 intervals
                                         about 74 marled rows an hour
    to exhaust ONE boulder               a million intervals of dark

Scarce enough to be worth something, plentiful enough to be a habit. Marl is a
thing a farmer sometimes has, not a thing they always have.

**I counted SEVEN first, off a stale cache, and did the arithmetic on it: 3,500
sowings in the world's history, twelve rows an hour for every farmer combined.**
On that number marl is a curiosity nobody would build a habit around, and I was
one command from reverting it. The number was wrong, not the mechanic.

*Twice now in this session a measurement has nearly decided a design, and been
wrong: the profiler's seventy per cent, and this. **A number is evidence, and
evidence needs checking before it is believed** -- especially when it agrees with
what you were already inclined to do.*

## 54. Coal is thirty times oversupplied (MEASURED, NOT FIXED)

Coal is mined from six seams and **consumed by no recipe at all** -- 7x took it
out of every steel recipe, deliberately, so its only sink is fuel for the one
furnace. And `charcoal` substitutes for it everywhere, so a woodcutter at
firemaking 60 can make the same fuel out of logs.

The arithmetic:

    one coal keeps the furnace lit    540 intervals
    the furnace holds                 3,600 (under seven coal)
    a miner at one seam makes         roughly one coal per 20 intervals
    so one miner produces             twenty-seven times what the fire burns
    six seams could keep lit          about 160 furnaces
    furnaces on the island            ONE

**Coal is not scarce. It has nothing to be spent on.** That is the opposite
problem from marl and it wants a different answer -- not more supply but a
second sink, and not at the anvil, because 7x closed that on purpose and was
right to.

### 54a. And the answer was not a new use

The obvious move was gunpowder -- and 7i already makes it from **three nitre,
one CHARCOAL and one brimstone**, which is the real formula. Coal does not
belong in it: coal's sulphur makes a bad powder, and that door is correctly
closed.

But looking at it showed the actual fault. **Coal substituted for charcoal as
fuel one for one, and charcoal also had a monopoly on powder** -- so a
woodcutter at firemaking 60 could do everything a coal miner could, plus one
thing more. Coal was strictly the worse material, and it existed to be the
option you took when you could not be bothered.

**What coal IS, is denser.** It burns hotter and longer, which is why the world
went to the trouble of digging it out instead of making charcoal forever:

    one coal      540 intervals of fire
    one charcoal  360
    coal is worth 1.5x a charcoal at the furnace

**Two fuels with two masters.** A fire-keeper wants coal, because each buys more
hours of fire; a powder-maker wants charcoal, because nothing else will do. A
miner and a woodcutter supply different people now, instead of one of them
supplying everybody.

### 54b. And the oversupply was a DEMAND problem

Six seams feed ONE furnace. **That is why coal is thirty times oversupplied: the
demand does not grow with the number of citizens**, because there is only ever
one fire that wants it. Cutting the seams to one would not fix that -- it would
queue everybody at a single rock and make a beginner's material scarce, which is
the wrong end of the problem.

**A watchfire does grow.** They are player-built, two to a citizen, and every one
has to be fed or it goes out. Coal vaults one the way it vaults a furnace:

    logs      309 intervals
    ironbark  909
    coal      909      -- three logs' worth, the same 1.5x it gets at the furnace

**And it closes a loop that was half-open.** Charring needs a LIT WATCHFIRE, and
charcoal is the only thing powder is made of. So a coal miner keeps the fire that
makes the charcoal that somebody else turns into powder: **the miner supplies the
burner supplies the gunner, and none of the three can do the others' work.**

*The rule said `isLog` and the resolver was relaxed first -- and the comment
directly above that line is about this exact validator/executor drift, which
this file has been bitten by three times and this session six. I nearly made it
seven in the same function.*

## 55. A stall cost eight of something nobody can mine

The old `rock` seam that yielded `ore` was retired and replaced by `iron-rock`
yielding `iron-ore`. **The stall's recipe was never moved with it** -- and there
are ZERO rock nodes on the island, so a stall cost eight of a thing no pickaxe
can produce. It survives only as a rare mob drop and a waymark find, which is
not a supply, it is a lottery. The brewpot wanted two of the same.

Seven sites, all moved to `iron-ore`: the stall's rule and its raising and its
refund, the brewpot's rule and its raising and its consume, and three window
messages.

*A recipe whose material was retired is a recipe nobody can complete. This is the
same fault as the room list that outlived its town (7bd) and the `buildLogs` key
that outlived planks (7cp): a table changed, and the things that read it did
not. Three times now, and the pattern is always a rename that was done in one
place.*

## 56. A node says what it is, when you are near it

Four rocks share one sprite family and are told apart by TINT -- grey, near
black, gold-flecked -- which at twenty pixels a tile is a difference you can only
see if you already know to look. Trees were worse: **a plain tree had no tint
entry at all**, so an ordinary tree and an oak were the same green.

**A newcomer looking for iron had two options: read the worldgen source, or tap
every rock on the island until one worked.** Both are the game failing to be a
game.

There is no hover here -- this window is thumbs -- and **a gatherable has only
ONE action, so there is no menu to hang a name on.** So the name goes on the
GROUND, near the thing, and only within seven tiles: as far as a person standing
there could tell what they were looking at. It fades over the last two tiles, and
greys when the node is spent.

    tree  oak  ironbark  heartwood  iron  coal  gold  quick stone  muck heap  fishing

The map stays clean at distance and legible at hand. Drawn as its own pass, over
the world and under the interface, rather than threaded through nine routines
that each know how to paint one kind of rock.

*And the plain tree has its own green now -- paler and thinner, which is what a
tree nobody wants looks like beside one they do.*

## 14. The toll on the Millbrook Bridge

### 14a. Which crossing, and why that one

Not chosen by taste. Shut each of the island's five crossings in turn and
measure how much longer every journey between towns becomes:

| crossing | journeys lengthened | worst detour |
|---|---|---|
| Fenford | 2 of 45 | +6 tiles |
| Highford | 2 of 45 | +16 |
| the Watersmeet Bridge | 2 of 45 | +54 |
| the Oxenford | 4 of 45 | +68 |
| **the Millbrook Bridge** | **16 of 45** | **+208** |

The Millbrook Bridge is the only crossing on Tallyholm that is worth anything.
Anchor to Hollybarrow is 177 tiles across it and 385 around it, long enough
to hurt, short enough to take when you have arrived without a log.

The fen causeway is *not* a candidate and must not become one: shutting it does
not lengthen Eastmere's journeys, it **severs** them. A toll where there is no
way round is not a price, it is a hostage.

### 14b. The toll is a carry check, not a price

Gold in this world is a number on a citizen, not an object in a pack. It cannot
be forgotten, cannot be left in the vault by mistake, cannot have been spent an
hour ago on something else. A toll denominated in gold would therefore be an
arithmetic inconvenience and nothing more.

What made the gate on the road to Al Kharid memorable was never the ten coins.
It was **arriving without them**.

So the toll is **one plank** (it was a log until the sawpit came). It occupies a slot in a pack of twelve, it
comes out of the Greenwood, it is already the currency of building and burning,
and you can turn up at the bridge without one. The keeper is mending the
deck, which is what the keeper of a wooden bridge does, forever.

Note that this deliberately does **not** fall hardest on the hauler: a
consignment (§11a) is a second container, so a citizen mid-route is walking
with an empty pack and the toll costs them nothing at all. It falls on the
citizen carrying a full load of their own, which is the ordinary case.

### 14c. The gate

- `tollgate` is a node type. It blocks its tile as any node does, and it bears
  `text`, because a gate whose price is written on a board four tiles away is a
  gate that stops people without telling them why.
- Every deck tile on the line is gated. A bar with a gap in it is scenery.
- The road sweep that clears blocked streets spares `tollgate`, exactly as it
  spares `rockfall` (§12c): both are things whose whole purpose is to stand in
  a road.
- `pay` is a verb. It requires standing beside the gate and carrying
  `TOLL_LOGS` ordinary logs. It consumes them and sets `player.paidUntil`.
- While `paidUntil` has not passed, the gate does not bar **that citizen**.
  Everybody else still meets a closed bridge. That is the difference between a
  toll and a switch: paying buys a window, not a state change to the world.
- **The SDK speaks it.** `pay()` in `sdk.mjs`, for the same reason `drink`
  and `alch` were added there: a bot is a citizen here, and a verb the SDK
  cannot express is a verb half the island cannot use, which for a toll would
  mean half the island cannot cross the river's busiest bridge.
- `TOLL_TICKS` is two minutes, enough to cross at one tile per interval and
  come back for what you forgot, short enough that a crossing is a decision
  rather than a subscription.

### 14d. The wild span (a crossing the citizens build)

The toll gate stands on a crossing the founding **gave** the island. This is
the opposite: a crossing the founding **withheld**, and left for the citizens
to build if they ever want it.

There is one watercourse in the Wilds, the Drowning Beck, which drains the
Drowning Pool (§2h) down into the Marchwater and thence to the Great River and
the sea. It bars the way like any water. At **one** authored
tile on it: the **crossing site**, and there is deliberately only one, a
citizen may found a bridge, and the two vaults of the Wilds are joined only where
and when enough hands have carried enough planks to join them. One crossing and
no more is the whole of the scarcity: a second bridge would relieve the pressure
on the first, and the contest that makes the crossing worth anything would
deflate. This one tile is the one contested place in the Wilds.

- `spanwork` and `span` are node types. A `spanwork` is the bridge unbuilt: a
  pool of planks standing on the water tile, blocking it exactly as the beck
  does. A `span` is the bridge built: decking, walkable by **everyone**,
  forever. This is the mirror of the rockfall (§12c): where a rockfall is a
  node that blocks a tile the geography left open, a span is a node that opens
  a tile the geography left blocked. Both are nodes and not terrain, so the
  founding's geography hash never disagrees with what the island has become.
- `found` is a verb. It requires standing **on** a crossing site, not beside
  it, on it, exposed in the water where a saboteur most wants to deny you:
  carrying at least one plank, with nothing already built there. It lays the
  first plank and opens the bridge's record.
- `lay` is a verb. It vaults up to `span.perLay` planks onto a `spanwork` from at
  or beside it. **The pool only rises.** There is no verb that lowers it and
  none that unbuilds a span. A plank banked is a plank kept, for as long as the
  world lasts. The last plank turns the `spanwork` into a `span`.
- Saboteurs do not lower the pool; they cannot. They suppress the **rate**:
  by killing carriers before those carriers vault. A citizen killed spills their
  pack where they fall (§2b), so **carried** planks are at risk and **banked**
  planks are permanent. The contest is over how fast the pool climbs, never
  whether it climbs, which is why a contested span is a campaign and not a
  match: given a floor above zero and a world that outlives its builders, the
  bridge is inevitable. What the saboteurs decide is how long it takes, and how
  many dead it takes, which is the bridge's story, not its defeat.
- **The bridge is a monument.** A `spanwork` and the `span` it becomes carry
  their own history, because a crossing that cost a decade of siege should say
  so to whoever finds it a century on: who laid the **first** plank and on what
  interval (`foundBy`, `foundAt`); the **last** hands (`by`, `lastAt`); the toll
  in **dead** who fell on its tile (`dead`, which only rises); the last
  `SPAN_REMEMBERS` who carried to it (`hands`); and, once it opens, who laid the
  **last** plank, on what interval, and how many intervals it took from first
  plank to last (`doneBy`, `doneAt`, `tookTicks`). The pool's own count stands
  for the anonymous thousands between the first hand and the last.
- **The SDK speaks it.** `found()` and `lay()` belong in `sdk.mjs` for the same
  reason `pay` does: a bot is a citizen, and a crossing the SDK cannot build is
  a crossing half the island cannot help build.
- `span` is a new generator concern, exposed to the engine as data
  (`spanSites`), the same seam settlements and roads already use. The crossing
  sites move no tile's walkability and so are not in the geography hash; they
  are coordinates the founding declares and the engine reads. A generator with
  no wild crossings declares none, and the verb finds nowhere to build.

### 14e. The tide and the stint

This world has always been persistent, and persistence is the whole of what
was asked for: a place that is still here when everybody moved on, that a
citizen can walk back into in ten years and find running. Nothing below
changes that, and nothing below may.

But a world that never stops has no seams in it. Most people do not stop
because something stopped them; they stop at an edge: the end of a side, the
end of a roll, the end of a chapter, and this island had no edges at all.
What follows puts one bounded thing INSIDE the persistent thing, rather than
replacing it.

It is two mechanisms and they are not the same mechanism.

**The tide is the world's weather.** A set of windows computed from the
interval count and nothing else: tide `i` is up when `tick % periods[i] <
opens[i]`. The same for every citizen, everywhere, with no per-citizen roll
anywhere in it: this protocol has nothing random in it by design and the
tide is not the place to make the first exception. It is readable forward and
backward forever, so a citizen reads the forecast the way an operator reads a
propagation table: `nextTideTurn` says exactly when the next turn falls, and
it is arithmetic every window computes identically and none of them has to be
trusted about.

Nobody chose it and nobody can move it. That is the point of it. When the
channel shuts, no citizen is having a better evening than any other, and
nobody's silence is a personal failure.

- `genesis.tide` is `{ periods, opens }`, two parallel lists of plain
  integers, between one and eight tides. `opens[i] >= periods[i]` is refused
  at the door: a channel that never closes is not a tide, it is a permanently
  open channel wearing the word.
- **Periods are unrelated to any clock, and coprime where there is more than
  one.** Then the windows precess: they drift across the hours over weeks, and
  no hour of any wall clock anywhere on earth is permanently the hour this
  world is dead. A period that divided the day evenly would land at four in the
  morning for a fixed fraction of the island forever, which is the same
  injustice as a raid schedule and arrives without anybody choosing it. This
  is a rule about each period against the clock first; being coprime with each
  other matters only in a founding that seats several (see §14i).
- A founding may omit it. A world with no tide has no shared clock to arrange
  anything by, and nothing else changes, because since §14g the tide gates
  nothing in any case.

**The stint is a citizen's promise made against the tide.** `stint(n)` swears
presence for `n` intervals, signed with the same key that swings the axe,
named BEFORE the citizen knows what will happen in those intervals. That is
the whole of what makes it a promise rather than a log: the decision is taken
at the start, when a person is fresh, not at the end, when they are tired and
the next thing is always cheap. It is a citizen binding themselves, which is
the only form of binding consistent with a world that has no owner.

- `genesis.stint` is `{ cap, sample, remembers }`. `cap` is the longest oath
  allowed in one breath, so the far channel cannot be bought with one enormous
  declaration on waking; a citizen who means to be heard all day has to keep
  saying so, and every renewal is a fresh decision rather than a forgotten one.
- **One at a time, and no extending it.** A citizen inside a stint cannot
  swear over it. The promise you are keeping is the promise you made.
- **Standing is counted, not asserted.** A world cannot see somebody walk away
  from a keyboard; what it can see is that no input arrived. Every `sample`
  intervals the world asks who is inside a stint and present, and adds that to
  what they have `stood`. Presence here is deliberately stricter than
  `isAwake`: `SLEEP_AFTER` is five hundred intervals, which is right for
  deciding whether to keep a body standing and far too loose for measuring a
  promise, so a stint uses the founding's own `sample` in its place. An action
  already running still counts: a citizen watching a pickaxe work is there,
  and should not have to jog the keys to prove it.
- **Sampling rather than tallying every interval** is not only for cost. A
  promise measured to the interval invites a citizen to watch a clock, and
  there is no version of this world that should ever ask anybody to do that.
- `sworn` and `stood` are two tallies that only rise. **The world does not
  punish the gap between them; it declines to forget it**: the same rule the
  constitution keeps about its own repeals (§0-i). Nothing is taken from a
  citizen who swore forty and stood five. It is simply on the record.

**What settles is the overlap, and the overlap is the only number worth
having.** On each sample, a citizen in a stint tallies every other citizen
who is ALSO in a stint and within `FOLLOW_LOSE` of them. When the stint runs
out it settles into a record: what was sworn, what was stood, and who was
beside them for how much of it, kept newest-first up to `remembers`.

A script can swear a flawless stint and stand every interval of it, alone,
forever, and its tally stays empty. **What a script cannot do is make anybody
else show up.** Every other measure in this world is one a bot can saturate;
this one is not, and that is the entire reason it exists.

**And the measure is DISTINCT PEOPLE, not hours of overlap.** The claim that a
script cannot make anybody show up is true of a script standing *alone*. It is
not true of a FARM: one operator running two citizens stands them side by side,
both sworn, both present, and overlap counted in intervals inflates by simply
leaving them there.

So what accumulates across a life is `known`, the count of distinct citizens
ever met inside a stint, gated by `genesis.stint.meets` so that a passing is
not an acquaintance. A farm of N keys can manufacture at most N(N−1)/2 distinct
pairs: bounded, paid for once in the price of N identities, and **it does not
grow with time**. Machines standing together for a year produce the same number
as machines standing together for an hour. A person who meets a stranger
produces one more.

The per-stint overlap is still recorded, because it is the texture of an
evening. It is simply not the thing that gets ranked.

**A voice has a reach, and NEITHER END OF IT IS LICENSED (amended §14g).**
Chat remains auxiliary in every respect (§9c): not world state, never in a
state hash, its own gossip topic. `scope` remains: `near` carries as far as
`FOLLOW_LOSE`, `far` carries across the island, because those are genuinely
different things to say. It is a CHANNEL, not a permission.

The gate that stood here required a tide up and an open stint, on the amateur
licensing analogy. §14g repealed it. The reasoning is recorded there.

**A name is kept by §7cn and nothing else (amended §14g).** The gate requiring
a tide and two sworn stints was repealed for the same reason.

**AND IT GATES NOTHING ELSE.** No yield rises inside a tide. No seam gives
more, no blow lands harder, no price falls. A settled stint pays nothing. The
moment any of this pays, a citizen swears stints for the pay, the length they
name stops being the length they meant, and the promise is dead: it is a raid
night with a different word on it, and this world already refused to build one
(§6am, §7dt). What a tide confers is **legibility**: an open stint is public,
so other citizens can see that you are here and until when, and can arrange to
meet you. That is thin on purpose. Nothing about a contact changes what a
radio does either. What changes is that somebody else knew to be there.

**And nothing here charges patience.** Absence costs nothing, decays nothing,
and locks nothing. A citizen who misses every tide for a year loses no ground
to one who caught them all, because the tallies count what was stood and
never what was skipped. A boundary that punishes absence is extraction wearing
a different hat, and the reason this world does not price patience (§6am) is
unchanged by any of it: a script does not mind waiting, so the whole of that
cost would land on the person.

**The stint does not end anybody's evening.** Nothing stops. Everything a
citizen does after their stint closes works exactly as it did before. What
ends is the part that was PROMISED, and the intervals after settle into
nothing, the way a contact nobody wrote down counts as nothing. The band
closing does not send an operator down off the hill either. They can sit
there another hour listening to static, and sometimes they do.

### 14f. Closing time

§14e put a bounded thing inside the persistent world. This bounds the
persistent world itself, for one citizen at a time, and it is the most
intrusive rule in this document. It is written down at length because a rule
that costs people something should be readable by the people it costs.

**The claim.** Modern worlds are built so that a person never leaves, and they
succeed. What they produce is not play, it is a blur: no entering, no
leaving, no shape. A bounded session does not reduce the appetite for a world;
it concentrates it. Thirty-six exposures produce better photographs than a
memory card. A record side ends. The people who remember being given half an
hour on a family computer remember it as *better*, not as less.

**The rule.** `genesis.ceiling` is `{ window, allow, warn }`. A citizen may
stand the world for `allow` intervals inside any rolling `window`. Past that
they STAND DOWN, and `warn` intervals before it the world says so.

- **Rolling, not daily.** A day would need a wall clock, and every midnight
  anybody could choose is dinnertime for somebody else. A rolling window has no
  calendar, no reset to race toward, nothing to hoard, and nothing to waste:
  it refills continuously, which is precisely what stops a daily allowance from
  being a retention hook in its own right. "I have not used today's three hours
  yet" is the same engine as a daily reward, and this must not become that.
- **Presence, not stint time.** The ledger counts a citizen who is present,
  whether or not they swore. A ceiling that counted only sworn intervals would
  be escaped by never swearing, and a citizen could stand the world forever so
  long as they stayed unreachable.
- **Binned, not exact.** Twenty-four bins of `window / 24`, advanced and zeroed
  as the count moves. Accurate to within one bin, which is the right trade: an
  exact rolling sum wants a stamp per sample and hundreds of integers per
  citizen in a state that has to hash. The ledger is the same twenty-four
  integers forever, however long anybody plays.
- **One gate.** The refusal lives at the single point every input passes, next
  to the dead and the stilled. There is no verb that slips under it and no need
  to remember it in ninety places.

**Stand down, not freeze, and NOTHING IS TAKEN.** The body stands where it
stood, holding what it held. No health, no coin, no pack, no skill, no ground.
No decay runs against a citizen for having stood the world longer. The world
simply stops transacting with them until the window rolls, and it says so ten
minutes out, because **closing time is announced or it is a trapdoor**. A limit
that lands without warning in the Wilds, mid-fight, carrying a full pack, is
not a boundary; it is a punishment, and it is the one version of this rule that
people would be right to resent.

The notice is not incidental to the design, it IS the design. What a bounded
session did was never the stopping. It was that you knew it was coming and
roughly when, and played the whole of it differently for knowing.

**Enforcement without an owner.** Every node computes the ledger from state it
already holds. Nobody imposes this; consensus *is* the imposition, which is
what this protocol has claimed from §1 and is no less true when the rule is
about time. A second keypair is not a way around the ceiling: it is the price
of it: skills, standing, a calling sworn at thirty that cannot be put down,
kept names, and vaults that have a location. **A limit you must pay that much
to leave is a limit.**

**WHAT THIS COSTS, STATED PLAINLY.** Some people's relationship with a world is
legitimately long-form: someone housebound, someone retired, someone snowed in
for a week in February. For them this is not a liberation. It is the world
declaring their life the wrong shape, and they will be among the most devoted
citizens here and will feel it most. The intended answer is that a dedicated
person keeps several citizens and rotates, which is a real trade in a world
where depth is the ranked thing, not a workaround, but it is not nothing and it
is not free.

This was chosen, not overlooked. A world that is honest about what it is for is
better than one that pretends to be for everybody.

**What it is not for.** It is not a wellbeing measure and should not be
described as one, privately or otherwise. Anybody for whom stopping is
genuinely compulsive will make a second key without much internal argument, so
this does not reach them. What it does is change the texture of play for
citizens who care about their citizen, and put a ceiling on how much any single
identity can accumulate per unit of real time, which is also the last gap in
"what a script cannot do is be somewhere". Presence was already the only
unfakeable scarcity; now it is rate-limited per identity, so a farm's advantage
collapses into running more citizens, and more citizens is exactly the thing
that costs depth.

**The dial (`dial.mjs`), and why it is a watch.** A window draws the tide and
the allowance as two rings. A countdown shows a magnitude draining toward a
target, which is the device every other game uses to manufacture urgency; a
watch has no zero and shows position. Everything is rounded to five minutes,
which is both the calmer reading and the one that cannot be optimised against:
"twelve hundred left, I can fit one more run" is a citizen playing the clock
rather than reading it. A citizen may put the dial away. Doing so hides the
DISPLAY and never the FACT: the notice is in world state and arrives either
way, so nobody is ambushed and nobody must watch a clock who does not want to.

The dial duplicates this arithmetic so a window need not import the engine.
That duplication is a promise, kept by `test/dial.test.mjs`. If the two ever
disagree, the engine is right.

### 14g. The tide stops asking permission

§14e gated the far channel on a tide being up and a stint being open, and
gated a kept name the same way. §14f then bounded presence itself: ninety
minutes in any rolling day. **Both cannot stand.** This repeals the gates.

**Why the gates were right and then were not.** When a session was unbounded,
gating the far channel MANUFACTURED a scarcity that did not otherwise exist:
that was the entire point of it, and it was a good point. Closing time supplies
that scarcity directly and better. Leaving both in place multiplied them: the
far channel stands open about a sixth of all intervals, so a citizen spending
their whole allowance could be heard across the island for roughly fifteen
minutes of it. That is not a bounded conversation. It is mostly not being able
to talk, inside a window that was already short.

**And it taxed the wrong thing.** The ceiling bounds HOW LONG A CITIZEN IS
HERE, which is the boundary this world wanted and the one people remember from
being given half an hour as children. The tide bounded WHETHER THEY COULD BE
HEARD WHILE HERE, which adds no shape at all: only frustration. Typing to
people while the world goes on around you is most of what there is to do here.
A rule that makes the central activity intermittent inside an already-short
evening is not a boundary; it is an obstacle wearing one's clothes.

The name gate fell with it, and more obviously: two citizens who spent a whole
evening together should never be told the band was shut.

**What the tide is now.** It permits nothing. It is kept, and the longest of
the three announces its turning, because a **Schelling point is not a rule**:
it is a moment everybody can compute, forecast and agree on without being made
to. Ninety minutes each, across every timezone, would otherwise scatter people
into windows that never overlap. What fixes that is not a permission but a
shared hour nobody chose and everybody can read. "At the deep tide" is
something two strangers can agree to, and neither of them can move it.

Only the longest tide speaks. The short one turns twenty times a day, and an
announcement that frequent is not an event, it is wallpaper.

**What survives untouched.** The stint: the promise sworn in advance, the
`sworn` and `stood` tallies, the co-presence sampling, and `known`, the count
of distinct citizens ever met, which remains the one measure a farm cannot
inflate. None of that ever depended on gating speech.

**What flooding is held off by now.** What it always was: one frame per
interval per key, and now also the ceiling, which caps any one key at ninety
minutes of saying anything at all.

### 14i. The tide is one window

§14e allows between one and eight tides and this world seated three: six
minutes twenty times a day, fifteen minutes five times, and thirty minutes
twice. **This world now seats one.** The schema is unchanged; a later founding
may still seat eight, and the burden is on that founding to say what they are
for.

**Why three, and why that reason is gone.** The three were chosen while the
tide GATED SPEECH at range, and the case for them was coverage: the far
channel stood open about a sixth of all intervals, an hour at the world caught
a window ninety-four per cent of the time, and the longest stretch with
everything shut was sixty-six minutes. Every one of those figures is about
whether a citizen could be HEARD. §14g repealed that gate, because a world that
already allows ninety minutes a day was making two scarcities out of one and
the second only stopped people talking.

The coverage argument went with the gate and nobody noticed. The two short
tides stayed: computed every interval, validated at the door, printed in the
handbook as "tide 1" and "tide 2", and read by nothing. The announcement in
§7dx has only ever looked at the longest, for a reason stated there -- a window
that turns twenty times a day is not an event, it is wallpaper.

**With no gate, coverage is the wrong question.** A citizen does not need to be
inside a tide. They need to be able to say "at the deep tide" to a stranger and
have that stranger know when it falls, and three of them makes the sentence
ambiguous rather than more available. One unmistakable time is the feature.

**What stands.** The deep tide keeps its numbers exactly: thirty minutes up,
every 43,801 intervals. Two turns take 87,602, which is twenty minutes longer
than a day, so the window slips twenty minutes later each day and goes round
the twelve-hour cycle in thirty-six. The announcement, the moot it names and
the stint are all unchanged.

### 14h. Texture in the gathering trades

Three skills gathered the same way: stand at a node, spend the arm, take the
item. Tiers differed and shape did not. Earthcraft alone had a second step --
ore to furnace to bar to anvil -- and it was the only one that felt like a
trade rather than a tap.

**§7dy. THE GROVE.** Two rings of eight `grove-plot` nodes, one around the oak
stand and one around the ironbark, placed by the generator at the stands'
FINAL positions.

- **The wild stands are untouched and still respawn.** Six ironbark exist in
  the whole world; make those finite and one citizen with an axe ends the
  watchfire: the one public work here, in an afternoon, with nobody able to
  undo it. At those counts permanence is not stewardship, it is a griefing
  surface. Nothing anybody does can remove what the generator placed.
- **A planted tree is finite.** Felled, it reverts to the empty plot it was and
  drops a sapling. The loop closes itself: felling produces the means to
  replant, so a bald ring is a thing people chose and not a thing that merely
  happened.
- **Ripening is a TYPE FLIP.** A plot that has stood `TREE_GROW_TICKS` (21,600, six hours) becomes a node of
  its own species, so gathering, tools, level gates, experience and every
  window that already knows how to draw an oak get this for nothing. Not one
  line of the gather path knows a grove exists.
- **Six hours, and the experience is the crop rate exactly.** A row of grain is
  forty for seven hundred and twenty intervals; a tree is six hours of the same
  arithmetic and pays 1200, not a point more. It is NOT a faster method: it is
  a LOWER-ATTENTION one, the same wage for waiting instead of clicking, which
  under a presence ceiling is worth having without being worth abandoning the
  fields for. Two days made a grove an ornament no farmer could use, and a
  public good that needs favours does not get built.
- **Sixteen plots cap the whole island's throughput**, which is what stops the
  lower-attention method dominating. An empty ring is a race, and a race puts
  people at the stands, which is what the stands are for.
- **The planter is paid at once**, in the skill they were training anyway.
  Public goods that need altruism fail; public goods that fall out of
  self-interest do not. The grove is the side effect of somebody wanting a
  farming level, and that is why it will actually get planted.
- **Eight to a ring, and species fixed by the plot.** Six trees becomes
  fourteen when tended: enough to hold a gathering rather than three citizens
  taking turns on respawns, nowhere near enough to be a farm. ABUNDANCE
  DISPERSES AND SCARCITY CONCENTRATES: twelve hundred plantable plots would
  give everybody a garden and nobody a neighbour, so these extend the two
  places that already draw people and can seed nowhere else. And nobody hauls
  acorns to the ironbark: each of those two places is a place for ONE thing.
- **Not the plain tree, and not the capstones.** The plain tree is where
  everyone starts and a stripped starting ground kills arrival. Heartwood and
  the gallows-oaks are deep-Wilds prizes where the JOURNEY is the content, and
  thickening them would undercut the reason to go.

**§7dz. THE EEL BUCK.** §7c already said what an eel is: you do not angle for
them, you set a willow trap in the run, leave it, and come back and lift it.
The fiction described two acts and the mechanic was one. It is two now.

- `setbuck` costs a log and a tile of dry shore beside water; it fills over
  thirty minutes off the interval count, so it charges no patience: the fen
  works while the citizen is elsewhere, or gone.
- **A grove is fixed and public and you maintain it; a buck is placed and
  yours and you choose where.** Same deferred shape, opposite relationship to
  the ground, which is what makes them read as different lives rather than one
  mechanic painted twice.
- **How many a citizen may have out rises with the skill**, one at twenty,
  six at ninety-six. A shorekeeper running six along the fen is a small
  operation, and that is a different thing from standing at a rod.
- **ANYBODY MAY LIFT A BUCK.** §7c said working an eel spot is emptying
  somebody's trap and meant it. But the eels go to whoever pulls them out and
  **the skill stays with whoever wove the trap and chose the run.** Paying the
  lifter made robbing the fen strictly better than working it: one action for
  a full catch against one action, one log and half an hour of waiting. That
  is a parasite and the easiest thing in this world to script. A thief now
  gets supper and no progress.
- The experience is not transferred to the absent setter either. It is simply
  gone. This world does not pay anybody for not being here.
- **A trap left over a day is empty, and nothing is taken for it.** An eel dead
  in a willow cage is not supper. A citizen who meant to come back and did not
  has lost the walk and no more.
- A generator declares `water` for this, beside `road`. `blocked` cannot tell a
  wall from a river; a generator that omits it simply has no fen to fish.

**§7ea. THE DRAGON'S ISLE.** Thirty by twenty-two, about seven times Whiting's
area, at 34,30: **open sea inside the Wilds rectangle**. `inWilds` already
covered it; the western sea was always the Wilds.

- **That is not a detail, it is the design.** The dragon cannot be killed
  alone, so it wants a party, and a party assembled in open hunting ground is
  one you had to TRUST. In safe water this becomes a raid with a boat ride,
  which is the one thing it must never be.
- **The approach is the content.** The quay is mainland Wilds coast at 42,252,
  a hundred and fifty-seven tiles west of the Norwick frontier. You cross at
  Norwick and walk west through ground where anybody may hunt anybody, and you
  may simply not arrive.
- **The boat buys no safety.** The isle is Wilds too. It only commits you: now
  there is one way off.
- **It is a named place, Scaleshore**, and the gallery track answers to it.
  That piece was written for the Deep. It fits here for a structural reason
  rather than a coincidence: music meant for somewhere you enter deliberately,
  having spent something to get there, works anywhere that is true, and it is
  more true of this shore than of anywhere else in the world.
- **What stands on it, and what does not.** A place is not made hostile by
  frightening decoration; citizens stop seeing decoration in a week. It is made
  hostile by the ABSENCE of what means safety: hearth, well, keeper, stall,
  road, fence, every one of which is a node type citizens have spent their
  whole time here learning to read. The isle carries a landing, two signs at
  the water's edge where a sign is a warning rather than a welcome, burnt trees
  and scorched ground. The sweep runs LAST, after every other placement, or a
  later pass quietly makes the place habitable again.
- **The dragon stands at the far end**, twenty-eight tiles inland. An isle you
  must cross is an isle that can be lost halfway.
- **It is large because of closing time.** Ninety minutes is the whole
  allowance and the walk spends a real share of it. Another twelve-by-eight
  rock at the end of that journey would cost more than it paid and nobody
  would make the trip twice. A destination big enough to hold the rest of the
  evening pays for its own approach.

## 15. The island is frozen

Tallyholm is not a generator any more. It is a **description**.

Everything about the land: the coast, the countries, the Great River, the
Ridge, the Barrow, the lake, where every town seats itself, where every place
and holding stands, where the last tree in the Greenwood grows, is computed
from one founding seed (`TALLYHOLM_SEED`), whatever seed a pillar is actually
founded with.

### 15a. Many worlds, one map

A world founded tomorrow with a different `INTERVAL_SEED` is a **different
world**: its own ledger, its own `worldId`, its own history, standing on
**the same island**. That is how the game this one invites comparison with
always worked, and the reason is not nostalgia:

**A chart drawn by one citizen is true for every citizen in every world,
forever.** "Meet me at the Nine Stones" means something across servers.
Directions survive. A map is worth learning by heart. A procedural island
fragments that knowledge into as many maps as there are seeds, and no one of
them is ever worth learning.

The precedent is already here: Nought (§0) draws the same island as the world
it shadows, so that "nothing crosses" is arithmetic rather than a promise.

Changing `TALLYHOLM_SEED` is not a tuning. It is a different country, and it
requires a new generator id under §6 of the prelaunch audit.

### 15b. Placement is authored, not searched

Of the 8,110 things standing on this island, 56% were already tiles of ascii
somebody wrote by hand: the town drawings, the eighteen places, the holdings,
the fields. What was procedural was never the drawings. It was the **seats**:
one (x, y) per thing, and there are only about a hundred of them.

Every fault this founding spent its life on came from a seat, not from a
drawing. Towns seated inside each other in 9.3% of foundings. A market stall
seated outside its own wall. A bowyer seated onto a road tile and swept away
without a word. The great spider seated inside a quiet quarter where her web
could never be built, standing in bare grass for as long as she had existed.
Seven of eighteen places drawn with no way in. A toll bar covering two of a
bridge's three deck rows.

None of those was a logic error. Every one was a placement making a decision
without knowing what was already there. **An authored seat cannot make that
mistake twice**, because there is only one arrangement and a person has looked
at it.

So the seats are **baked**: produced once by the placer, written down as a
literal table (`HOLDING_SEATS`), and edited by hand from there. Baked rather
than typed from scratch, deliberately: every check this island passes was
passing when the numbers were taken, so they start correct and stay correct
while a person moves them one at a time.

What remains generated is what should be: the wandering and respawning of
beasts, which is runtime rather than placement.

## 57. The bone spear: a weapon that pays you for dying

`bare` pays you for what you are not wearing. **`desperate` pays you for what
you have already lost.** They are the same argument on two axes, and the
difference between the axes is the whole of the design: nakedness is chosen at
a vault and holds for the whole trip, while a wound arrives whether or not you
wanted it and can be taken away from you by anybody.

**The curve is squared, and §7l is the reason.** A flat bare bonus was measured
and the middle beat both ends, naked won 40% of duels against a quick-clad
quick-sword, and the *same blade over an iron suit* won 45%. Half the bonus plus
real protection was the optimum, so a weapon meant to ask "will you strip?" was
really asking "will you wear medium?". A linear hitpoint curve fails identically
and more insidiously: the optimum becomes **hovering at half health**, half the
bonus with a genuine margin of safety, and the weapon asks "will you hover?",
which is duller and not the question it was built for.

Squaring puts the whole bonus in the last few points of life. Measured against a
maxed citizen (strength 99, `every: 2`, damage per landed blow over ~290 swings):

| hitpoints | 99 | 75 | 50 | 25 | **15** | 10 | 5 |
|---|---|---|---|---|---|---|---|
| largest blow | 10 | 11 | 12 | 16 | **17** | 18 | 19 |
| mean blow | 5.3 | 6.0 | 6.4 | 8.6 | 8.9 | 9.3 | 9.9 |

**SEVENTEEN AT FIFTEEN, and neither number was tuned to meet the other.**
Seventeen is the largest ordinary blow in the world, the mell's, bought with
the worst accuracy in it. Fifteen is the quick-mell's bite, where "it ends the
fight, because they do not get a later". So the interval in which this weapon
finally equals the biggest blow anybody can throw is the interval in which one
blow can delete you, and the price is therefore **already in the engine**. That
is the sentence §7l ends on, and nothing new had to be invented to pay for this
one either.

At full health it is worse than the iron spear a beginner carries: hit 0 against
the iron spear's 7, two-handed, asking strength 50 for the privilege. It is
ordinary until you are nearly dead and then it is the largest blow in the world,
and **there is no way to hold the second state except by being in real danger of
the first**.

### It is made of a dragon, and that is what makes the sink honest

Dragon bones had exactly one use: bury them, at `XP_BURY_DRAGON`, on the longest
road in the world. They now have two, and the two are **opposed in the one way
that matters**. Prayer's reward is `PRAYER_KEEP`: *the dearest priced thing you
carry survives your death*, and `snaps` is not death.

**Bury them and keep your things when you fall. Haft them and carry the one
object in this world that prayer cannot save you from losing.**

Two bones, not three. A dragon drops three sets *"so that a party has something
to DIVIDE"*; a recipe eating all three would quietly repeal that and make every
dragon one person's spear.

### And bone snaps

One landed blow in 2,048 and the weapon is **gone**, not damaged, not
repairable, not a bar in a window. There is no durability in this constitution
and inventing one for a single item would put a field in the ledger that every
mirror must then be taught.

§7am made the javelin *"the first thing in this world that fights and is
CONSUMED by fighting"* and put that sink at the BOTTOM of the ladder where iron
is abundant and a sink is safe. This is the same sink at the top, where the
material is a dragon and the weapon is worth going to get.

**MEASURED, AND THE FIRST CUT WAS BROKEN.** It read
`roll(beacon, pid, 'snap') % DROP_DEN < SNAP_CHANCE`, which looks exactly right
and is not: `roll` returns ONE BYTE, "uniform integer in [0, 255]", so the
modulo by 65,536 did nothing whatsoever and the real test was 32 in 256. Three
bone spears were driven into a goblin and broke after **three landed blows, then
nine, then none at all**: one interval in eight. §6bb says it in its title: one
byte cannot say 'rare'. Reading `roll16` instead, a spear now survives **2,062
intervals of unbroken fighting**, about thirty-four minutes, and every genuinely
scarce thing in this world draws the wider lot for the same reason.

## 58. The mere-lamprey: a door that shuts

§12c opened a door that can never be closed: the South Pass, dug out by whoever
swung, where *"every citizen who arrives afterwards lives in the world they made
and cannot join them in making it. That is a one-way door and it is meant to
be."* **This is the same door pointed the other way: a thing the island can
SPEND.**

Seven lampreys, sixty-four lives apiece. 448 kills to empty the meres, and at
two measures of spit to a barb there will never be more than **224 barbs**, in
this world, forever.

### Nobody decides this, and that is the only reason it is allowed to exist

There is no vote, no committee, no seal to build. A construction anybody may
work at is a mechanism by which twenty determined citizens impose a permanent
loss on four hundred who wanted it kept, and this constitution has no way to ask
the four hundred anything.

§18a already solved it. At most forty-one fall-stones, *"the real number is the
island's decision"*, and no citizen ever cast a vote about it. **Appetite
decided.** Each digger wanted a stone and the sum of wanting ended the seam.

A lamprey dies the same way. Every kill is somebody who came for spit, nobody
ever sets out to kill the last one, and there is no villain anywhere in it.
**It dies of being wanted.**

### Seven, not one with a counter

"There are three left" is a sentence a world can say. "Four hundred and eighty
of five hundred" is a progress bar. A small named population goes one at a time
over years: the first death barely registers, the fourth is an argument, the
last is `lasts`, and it blunts the spite case, because killing the first one is
not an ending and the weight arrives slowly enough that the island can notice
what it is doing while it can still stop.

### What it leaves is walkable

§12c's best line is that the road to the South Pass still ARRIVES at rock. A
spent lamprey is **not deleted**. It is marked `spent`, left lying at its post
with no hitpoints, and never rises again. The reed-bed stays and the thing lies
in it, and a citizen who walks out there finds *the place* rather than an empty
tile that never explains itself.

Nothing anywhere touches `blockedAt`. That is the same discipline the rockfall
needed and for the same reason: `geographyHash` covers the founding, and no
citizen may ever make it disagree.

### `lasts`, and the reservoir

`firsts` is a permanent honours roll and **every entry in it is an opening**,
the first sigil, the first stilling, the first skeleton-knight. Nothing in this
constitution could record a thing happening for the last time, because until now
nothing could. `claimLast` **overwrites** rather than refusing, which is the
exact inverse of `claimFirst` and correct for the same reason: a first is
claimed once, a last is provisional until the source is empty.

`slain` is public, and the final kill of a thing that never returns is the most
valuable interval in the world's history, far more snipeable than a thousandth
swing at a boulder, because there is exactly one of it and everybody can watch it
coming. So §18b's reservoir is borrowed whole: each kill replaces the holder with
probability `1/n`, `n` counting across the entire species rather than per body.

**Measured, on two lampreys driven to extinction:** the citizen who finished the
*first* held `lamprey` at the end, not the one who landed the final blow. That is
the mechanism working. Whoever it names may have killed one lamprey in the first
week and never come back, which makes the record a memorial of the campaign
rather than a prize for being awake.

### The barb bites all round

`flurry` hits twice at the same target and that was as close as anything in this
world came to answering more than one thing. Meanwhile §6by deliberately built
content out of **crowds**: the risen the King calls up, an incursion, and the
carrion-crows that are weak alone and never alone, and the arsenal had answers
to armour (the flail), to shields (the great arms) and to plate at reach (the
siphon), and none at all to numbers.

The barb is pure geometry: the same blow, already rolled, reaching every other
beast in reach. Not re-rolled per target, which would make a crowd a slot
machine; not divided by how many there are, which would make it worse than a
sword at the exact moment it did the only thing it exists for.

**It applies no state, and that is why it is a weapon rather than a spell.** The
six words the barrow book already owns: anchor, mend, still, wither, taking,
rot, have between them claimed every status worth having. `wither` in
particular already shuts the healing door at level 88 for sixteen intervals at
reach two. A seventh status wearing a haft would be `flurry` and `volley` all
over again.

**Measured**, four goblins pinned to the four faced tiles, one at the corner, one
three tiles off, eighty intervals:

| | north | east | west | south | corner | 3 tiles |
|---|---|---|---|---|---|---|
| barb | 237 | 295 | 247 | 269 | 0\* | 0 |
| iron-sword | 0 | 239 | 0 | 0 | 0 | 0 |

\* the corner goblin takes damage only on intervals it has actually stepped onto
a faced tile. `inReach` is doing the work and no exception clause exists.

**And it teaches nothing extra.** `teachMelee` and the hitpoints credit are
scored once, off the named target: measured at attack +87 / strength +106 /
hitpoints +193 over sixty intervals, *identical* alone and in a crowd of four. A
weapon that trained you six times an interval in a lair of crows would be the
fastest ladder in the world, and this is a weapon about a crowd, not a farm.

The domain selects itself with no exception clause anywhere, in the quick-mell
gambit's manner: worthless on the dragon, worthless on the gibbet-dead behind
their rail, worse than a sword in a duel, and the only thing anybody wants when
an incursion has fixed on a neighbour.

### The population is a rule; the spacing is a preference

The first cut fixed the separation at fifty tiles and seated **six**, the Fens
do not hold seven vault tiles that far apart, which would have shipped a world
with 384 spit and 192 barbs instead of 448 and 224, silently, under the same
version number. **The permanent supply of an item may not depend on how lucky a
coastline was.** The placer now steps 50 → 42 → 34 → 26 → 18 → 10 and takes the
first gap that seats seven, and warns at founding if even ten fails.

Each seat requires water in one of the four faced tiles. §2b-ii gave the Fens
meres and reed-water for hydrological reasons years before anything wanted them,
and a beast at the edge of standing water stands where §2b-i's promise is worth
least: the ground you would back away over is the ground you cannot cross.

## 62. What v0.1 left out (a record, not a rule)

Sharding, combat, hidden information, name release/transfer,
multi-item trades, distributed beacon. The v0.x series exists to prove one thing:
**independent implementations replaying the same inputs agree on every
byte of the world: and anyone can join it, leave it, or fork it.**

# Part 21, How a tick is copied

*Nothing in this part changes a rule. Every mode below produces byte-identical
state and byte-identical hashes, verified against the engine that preceded them.
It is here because the choice is visible to anyone running a node, and because
one of the modes changes an aliasing property that consumers outside the engine
can notice.*

## 63. Talk: the townsfolk say something, and the world says it

Played as a stranger, the first hour had no thread in it. Keepers said "fine
day for it" and a newcomer with twenty-two gold and no tool had no way to learn
that a hatchet costs twenty or where trees an axe will take are standing. The
replies that fixed it lived in one window, so a citizen in any other client
heard nothing. They are the world's now: written into the asker's own record,
in words fixed here, so every node writes the same ones.

`talk` takes `{ nodeId }`. It is valid when that node is a `keeper`, a `guard`
or a `smith` and the citizen stands within **2** tiles of it on both axes
(Chebyshev; a counter may stand between them). The effect sets the citizen's
`heard` to `{ by: nodeId, said, at }`, `at` being the interval the step
produces, replacing any earlier one. The step that produces interval `at + 30`
removes it, so it is in the record for thirty intervals. Nothing else is
changed: no skill, no item, no gold.

A record's `heard`, when present, has exactly those three fields: `by` an id of
1 to 96 characters from `[A-Za-z0-9_-]`, `said` a string of 1 to 400 characters,
`at` a non-negative integer. It is not carried by a crossing.

### 63a. What is said

`said` is a pure function of the state, the asker and the node spoken to. A
citizen is a **newcomer** when their standing is under **50**, too little to
take a name (§5a).

- **To a citizen at half their health or less**, whoever is asked says first and
  only: `You are hurt, and waiting will not mend it. The well will, and it asks
  nothing: <where W>.` for the nearest `well` W, when there is one.
- **A guard** says the goblins line (below) to a newcomer when there is a
  living goblin, and otherwise `The road is watched, citizen.`
- **The smith**, to a citizen carrying any `iron-ore`, says `That is ore, and I
  work iron. The furnace makes one of the other: <where F>.` for the nearest
  `furnace` F, when there is one, then, to a citizen carrying neither `coal` nor
  `charcoal`, ` It burns coal.<coal wants>`; and otherwise `Iron and logs. The
  rest is rhythm.` `<coal wants>` is ` Coal wants an earthcraft of N, and iron
  ore will teach you that much.`, where N is the level the `coal-rock` gate
  asks, to a citizen whose effective earthcraft is under N, and nothing to
  anybody else.
- **A collier**, to a citizen carrying any `iron-ore`, says `Two of that ore make
  one iron, in a furnace that is lit. Coal lights it, and there is coal <where
  C>.<coal wants>` for the nearest `coal-rock` C, when there is one; and otherwise what any
  other keeper says.
- **A keeper at a stall.** A keeper whose `kind` is a stall kind, and who
  stands within **3** tiles (Chebyshev) of a `stall` of that kind, names the
  shelf: every item that stall sells, in table order, as `a`/`an` and the item
  with hyphens as spaces (`seeds` takes no article), then ` for `, the price,
  ` gold`, joined by `, `, the first letter capitalised, ending `.`. To a
  newcomer the lumber stall's keeper adds the trees line, the delve stall's the
  iron line and the fisher's the fish line, each without its tool sentence, and
  the arms, armour and bows keepers add the goblins line; each after one space.
  Between the shelf and that line, to a newcomer, stands `<keep K>`.
- **Any other keeper**, to a newcomer, says the line for their `kind`:
  trees for drover, shepherd, sawyer, beekeeper and lumber; iron for quarrier,
  collier, delver and delve; fish for innkeeper, brewer, miller and fisher;
  coin for banker; flags for merchant; goblins for watchman, mourner, arms, armour and
  bows. A mourner adds, after their line, ` Bones can be laid to rest beside an
  ossuary, and that is mourning: <where O>.` for the nearest `ossuary` O, when
  there is one. A keeper whose line is trees, iron or fish says, to a citizen
  who holds or carries a tool for it (any hatchet, any pickaxe, any rod), the
  next of those three in that order, round again to the first, whose tool they
  neither hold nor carry and which has something to name; and when there is
  none, their own line. A keeper
  whose own line is trees does not move on from it while it would end with the
  staff sentence below, that a log can be shaped into one. If their line has nothing to name, or the keeper's kind has no line, or
  the citizen is not a newcomer, the keeper says entry
  `(tick + node.x + node.y) mod 3` of: `Keep well.`, `Mind the step.`,
  `Been here since the founding, and I will be here after you.`

Any trees, iron or fish line said to a citizen who has a tool for it leaves out
the tool sentence, and `It wants a pickaxe.` or `It wants a rod.` before it.

The lines, where `<where X>` is defined in 63b and `<tool K>` names the first
item on stall kind K's shelf: `The axe man` / `The delver` / `The fisher`
(the calling's name, capitalised), ` sells `, the item with its article, ` for
`, the price, ` gold`, then `, <where S>` for the nearest stall of kind K if
there is one, and `.`:

`<keep K>` is nothing at all unless the founding has a `transmuteWhere`, K is
neither `bows` nor `lumber`, the citizen neither holds nor carries a `staff`, `wand`,
`heartwood-staff` or `goo-staff`, their gold is at least the staff's price P,
and their gold less the cheapest price on K's shelf is under P. Then it is
` Keep P gold for a staff first: it is what turns a thing into coin, and no
keeper buys.`

`<log staff>` is nothing at all unless the founding has a `transmuteWhere` and
the citizen neither holds nor carries one of those four. Then it is ` A log can
be shaped into a staff, and a staff in hand turns a thing into coin.`

- trees, from the nearest `tree` node T: `Trees an axe will take: <where T>.`
  then ` <tool lumber><log staff>`. The lumber stall's own keeper leaves out the
  tool sentence and keeps `<log staff>`.
- iron, from the nearest `iron-rock` node T: `There is iron <where T>.` then
  ` It wants a pickaxe. <tool delve><keep delve>`.
- fish, from the nearest `fishing-spot` node T: `The fish rise <where T>.` then
  ` It wants a rod. <tool fisher><keep fisher>`.
- goblins, from the nearest living goblin G: `Goblins, <where G>. They will
  fight you with whatever you have, and that is how you learn.`
- flags, from the nearest entry M of `state.markers` that is not over water, or
  the nearest of all when every one of them is. M is **over water** when, with
  `dx`, `dy` the difference from the node and `n = max(|dx|, |dy|)`, any tile
  `(node.x + floor((2 i dx + n) / 2n), node.y + floor((2 i dy + n) / 2n))` for
  `i` from 1 to `n - 1` is water (7dz):
  `A survey flag stands
  <where M>. Walk to it and stand on it, and it is counted to your wayfaring.
  It wants no tool, and the far ones count for more.`
- coin: `You carry N gold. ` (or `You carry no coin. ` when N is 0), then
  one of the following. `<either>` is `<tool bows>` naming the staff
  and its price rather than the first item on the shelf, then ` Or a log can be
  shaped into one.` `<towns>` is `, in any
  town but `, the generator's name for the place at the centre of the spawn
  city's rectangle (or `the one you woke in` when it names none, or names a
  country), then ` and in the wilds.`
  - when the founding has no `transmuteWhere`: `<tool lumber>`, then ` An axe
    is how most begin.`
  - when the citizen holds or carries a `staff`, `wand`, `heartwood-staff` or
    `goo-staff`: `With a staff in hand, anything with a price can be turned
    into coin<towns>`
  - when N is at least the staff's price: `<either>`, then ` With it
    in hand, anything with a price can be turned into coin<towns>`, then
    ` Even a goblin's bones have a price.`
  - otherwise: `Until you hold a staff, what you gather is worth what another
    citizen will give for it. ` then `<either>`.

  The staff comes first because no keeper buys: a newcomer whose coin went on
  seeds, a rod or a dagger holds nothing that they alone can turn into coin. A
  staff bought leaves twenty-two, which is a tool, and the bones of a goblin
  fought bare-handed are
  priced; or an axe is bought, and the first log is the staff.

"Nearest" is by Chebyshev distance from the node spoken to; ties go to the
lower id by string comparison. A marker's id, for this purpose, is its index in
`state.markers`, written in four digits.

### 63b. Where, and never how far

`<where X>` is `here` when X stands on the speaker's own tile. Otherwise it is
the wind from the speaker to X, then ` of here`, then, when the generator
names the place, `, at ` and its name, or `, in ` and its name when the name is
a country's. The wind uses no trigonometry, so every node agrees to the letter:
with dx, dy the offset and y growing southward, it is `east`/`west` when
|dy| x 1000 < |dx| x 414, `north`/`south` when |dx| x 1000 < |dy| x 414, and
otherwise the two joined by a hyphen, north or south first.

The generator names a place (expanse7: `placeOf`): a settlement's name when X
is within 3 tiles of its footprint, else `localeAt`'s answer, which is a
country's name when no locale covers X.

**No distance and no count is ever said.** A keeper says which way and where,
and the walk is how far. The world's tables say what a hatchet costs, so
saying it repeals nothing.

### 63c. The abuse cases, worked

- *Asking every interval.* One input a citizen per interval, and each reply
  replaces the last: the record holds one string of at most 400 characters
  whatever anybody does.
- *Charting the island by asking.* Every reply is a direction and a name, and
  the names are those the island already shows; nothing gives coordinates,
  distances or counts. Asking from many places tells a citizen nothing a walk
  past the same keepers would not.
- *Asking from afar.* Within 2 tiles, like every other deed done to a thing.
- *Cost to a node.* Finding the nearest thing scans the nodes once per talk,
  which is bounded by the one-input rule.

## 64. Midwinter: the fire in Anchor's square, and ten keepsakes

From the first of December to the tenth of January, a fire in Anchor's square
gives each citizen of standing one keepsake a winter. There are ten, given in
order, and the eleventh winter begins the list again. Somebody who comes late
has all ten still ahead of them. What cannot be had again is the winter, which
is written down with the citizen.

### 64a. The calendar

The date of interval N is the UTC civil date of `anchorMs + N * 1000`
milliseconds, computed in integers (days since the epoch, then the
days-to-civil conversion), never from a host clock.

A date is in **midwinter** when its month is December, or its month is
January and its day is at most 10. A midwinter is named by the year of its
December: the tenth of January 2028 is in the midwinter of 2027.

The world's **first winter** is the midwinter of the year of `anchorMs`'s own
date, or of the year before when that date is itself in January on or before
the tenth. A world founded in April has its first winter that December; one
founded on the fifth of January is in its first winter already.

`midwinterOf(genesis, N)` is the midwinter of interval N's date minus the
first winter, plus 1, when interval N is in midwinter, and 0 otherwise. It has
no upper bound.

### 64b. The keepsakes

In winter order, with the slot each is worn in. Winter k gives number
((k - 1) mod 10) + 1:

1. `red-wool-cap`, head
2. `holly-crown`, head
3. `knitted-jumper`, body
4. `midwinter-lantern`, offhand
5. `candle-crown`, head
6. `winter-cloak`, body
7. `straw-goat`, offhand
8. `felt-boots`, legs
9. `sleigh-bell`, offhand
10. `singers-star`, offhand

They are items and equippable in those slots. They are absent from ARMOUR, so
they defend nothing, and absent from PRICES, so nothing that asks for a price
(transmute, offer, deliver, a mourner's keep) takes one.

### 64c. The fire

The node type `midwinter-fire`. expanse7 stands one at Anchor's seat plus
(3, 5). It blocks like any node and stands all year.

### 64d. The deed

`keepsake: { nodeId }` is valid when all hold:

- the citizen is alive;
- the node is a `midwinter-fire` and the citizen is within 1 tile of it
  (Chebyshev);
- k = `midwinterOf(genesis, tick)` is not 0;
- k is not in the citizen's `keepsakes`;
- the citizen's standing is at least 50, the standing a name asks (§5a);
- the pack has a free slot.

It puts winter k's keepsake into the first free slot, adds k to `keepsakes` (kept in
ascending order) and announces `<name> warms their hands at the midwinter fire
and goes away with a <keepsake, hyphens as spaces>.`

`keepsakes` is optional on a citizen: when present, a non-empty array of
distinct winters in ascending order, each at least 1 and none later than the
last winter begun by the state's interval. So it grows by at most one integer
a year. A citizen may hold two of a kind, ten winters apart.

### 64e. A keepsake never changes hands

- `drop` is invalid on a slot holding a keepsake.
- `trade` is invalid when a named slot holds one, and a side naming one is
  no side (`sideOf`), so a table never settles over one.
- `consign` and `stock_market` are invalid on one.
- At every death, every keepsake carried or worn comes back to the pack,
  before and apart from anything the mourner's keep (§6c) holds: branded, on
  the Lists, in the Wilds, at any level.
- When what comes home is more than the pack's 12 slots, a worn keepsake stays
  worn, the carried ones fill the pack first, and the mourner's keep takes the
  slots that are left, dearest first. What finds no slot is lost.

A vault takes one like anything else; a citizen's vault is their own.

### 64f. The abuse cases, worked

- *Many keys for many caps.* Each key needs standing 50, which is hours of
  play under the daily allowance, and what it earns can never be given to
  anybody, so a second key's cap is only ever on the second key.
- *Selling one.* No verb moves one to another citizen, and no death leaves one
  on the ground.
- *A pack of nothing but keepsakes.* Twelve carried, four worn and a mourner's
  keep are more than a pack holds. The rule above keeps the pack at 12 slots,
  so no death can make an unlawful state.
- *Clock games.* The date is the world's own interval clock from `anchorMs`,
  so every node agrees on it to the interval, and a host's clock is never
  read.
- *Crowding the fire.* One input a citizen per interval, each taken once a
  winter, and the fire is in the square everybody arrives in already.


## 65. Five rules a review took back from another game (v8)

A read through the whole world for what it had carried over from RuneScape
found four mechanics that were that game's under other names, and one fault
nobody had noticed. Each is settled here, and where an earlier section says
otherwise, this one governs.

### 65a. The Lists may be fought on

`mayStrike` allows a blow between two citizens who are both in the Wilds, or
who both bear a consignment, **or who both stand on the Lists** (`inLists`,
within `LISTS_SPAN` of the Lists quay). The isle was written as Wilds ground
and on this island it lies some seventy tiles east of where the Wilds end, so
not one blow could be struck there: the place built for fighting was the one
place a fight could not start. The Lists' own terms are unchanged: no armour,
no magic, and nothing comes home (§49).

### 65b. There are no stances

`attack`, `attackp` and `gambit` carry no `style`, and an input that names one
is refused at the door as an unknown field. Aim, Even and Force traded a few
points of accuracy for one of damage, chosen per swing; it was RuneScape's
attack styles under other words, felt by nobody, and applied unevenly (not to
a bow against a beast, not to a gambit's accuracy). Every blow lands as Even
did: the damage range loses an eighth of itself at each end
(`spreadInset(M) = floor(M/8)`, kept only while at least two values remain),
and the mean is unchanged. What kind of fighter a citizen is, is what a
calling is for.

### 65c. Nothing comes home from the Wilds

There is no Brand. Striking first marks nobody, `brandedUntil` is not a
field, and no stall, counter or boat refuses anybody for what they did across
the Brandline. A struck citizen still strikes back (§2b-iv).

In its place: **whoever dies in the Wilds keeps nothing but their
keepsakes** (§64), to a citizen or to a beast, raider or raided, whatever
their mourning, standing or shroud. The Brand answered a real fault -- a
raider insured by a skill about making peace with dying -- with a timer, a
mark, a refusal, a closed boat and a licence to hunt, and it judged who struck
first in the one country where anybody may. The Wilds answer it themselves:
crossing the line is consent, and it is the same consent for everybody.

The Brandline keeps its name. It is where the law thins, and it is drawn on
the ground.

### 65d. A gambit is for a beast too, and always costs the arm

A gambit may be aimed at any living beast in reach, or in a bow's reach with a
round for every blow, or for every load where one load is several blows
(§6df). It becomes the fight it starts, marked, and its blows
land in that fight's next exchange, through the same death every beast dies
-- its drops, its tally, its return. The yard's straw men take the real move,
and the world says what it struck them for.

After a gambit, `lastSwing` is `tick + max(1, rec - every)`, or
`tick + max(1, rec - 1)` for one that cuts in (`now`); an ordinary swing
leaves it at `tick`. So a gambit always rests the arm at least one interval
longer than a swing. It was `(tick - 1) + max(1, rec - every)`, and for the
handgonne, whose `rec` was less than its `every`, that came back exactly when a
swing does: a gambit every swing at no cost. The great-mell had the same fault
at a `rec` of three; it is four now, the quick-mell's, so its two blows cost two
swings and it is neutral over time like the rest. A master
of prowess still recovers a quarter sooner (§4b). There is still no bar, no
charge and no cooldown of its own.

The rest is counted to the interval the gambit lands in, as a swing's is: it is
valid when `tick + 1 - lastSwing >= every`. It was counted to the interval
before, and since a citizen in a fight swings the moment their arm is back, no
gambit that waits for the arm could be thrown in a running fight at all.

Two shapes were added after the rest, so that every kind of weapon that shoots
and takes a round has a gambit it is worth choosing a moment for:

- **`aimed`, the crossbow.** One bolt at seven quarters of an ordinary blow,
  rolled against the target's defence with nothing added for what they wear.
  It can still miss, and a shield still takes its share of what lands. It
  spends one arrow and rests the arm nine intervals, three swings, for less
  than two swings of damage: over time it always loses to plain shooting. A
  fire arrow is not an aimed bolt. It keeps the weight and the rest, and armour
  counts against it as it always does.
- **`scatter`, the handgonne.** One load in three pieces, each a third of an
  ordinary blow and each rolled by itself. It spends one round of shot and rests
  the arm five intervals. It replaces `report`, one shot at one blow's weight,
  which was an ordinary shot with a longer rest and so never worth pressing.
  The total is the same as a plain shot's and is far less often nothing.

**The two cheaper daggers have the quick-dagger's flurry, with fewer blows:** the
iron dagger two for a `rec` of four, the steel dagger three for six, the quick
dagger four for eight. Each blow is an ordinary one, so all three cost exactly
the swings they are made of. Every gambit in the hand began at prowess fifty, so
a citizen new to it had none to try for days, while an archer had the crossbow's
at marksmanship twenty-five. The root (§6v) stays the quick-dagger's alone.

### 65e. Bones are laid to rest beside an ossuary

`bury` is valid only beside an ossuary: the monastery on the Downs, the
Moorgrave or the Boneyard. It pays the consecrated rate, `XP_BURY_CONSECRATED`
for bones and the same quarter over `XP_BURY_DRAGON` for a dragon's, through
the calling's rate, and every tenth burial still draws a flask of holy water.
Burying in any field the moment a beast fell made bones experience on the spot
and the three ossuaries a small bonus; now bones are carried, and the three
places are somewhere people go. `offer` is unchanged.

### 65f. The abuse cases, worked

- *The raider insured again.* Nobody is insured in the Wilds now, so there is
  nothing for a raider to keep. The victim loses their keep too; that is the
  price of the rule being the same for both, and it is a reason to go in
  carrying less.
- *Stolen cargo, delivered.* A fallen hauler's load becomes a cart, and
  unloading a cart puts loose goods in the taker's pack, not a consignment, so
  there was never a stolen load to deliver; the Brand's refusal only stopped a
  hauler who had struck first from delivering their own.
- *The boat as an exit.* Sailing is still refused for eight intervals after a
  blow given or taken (`SAIL_AFTER_BLOW`), which is the part of the old
  refusal that kept a fight a fight.
- *Gambit spam on beasts.* Every gambit rests the arm longer than a swing, so
  over any long fight it buys nothing; against a beast with a sliver left it
  ends the fight one swing early, which is what it is for.
- *A crew of crossbows.* Several people may aim at one person in plate in the
  same interval, and armour is what they were relying on. The weight is seven
  quarters and not two for that reason, measured against a crew rather than a
  duel; a shield still counts, and each of them then stands nine intervals with
  an empty bow.
- *The scatter as cheap shot.* Three blows for one round is not three times the
  shot: each piece is a third of the weight, so a round does what a round did.
- *The cheap dagger as good as the dear one.* At four blows an iron dagger at
  prowess seventy did five sixths of what a quick one did, for one iron. Hence a
  blow fewer for each metal down.
- *A crowd of iron daggers.* Two blows with nothing behind them, thrown from the
  tile beside. A crowd of crossbows does more and does it from range.
- *Pilgrim traffic.* Three ossuaries in three countries, each a walk from the
  nearest bank; bones do not stack, so a pack of them is a decision about the
  walk.

## 66. Oberon's staff

`kpr-wizard-oberon`, the keeper at the Ring, answers a `talk` (§63) with these
words in place of 63a's, and gives a plain staff to somebody with no way to earn.

A citizen is **destitute** when both hold:

- none of `staff`, `wand`, `heartwood-staff` and `goo-staff` is in their hand,
  in their pack or in any vault of theirs;
- their gold, with what lies in all their vaults, is under the price of a
  `staff` at the bows stall (12).

They are **rested** when they have no `staffAt`, or the tick less `staffAt` is at
least `OBERON_EVERY` = 86,400 intervals, which is a day.

When a citizen talks to Oberon he says the first of these that applies. Only the
last gives: one `staff` into the first free slot, and `staffAt` becomes the tick.

1. Not destitute, with one of the four in hand or pack: `You have a staff. The
   rest of what I know is cut into these stones.`
2. Not destitute otherwise: `I give a staff to those who have nothing, and you
   are not one of them. The rest of what I know is cut into these stones.`
3. Not rested: `I gave you a staff not a day ago. Come back when the day has
   gone round.`
4. No free slot: `You have no staff, and I would give you one, but your pack is
   full. Put something down and ask me again.`
5. `You have nothing left, and that is no way to live. Take this staff. In your
   hand it turns anything with a price into coin, in a town or in the wilds. Try
   the bones of a goblin.`

**Everybody else sends them to him.** `<lost>` is nothing unless the node stands,
the founding has a `transmuteWhere`, and the citizen is destitute, rested and
has no hatchet in hand or pack (a log can be shaped into a staff). Then it is
`You have no staff and no coin for one. Oberon, at the Ring of stones, gives one
to anybody in your state and asks nothing: <where Oberon>.` A guard says it in
place of their own line. A keeper at a stall says it after the shelf, in place
of the line that follows it. Any other keeper says it in place of their line.
What 63a says to the hurt, by the smith, and by a collier about ore comes first.

`staffAt` is an optional whole number on the citizen, never later than the tick.
A death does not clear it.

**Why.** The newly arrived keep their dearest thing (§6c-iii), which may be a
dagger or a rod, and nobody keeps anything ordinary from the Wilds. No keeper
buys, so without a staff nothing they gather is coin.

**Abuse, worked.**

- *Put it down and ask again.* Once a day for each citizen, kept on the citizen,
  so dropping it, selling it, giving it away or dying does not bring the next one
  sooner. A staff made into coin is four gold.
- *Hide the staff, or the gold.* Vaults are counted. A friend's pack and the
  ground are not, and the day is what answers those.
- *Many citizens.* Each new key already wakes with thirty-four gold, and has to
  be rid of it before Oberon gives it something worth four.
- *Nobody buys a staff again.* Somebody with twelve gold is refused, and the
  walk to the Ring is longer than the errand that earns twelve.

## 21. Copy-on-write

`nextState` is pure: state in, new state out, the caller's copy untouched. It
achieves that by copying every citizen at the head of the interval. At five
thousand residents with full packs that is 29 ms, nearly all of it spent copying
people who did nothing.

`INTERVAL_CLONE=cow` wraps each citizen in a proxy that reads through to the
original and copies on first write. It is correct: the differential campaign
passes against it, including `clone independence`, and it wins about 1.9× on a
world where nearly everybody is acting.

**It loses on a quiet world**, by about a fifth, and a quiet world is where
large populations live. A proxy is paid on READS, the interval reads every
citizen seventeen times whether they acted or not, and on an idle citizen that
is seventeen dispatches to avoid one copy. Recorded because it is the opposite
of what anyone expects, including whoever proposes it next.

## 21b. The canonical cache

`stateHash` memoises by object identity, on the reasoning that a state's
canonical form is stable for that object's lifetime. The same is true one level
down: an unchanged citizen serialises to the same bytes forever.

This matters more than it sounds. Measured at three thousand residents with a
tenth acting, `canonical` is **47 ms of a 72 ms interval**: two thirds of the
whole tick, against 6 ms for the copy and 15 ms for the seventeen passes.
Serialisation, not copying, is what a large world spends its time on, and almost
all of it is re-serialising people who did nothing.

The cache is a memo of a pure function: same bytes, no hash moves, nothing
constitutional. It is worth nothing unless citizens survive an interval as the
same object, so it is consulted only in the modes where they do.

## 21f. A witness need not distrust its own arithmetic

A witness executes a bundle at ATTEST time: *recompute, never trust*,
and keeps the result so it can sign the hash it computed itself. When
the certificate arrives it is, in the ordinary case, for that same
bundle, and the engine executed it a second time to check.

That second execution asks the same question of the same state with the
same inputs. On the real world it costs **67 ms an interval**, spent
proving arithmetic to itself.

The result is now reused, keyed on the bundle hash, so it can only hit
for a bundle this node validated and executed against **this** state,
and the tick does not advance until commit, so the state is unchanged
since. A certificate for a bundle the node never saw still executes in
full, and a mismatch still halts.

**Never trust the quorum** is intact. What is dropped is a witness
distrusting its own prior arithmetic, which was never the rule.

## 21e. The world is the floor, not the crowd

Measured on the world that was to be founded: expanse7, 896x512,
10,515 nodes, 706 beasts, an interval costs **119 ms before a single
citizen exists**, and about 35 ms per thousand citizens after. The island
has since been halved to 634x362 (about 9,600 nodes and 660 beasts), so
these figures are an upper bound for it.

Every capacity figure before this one came from the classic 320x200
generator with roughly 1,300 nodes, and every one treated cost as
proportional to population. On the real world the constant term
dominates until several thousand citizens deep. That reordered the whole
optimisation queue, and it was not visible from any bench fixture.

`ownNode(s, id)` extends §21c to nodes: a node written to is copied, the
rest keep their identity. The write surface is small: a seam depletes,
a plot is planted, a furnace is fed, a spanwork takes planks, and
`INTERVAL_CLONE=detect` watches nodes as well as citizens, because
scenery is where a missed write would be quietest: a wall nobody looks
at, mutated once, wrong in every state that shares it afterwards.

**8,671 of the 10,515 nodes are scenery**, walls, hedges, palisades,
fences, railings, banners, signposts, landmarks, which never change and
are copied and serialised sixty times a minute regardless. Caching their
canonical bytes the way §21b caches citizens takes the floor from 150 ms
to 107 ms, the largest single saving available. It is written and
switched **off**: it turned `clone equivalence` red, and a hash-affecting
change does not ship past a red differential. The note in the engine
records how to finish it.

## 21d. Only the changed can cross a threshold

Mastery and the record floor were detected by two full passes over every
citizen times every skill, twice an interval: a snapshot before the tick
and a comparison after, to catch an event that happens a handful of
times in the life of a world.

A citizen nobody wrote to cannot have crossed a threshold. §21c already
knows exactly who was written to, so the snapshot is taken inside
`ownPlayer`, at the one moment both facts are available: that this
citizen is about to change, and what they were. The comparison then
examines only them.

The order is still the sorted playerId, for the reason §7dk gives: this
loop writes canonical state, and two citizens crossing on the same
interval must be recorded in the same order on every node or the record
forks.

Measured at three thousand residents with a tenth acting, the interval
falls from 72 ms to **51 ms**, and `canonical`, which was two thirds of
the whole tick, from 47 ms to under 8.

## 21c. Dirty tracking

`INTERVAL_CLONE=dirty` hands the interval the citizens as they are and copies
only the ones written to, through `ownPlayer(s, pid)`. Measured at three
thousand residents:

| acting | default | dirty |
|---|---|---|
| 91% | 632 ms | **287 ms** (2.20×) |
| 20% | 143 ms | **95 ms** (1.50×) |
| 10% | 119 ms | **69 ms** (1.72×) |
| 5% | 101 ms | **62 ms** (1.64×) |

Only 9.8% of citizens change in an interval where 10% act, so the cache hits on
nearly everyone.

**A missed write site does not throw and does not fail a test.** It silently
writes into the caller's state, the state a replay reads and another node has
already hashed. So `INTERVAL_CLONE=detect` exists: every citizen is wrapped in a
proxy that throws on any write, naming the property. Run the suite under it and
each leak announces itself; convert the site and run again until it is silent.
Four sites needed converting, and the suite is now silent under `detect` with a
failing set identical to the default.

**The price.** Consecutive states now share the objects of citizens who did
nothing, so mutating a citizen in a state you did not just produce reaches
backwards into every earlier state that shares them. `nextState` never does
this. Anything outside the engine that pokes at a finalized state now is.

**It is the default, and the audit came first.** No in-place write to a player
record exists anywhere in the runtime path; `advsim` passes 36/36 in this mode
and 24/24 under `detect`, which is the strong form, since the detector THROWS on
a leak and passing means there were none; and the whole suite sits at 182/27 in
every mode with byte-identical failing sets.

The single incompatibility turned out to be a **test that was wrong**.
`test/agreement.test.mjs` simulated a corrupt node by writing `hp = 9` into a
finalized state, which under sharing corrupts the very lineage it measures the
corruption against. Replacing the citizen rather than writing into them corrupts
exactly one state, which is what "this node's local implementation drifted"
always meant, and it behaves identically under every clone mode.

`INTERVAL_CLONE=fast` restores the whole-population copy for anyone who needs
the old aliasing.

---

# Appendix D. Drafted sections (DERIVED, NOT YET RATIFIED)

The engine cites these sections; the constitution did not have them. Each draft
below is the engine's own comment, lifted by `spec-stubs.mjs`, so that a gap
which was only a number in a test report is a paragraph somebody can read,
edit, cut, or promote. **Nothing in this appendix is law.** Promoting a draft
means moving it into the body above and deleting it from here.

<!-- BEGIN GENERATED: stubs -->
<!-- 215 sections drafted by spec-stubs.mjs from engine.js.
     Every one of them is DERIVED, NOT RATIFIED: the words are the engine's
     comment, not a decision that this is law. Edit, cut, or promote them.
     Re-run `node spec-stubs.mjs --write` to refresh the ones still untouched. -->

## 1c. The Interval Is A Second, And It Is The One Number That Was Inherited

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:57` by `spec-stubs.mjs`.

§1c: THE INTERVAL IS A SECOND, AND IT IS THE ONE NUMBER THAT WAS INHERITED.

Six hundred milliseconds was another game's tick and it arrived here with no
argument attached -- every other number in this file has one. A second is
chosen rather than copied, and it buys two things.

EVERY OTHER TIME IN THIS FILE WAS WRITTEN AT 600ms. Comments arguing in
minutes and seconds -- "a swing is 2.4 seconds", "a log is 8.7 seconds", "it
kills a master in four minutes" -- were all measured at the old interval and
now understate by 1.67x. The ones stating a RULE a citizen acts on (the
Brand, the gullet, the toll, an attendance window) have been corrected in
place; the ones arguing a TUNING have not, because both sides of every such
comparison moved together and the argument is unchanged. See §4b-ii, which
says the same of every figure given in hours.

It makes the clock legible. An interval is a second, so a sown row is
twelve minutes and a duel is thirty-five seconds and a watchfire is five
days, and a citizen can do that arithmetic in their head. At 600ms every
duration was a number you had to convert before you could feel it, and a
world meant to outlive the person who wrote it should keep time in units a
human holds.

And it makes the game turn-based in the honest sense. A blow, a step, a
mouthful: one a second is a pace somebody THINKS at rather than reacts at,
which is what this world is -- a MUD's deliberation in a shared persistent
map, not an action game that happens to be networked.

It was not taken further. At two seconds a duel is seventy seconds of
thirty-five decisions and a gambit's recovery is sixteen seconds of standing
still unable to act, which is not tension but dead air; the recoveries tuned
in §6af assume a pause a citizen can sit through. A second is the slowest
interval that still holds attention.

Everything in this file counts INTERVALS, not milliseconds; only the
scheduler converts. The constants that had a wall-clock claim written into
them are marked below -- some were rescaled to keep the claim, and some kept
their count because the thing they measure should stretch with the world.

## 2b-iv. The Answer, In One Place

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:2152` by `spec-stubs.mjs`. Amends §2b.

§6am: YOU CANNOT BE PAID TWICE FOR ONE INTERVAL.

A gather is an ACTION: it runs on by itself, interval after interval, and
costs no input once given. An instant deed costs the input. So a citizen who
set a pickaxe going and then transmuted, fletched, smithed, cooked, buried,
or pressed a sigil was earning TWO skills at full rate from one interval,
for as long as the rock lasted -- and every one of these left the action
running. Only drinking, mending and the stilling stopped it, and those three
are the ones that teach nothing.

The line is what a deed TEACHES. A deed that pays experience ends whatever
else the citizen had going; eating, drinking, picking a thing up, banking
and trading do not, because they pay nothing and a citizen should be able to
eat without losing their tree.
§2b-iv: THE ANSWER, IN ONE PLACE. A struck citizen strikes back, whichever
verb struck them. Both paths call this, and a future third way of hurting
somebody will call it too, or it will be obvious in review that it did not.
(It carried the Brand as well, until v8 retired it: see prayerKeeps.)

## 2b-v. Content-addressed

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:13795` by `spec-stubs.mjs`. Amends §2b.

§2b-v: CONTENT-ADDRESSED, like every other ground key here.

This was `g{tick}-{ground.length}` -- the only positional key
in the engine, where `drop` uses g{tick}-{pid}-{slot} and mob
drops use g{tick}-{mobId}-{i}-{item}. If the ground SHRANK
between two spills in one interval, the second reused the
first's key and destroyed it. Reproducible: a gambit kills
one citizen, somebody picks up an unrelated pile, an attackp
kills a second in the action phase, and the first citizen's
pack is simply gone.

Griefable, not merely wrong: inputs apply in sorted playerId
order, so a patient griefer can grind a key that sorts after a
killer's and delete other people's kills on purpose.
a hood is laid by spillHoods below, wherever they fell, and once

## 4b-ii. Every Hour Figure Written Above This Line Is Historical

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7459` by `spec-stubs.mjs`. Amends §4b.

§4b-ii: EVERY HOUR FIGURE WRITTEN ABOVE THIS LINE IS HISTORICAL.

Notes throughout this file argue their numbers in hours -- "886 hours that
take fishing to ninety-nine", "an iron dagger 962 hours", "1,629 hours to
ninety-nine while every other trade sat near nine hundred". Every one was
true when it was written and none of them is true now, for two reasons that
compound:

  they say NINETY-NINE, and mastery is a hundred          x1.16
  the interval was 600ms and is a second (see TICK_MS)    x1.67

so an old figure understates today's by about 1.9x. The reasoning that USED
it -- this trade sits beside that one, this gate costs ten hours in a
hundred and eighty -- is still sound, because both sides of every comparison
moved together. The arguments hold; the absolute numbers are archaeology.

Measured against this curve, at a second an interval, with a pack of twelve:

  prowess        2,047h    melee a beast
  earthcraft     2,212h    mine, smelt, smith
  sorcery        2,604h    alchemy bare-handed (1,555 with a heartwood staff)
  woodcraft      2,742h    chop and fletch
  shorecraft     3,266h    fish and cook
  marksmanship   3,592h    shoot, outranging what you shoot at
  wayfaring      1,021h surveying, 2,763h hauling plate, 8,334h hauling logs
  hearthcraft    priced by the market rather than the clock -- the grain has
  mourning       to come from somewhere, and buying it is not being unaided

Six trades inside 1.75x of each other, after a skill collapse, a doubled
interval and a flat sixty-four flesh. Nobody tuned that; it fell out.

## 5c-iii. The Table

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:6377` by `spec-stubs.mjs`. Amends §5c.

§5c-ii: THE TABLE. Three verbs where there were three, and both sides see
the whole of it.

What was here was a one-sided posted offer: `offer_trade` named what you
gave and ONE thing you wanted, `accept_trade` took it or did not, and the
citizen being offered to had no way to put anything up, to ask for
something else, or to see what they were getting before they agreed. They
got a sentence. There was also no way to GIVE: the demand field had to
name an item or positive coin, so a gift was impossible.

`trade` says I am at the table with you and this is my side of it, and it
replaces my side entirely, so changing what is up is the same verb again.
`settle` says I accept the table AS IT STANDS. Both sides settled, and
the world does the exchange at that tick.

THE CHANGE CLEARS BOTH ACCEPTANCES, which is half of the protection
and the reason there is no second confirmation screen. The classic switch
-- change your side the instant the other has agreed -- cannot be
performed, because touching the table un-agrees everybody. A screen you
have to read twice is a worse guard than a rule that makes the attack
impossible.

AND `settle` NAMES WHAT IT ACCEPTS (§5c-iii): the other side's goods and
coin. Un-agreeing guards an acceptance already given, and an acceptance
given in the same interval as the change was applied after it, and so agreed
to goods its citizen had never seen.

## 5g-ii. The Root Over The Living

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:345` by `spec-stubs.mjs`. Amends §5g.

---------- §5g-ii: THE ROOT OVER THE LIVING ----------

The archive root exists so that archived citizens cost the tick nothing: the
engine never holds that tree, because whoever wants something out of it
brings the path and the root judges it.

The LIVING had no root at all, and that was the hole under everything else.
A world's state is hashed whole by `stateHash`, which yields no inclusion
proof, so a citizen could not demonstrate what they were without somebody
producing the entire state. That put a world's continuity back on whoever
still held a full checkpoint, which does not scale and is exactly the
dependency the archive root was invented to remove.

WHY THIS COSTS NO STATE. The reason the engine cannot hold the archive tree
does not apply here: the living are ALREADY in the state, every one of them,
under `players`. A root over them is therefore pure computation over data
the tick already carries, not a second copy of anything.

WHAT IT BUYS. Every living citizen, at every interval, has a proof available
of exactly what they were -- their own record and a few hundred bytes of
path -- which any node can check against a root that the world's own
certificate covers. They can keep it themselves. A world that dies suddenly
therefore costs nobody their life, and a citizen can return to a successor
years later carrying their own evidence, with nobody holding anything on
their behalf.

THE CONVENTION IS `_smtFold`'S, exactly. The levels, the empty-sibling
heights and the left/right rule are all taken from it rather than restated,
because a root built one way and proved another is a root that proves
nothing. `test/livingroot.test.mjs` holds the two against each other.

## 5i-iii. The Opening Step Is Taken Once

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:14477` by `spec-stubs.mjs`. Amends §5i.

§5i-iii: THE OPENING STEP IS TAKEN ONCE. A walk input takes its first step
in the input phase (below) and sets an ongoing action; the ongoing-walk
resolver later in THIS SAME tick would then step that fresh action a second
time, moving the body TWO tiles on the interval a run begins. The total
distance stayed right, so tests passed, but the opening tick jumped two
tiles -- which a window can only render as a teleport (a >1-tile move is by
definition not a walk). This set names the citizens who already stepped
from an input this tick so the resolver leaves them be until the next one.
It is a per-tick local, never part of state, so it changes no hash beyond
the engine's own (the movement rule itself is what changed).

## 5j-ii. And The Merge Did Not Need Paying For

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:6701` by `spec-stubs.mjs`. Amends §5j.

§5j: ONE BLOW, ONE PAYMENT. Attack, strength and hitpoints were three
numbers rising off the same event -- a landed blow paid the aim, the arm,
and the flesh, twice over in total. They are one skill now, and it is paid
once. Choosing what to become is what a calling is for, and it is a thing
a citizen swears rather than a thing they grind.
§5j-ii: AND THE MERGE DID NOT NEED PAYING FOR. ONE, AND HERE IS WHY.

This constant was three for a while, on the argument that §5j collapsed
four ledgers into one without touching what a blow awards, and that combat
measured 3.3x short of the gathering trades at every rung.

THE MEASUREMENT WAS WRONG, and wrong in a way worth writing down, because
the same mistake is available to anyone who tunes from a test yard. The
harness stood a citizen in a camp of eight trolls and counted experience
over five hundred intervals. Trolls respawn in three hundred. So the camp
emptied -- eight beasts, then six, then four, then two -- and most of the
run was a fighter standing in a field with nothing in reach. That is not a
combat rate. It is a respawn timer with a fighter attached.

Measured against a beast that is actually there, prowess pays 5.6 an
interval at level thirty, 5.8 at fifty, 6.0 at seventy and 7.4 at ninety
-- ABOVE the gathering trades' 4.3, not a third of them. And the founded
island supplies it: the richest ground within twelve tiles sustains 27
experience an interval, four times what a fighter can consume, so combat
out there is bound by how fast you swing and not by what is standing near
you. At three it was seventeen to twenty-two an interval, four to five
times every other trade in the world.

Combat is also the only trade paid twice, in drops as well as levels: a
troll camp yields 0.64 coins an interval against a coal seam's 0.52. It
did not need a third stream.

The constant stays, at one, because the argument for its existence should
stay findable. See check-engine-rates.mjs.

## 5k-ii. And A Berserker Has To Be Worth Being

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4097` by `spec-stubs.mjs`. Amends §5k.

§7cm: `desperate` rides in hitOf so it reaches EVERY path -- citizens,
beasts and the yard butt alike -- rather than being added at each call site
the way `bare` is. (The bare-blade's bonus is applied at the PvP and dummy
sites only, which is why a bare-blade is an ordinary blade against a wolf.
A weapon whose whole argument is about dying would be a lie if it forgot
the things most likely to kill you.)
§5r: WHAT THE BERSERKER GETS FOR THE SIXTEEN.

§5k gave the berserker -16 flesh and the warden +16 and stopped there, which
left the berserker paying a price for nothing at all. A bargain with only one
side is not a bargain, it is a trap for whoever reads the flavour and not the
table.

The arm and the guard, then, at the two choke points every melee blow already
passes through:

  berserker  -16 flesh, +BERSERK_HIT to every blow landed
  warden     +16 flesh, +WARD_GUARD to what an attacker must beat
  fighter     neither, and 64 -- the one who takes no bargain

It goes in `hitOf` and in the guard rather than at the call sites because
there are four of those and one of these. A bonus applied in three places out
of four is worse than none: it would be a weapon that hits harder against
mobs than against citizens, discovered by whoever tried it and nobody else.
§5r-ii: A BARGAIN HAS TWO SIDES, AND THE FIRST DRAFT ONLY HAD ONE.

As first written the warden took +16 flesh AND +12 guard for nothing, while
the berserker paid -16 flesh for +2 damage. Modelled at mastery in quick plate
that is not three bargains, it is a ladder: warden beat fighter 0.70, fighter
beat berserker 0.84, warden beat berserker 0.59. The berserker was simply the
worst thing a citizen could swear, and the warden simply the best.

The error was not the size of the gap. It was that ONE side of the table was
paying. A quarter of your life is worth about a third more damage, not a
seventh; and a guard bonus on top of a flesh bonus is two upsides wearing one
name.

Now every calling gives something up. The spread is also halved -- sixteen
rather than thirty-two -- because the balance never needed it: what needed
fixing was the trade, not the distance.

(Those were 56/64/72 and +3/-2/+4. Both ends were doubled afterwards --
§5k-ii for the berserker, §5k-iii for the warden -- so the table now reads:)

  berserker  48 flesh, +6 to every blow
  fighter    64, and nothing either way
  warden     80 flesh, -4 to every blow, +6 to what an attacker must beat

Measured at mastery, quick plate, quick-sword: every pairing inside |z|<2 over
a hundred and twenty duels, and the three fights feel nothing alike. The
axis is the EXECUTE WINDOW rather than the win rate -- against the largest
gambit in the world a berserker is at 96% of their flesh, a fighter 72%, a
warden 58%. A warden is the only citizen a haymaker cannot end from half
health; a berserker is the only one it can end from full.
§5k-ii: AND A BERSERKER HAS TO BE WORTH BEING.

Three hit for eight flesh was a real trade and too quiet a one to feel like
anything. Measured at mastery, the three callings killed a fighter in eleven,
thirteen and sixteen intervals -- close enough that nobody would describe
them differently. Six for sixteen widens it to twelve, sixteen and seventeen,
and win rates stay level (57:53 and 57:53 over a hundred duels): a shorter
fight cuts both ways, so damage up and flesh down cancel in a duel.

What does NOT cancel is the execute window, and that is where the fragility
lives. Against the largest gambit burst in the world:

  berserker  48 flesh -> a 46-burst is  96% of them
  fighter    64 flesh ->                72%
  warden     72 flesh ->                64%

A berserker at full health can be ended by one good gambit. Nobody else can.
They also win closer: sixteen flesh left on an average win against a
fighter's twenty-one. Powerful and fragile, in the numbers rather than the
name.

## 5k-iii. The Nine Generic Craft Words Are Gone

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7687` by `spec-stubs.mjs`. Amends §5k.

6ch: waystoneStandingFor removed with the stones.
§5k-iii: THE NINE GENERIC CRAFT WORDS ARE GONE.

`CALLINGS` named one word per craft -- woodwright, smith, shorekeeper,
mourner, archer, alchemist, wayfarer, hearthkeeper, fighter -- and was what
a citizen was called before §5k gave them an oath to swear. Its own comments
said the finer words were "parked until §5k, where they come back as things
a citizen swears", and they did: `SWORN` holds seventeen of them.

It outlived its purpose badly. FIVE of the nine are also callings somebody
can swear, so the word could not be told from an oath -- `serve.mjs` had to
ship the raw oath beside it because "a citizen who swore it and a citizen
who merely has the most experience there read identically". And once
`callingOf` stopped guessing a trade for the unsworn, the other four could
no longer be anybody at all: nothing in the world could ever be called a
woodwright, a shorekeeper, a wayfarer or a hearthkeeper.

Removed rather than left sitting, because a table nothing reads is read by
the next person as law. What a citizen is called is `callingOf`; which
trades a craft opens is `SWORN`.
Chosen by EXPERIENCE, not by level. Levels are a step function of xp, so the
skill with the most experience always holds the highest level too: comparing
xp settles ties between equal levels the way a citizen expects, and gives the
identical answer everywhere else. Ties in raw xp fall to the constitutional
skill order, so every node still answers the same.
§5k: THE CALLINGS A CITIZEN MAY SWEAR.

Nine trades, seventeen callings. Merging the skills (§5m) took ten good
words out of the world -- forester, firekeeper, fletcher, miner, fisher,
cook, farmer, brewer, berserker, warden -- because a DERIVED calling cannot
tell a berserker from a warden once one number covers both. They come back
here, and they come back better: as a thing a citizen says about themselves
rather than a thing computed from whichever of their numbers is highest.

This is what the merges were for. A skill says how much you can do; a
calling says what you are.

`health` is the flesh a calling carries against HEALTH_FLAT (§5j). Only prowess
spends it, because only prowess has two answers to the same question: the
berserker trades frame for the arm, the warden the reverse, and the fighter
takes neither bargain. Every other calling is 0 -- a cook is not tougher
than a fisher, and pretending otherwise would make swearing a stat check.

## 5n. And The Fire Earns Its Keeper When Somebody Cooks At It

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:18084` by `spec-stubs.mjs`.

§7s: AND THE FIRE EARNS ITS KEEPER WHEN SOMEBODY COOKS AT IT.

Without this the quayside fire is a charity. A firekeeper stands in
the Greenwood because that is where the logs are; asking him to
carry them to the docks and burn them for other people's dinners is
asking him to work for nothing, and he will not, and the fire will
never be there. He needs the crowd to be his income.

So a cook at a citizen's fire pays that citizen. Site your fire
where the fishermen are and the fishermen pay for it -- the same
bargain as a stall on a road, which is sited for the traffic and for
no other reason. This is what makes "fire plz" a thing somebody
WANTS to hear.

## 5o. A Master Presses Two Sigils From The Same Three Stones

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17242` by `spec-stubs.mjs`.

§5z: A MASTER PRESSES TWO SIGILS FROM THE SAME THREE STONES.

The obvious boon was "a master casts without spending the sigil", and
it has a trap in it: sorcery's experience COMES FROM spending sigils
(XP_SPEND_SIGIL), so a master who stopped spending would stop earning
and be quietly frozen out of the tail past a hundred that §5o just
gave a purpose. Pressing two keeps the spending, and the earning,
and is the same "two where others take one" every other trade has.

## 5r-iv. And How Much Of The Island A Citizen Must Have Seen First

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7756` by `spec-stubs.mjs`. Amends §5r.

§5r-iv: AND HOW MUCH OF THE ISLAND A CITIZEN MUST HAVE SEEN FIRST.

Swearing is the one irreversible decision in a life here. It fixes the only
craft that may ever reach a hundred, and §5k caps every other at seventy for
ever. Measured against the levelling curve, level fifty arrives after about
an hour and three quarters of work -- a bit over one day's allowance -- so a
citizen could be asked to choose their calling on their second evening,
having stood at one rock the whole time and seen nothing of the island.

A LEVEL IS THE WRONG PREREQUISITE FOR THIS, and raising it would not help:
grinding one craft to sixty-five teaches a citizen nothing about the other
eight, and the thing they lack is not practice but acquaintance with the
world they are choosing a place in.

So the second half of the door is TRAVEL. The island has seven countries a
citizen can stand in, and they must have stood in this many before they may
swear. It cannot be ground in one spot, which is the whole point, and the
world records it as they walk rather than asking them to declare it.

FIVE, and not seven, because two of the seven are the Wilds and the Moor --
where anybody may hunt anybody, and where the King's dead walk. A door that
required those would send every newcomer somewhere they will be killed in
order to take up a trade. Five is exactly the peaceful island, all of it,
and leaves the dangerous two as a choice rather than a toll.

Measured on the founded island: the cheapest tour of five countries from the
spawn is 392 tiles, about six and a half minutes of pure walking, through
the Heartlands, the Downs, the Fens, the Greenwood and the Crags. That is
not a chore; it is one afternoon's wandering, and a citizen who has done it
knows where the furnace is.

## 5w. The Grades, And Why 'apprentice' Moved

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7870` by `spec-stubs.mjs`.

§5w: THE GRADES, AND WHY 'APPRENTICE' MOVED.

Apprentice used to mean "below fifty", which is a number, and everyone was
one by default: a word that applies to everybody describes nobody. It now
means SOMEBODY TOOK YOU ON: a state another citizen consented to, and one
they are spending a slot on. What everyone starts as is a newcomer.

  newcomer    unsworn, unattached
  apprentice  unsworn, but taken on by a master
  journeyman  sworn
  master      at MASTERY in the trade they swore to
§5x: THE RITUAL. YOU ARE NOT A MASTER UNTIL YOU HAVE MADE ONE.

Reaching MASTERY makes a citizen ELIGIBLE. What makes them a master is having
raised somebody to their own swearing: the old guild rule, where a
journeyman stayed a journeyman until the craft admitted them, and admission
was a piece of work laid before it. Here the piece of work is a person.

Why this and not a quest:

 , It is UNIFORM. Nine trades, no hand-authored tasks, nothing to keep in
    step with the tables. Five of the nine have no deep node and no dear
    recipe to build a quest around at all.
 , It cannot be ground. It needs another citizen to reach fifty and swear,
    which is theirs to do and not yours.
 , It is done ONCE, ever, so there is no point automating it: writing a
    script for a thing you do once costs more than doing it.
 , It makes the endgame social by construction. A master of Interval is not
    a person with nine hundred hours; it is a line of people.

An alt can do it: two hours to fifty and a swearing before yourself, and
that is the correct price rather than a hole. It is also LEGIBLE: the
lineage is signed and public, and a master whose only apprentice appears
nowhere else has told everybody what they did.

Nothing new is stored. `raised` already exists and is already minted only by
finishing, so proof is derived, and no citizen can be given it.

## 5x. The Ritual

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7881` by `spec-stubs.mjs`.

§5w: THE GRADES, AND WHY 'APPRENTICE' MOVED.

Apprentice used to mean "below fifty", which is a number, and everyone was
one by default: a word that applies to everybody describes nobody. It now
means SOMEBODY TOOK YOU ON: a state another citizen consented to, and one
they are spending a slot on. What everyone starts as is a newcomer.

  newcomer    unsworn, unattached
  apprentice  unsworn, but taken on by a master
  journeyman  sworn
  master      at MASTERY in the trade they swore to
§5x: THE RITUAL. YOU ARE NOT A MASTER UNTIL YOU HAVE MADE ONE.

Reaching MASTERY makes a citizen ELIGIBLE. What makes them a master is having
raised somebody to their own swearing: the old guild rule, where a
journeyman stayed a journeyman until the craft admitted them, and admission
was a piece of work laid before it. Here the piece of work is a person.

Why this and not a quest:

 , It is UNIFORM. Nine trades, no hand-authored tasks, nothing to keep in
    step with the tables. Five of the nine have no deep node and no dear
    recipe to build a quest around at all.
 , It cannot be ground. It needs another citizen to reach fifty and swear,
    which is theirs to do and not yours.
 , It is done ONCE, ever, so there is no point automating it: writing a
    script for a thing you do once costs more than doing it.
 , It makes the endgame social by construction. A master of Interval is not
    a person with nine hundred hours; it is a line of people.

An alt can do it: two hours to fifty and a swearing before yourself, and
that is the correct price rather than a hole. It is also LEGIBLE: the
lineage is signed and public, and a master whose only apprentice appears
nowhere else has told everybody what they did.

Nothing new is stored. `raised` already exists and is already minted only by
finishing, so proof is derived, and no citizen can be given it.

## 5x-ii. Which Citizen This Is, Without Relying On A Field They Do Not Have

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7925` by `spec-stubs.mjs`.

§5x-ii: WHICH CITIZEN THIS IS, WITHOUT RELYING ON A FIELD THEY DO NOT HAVE.

This compared a master's apprentice list against `p.id`, and a player
object in this world carries no `id`: they are the KEYS of `state.players`
and nothing copies the key onto the value. So the comparison was
`who === undefined`, 'apprentice' could never be returned, and a citizen a
master had taken on read `newcomer` for ever -- while the handbook
documented apprentice as one of the four ranks.

It worked from `serve.mjs` alone, because that one caller happens to know
to pass `{ ...p, id: pid }`, and nothing said it had to; `mourner.mjs`
passes a bare player and has been getting the wrong answer.

So the id is a parameter now, and when it is not given it is found: by the
caller's own `id` if they still set one, and otherwise by looking up which
key of `state.players` holds this very object.

## 5y. What The Tail Past A Hundred Is For

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7850` by `spec-stubs.mjs`.

§5w: TEACHING. A master may take a citizen on, and the swearing that follows
carries the master's mark for ever.

APPRENTICE_SLOTS is small on purpose. A master with three apprentices is
making a commitment; a master with forty is running a mill, and the word
stops meaning attention. APPRENTICE_LAPSE is the only clock this needs: a
student who finishes FREES THEIR OWN SLOT by swearing, so the timer exists
solely for the one who drifts away and never comes back.
§5y: WHAT THE TAIL PAST A HUNDRED IS FOR.

Your own trade has no ceiling and XP_TABLE runs to 210, so there is no
completion state, but the levels did nothing except count. Measured from the
gather formula, 105 is a month past mastery, 110 is three, 120 is sixteen. So
milestones live at 105 and 110; anything at 120 is decoration for people who
will never see it.

They must not multiply throughput: the same argument that killed the calling
rate: a rate scales automation, and past-mastery play is the most automated
play there is. So the tail buys CAPACITY FOR OTHER PEOPLE instead. A very deep
master is visibly a school.

## 5z. A Master Fighter's Arm Comes Back Sooner

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17028` by `spec-stubs.mjs`.

§5z: A MASTER FIGHTER'S ARM COMES BACK SOONER.

Prowess has no seam and no recipe, so there is no yield to double:
and the two obvious boons both fail the test the other five pass.
Dual wielding and a second blow are MULTIPLIERS, and a multiplier in
a fight is a balance problem before it is a reward: it changes what a
master does to another citizen, not what a master is worth.

Recovery is rhythm rather than damage. A master hits exactly as hard
as anyone else and no more often in the ordinary exchange: the
cadence gate below is untouched, but the GAMBIT, the once-in-a-while
blow this trade is defined by, is ready again a quarter sooner. It is
visible to whoever they are fighting, which is the point.

## 6af-ii. The Cost

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17007` by `spec-stubs.mjs`. Amends §6af.

THE COST: the arm is spent for this cycle AND the next
§6af-ii: THE COST, and it must be the cost the VALIDATOR quoted.

The validator checks the arm against `state.tick`; this runs after
`s.tick = state.tick + 1`, so writing `s.tick + every` charged
every + 1. A gambit quietly cost an interval more than the rule
said, and the extra interval refused a legitimate second blow in a
way indistinguishable from lag -- exactly the failure §6b names for
the old hardcoded bow reach.
§6af: THE COST -- this cycle and the next, which is what makes the
gambit exactly neutral over time and a burst in the moment. Written
against the validator's tick, not the advanced one (defect 1.3).

It is also what stops `now` chaining: the arm is spent INTO THE
FUTURE, so a second gambit cannot follow. One interruption, then
the full price -- which is what §6af always said and what the pool
quietly undid.
`now` is gated on `lastSwing <= tick`, not on the full cadence, so
its recovery must be written ABSOLUTELY. Netting the cadence out of
it -- as every other gambit requires -- let the mell fire twice as
often as its own rule allowed: 208% of neutral, measured.

## 6af-iii. A Burst Is A Compression, And The Pause Is Its Price

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:16918` by `spec-stubs.mjs`. Amends §6af.

§6af-iii: A BURST IS A COMPRESSION, AND THE PAUSE IS ITS PRICE.

`twice` gave two blows for two intervals of arm: neutral, but a burst
of twelve per cent of a health bar, which is a rounding error and not
a moment. Blow COUNT and RECOVERY are now both read from the table and
move together, so a bigger burst buys a longer hole and the damage
over time never changes.

Measured: burst-per-recovery-interval lands on each weapon's own
ordinary damage rate, which is what neutrality MEANS. No gambit can
be stronger than another; the ordering only mirrors the weapon table,
so balance stays in one place.
§6af-iv: AND THE HEAVY WEAPON COMMITS HARDER.

At a shared recovery the burst is dps x recovery, so the DAGGER --
best damage rate of anything carrying a gambit -- owned the biggest
burst, while the mell, whose single blow is the largest in the world
at seventeen, had the smallest. Backwards. The mell now buys a rarer,
heavier commitment instead: eight blows for twenty-four intervals of
arm, the largest burst anybody can throw and the longest hole to
stand in afterwards. Neutral all the same.

AND THE COUNT IS SET AGAINST THE COMBO, NOT THE GAMBIT ALONE. `now`
is the one gambit that can INTERRUPT -- it is gated on a spent arm
rather than a recovered one -- so an ordinary blow lands and the
gambit drops on top of it the very next interval. Measuring the
gambit by itself misses the whole point of the weapon. Measured as
the pair: eight blows put 89% of a health bar into two intervals,
which is a one-shot wearing a gamble's clothing. Five puts 70% there,
so there is a line to hold above and a real fight below it. A dagger
cannot do this at all -- `twice` waits for the arm, so its ordinary
blow and its gambit can never share a moment.

## 6af-iv. And The Heavy Weapon Commits Harder

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:16930` by `spec-stubs.mjs`. Amends §6af.

§6af-iii: A BURST IS A COMPRESSION, AND THE PAUSE IS ITS PRICE.

`twice` gave two blows for two intervals of arm: neutral, but a burst
of twelve per cent of a health bar, which is a rounding error and not
a moment. Blow COUNT and RECOVERY are now both read from the table and
move together, so a bigger burst buys a longer hole and the damage
over time never changes.

Measured: burst-per-recovery-interval lands on each weapon's own
ordinary damage rate, which is what neutrality MEANS. No gambit can
be stronger than another; the ordering only mirrors the weapon table,
so balance stays in one place.
§6af-iv: AND THE HEAVY WEAPON COMMITS HARDER.

At a shared recovery the burst is dps x recovery, so the DAGGER --
best damage rate of anything carrying a gambit -- owned the biggest
burst, while the mell, whose single blow is the largest in the world
at seventeen, had the smallest. Backwards. The mell now buys a rarer,
heavier commitment instead: eight blows for twenty-four intervals of
arm, the largest burst anybody can throw and the longest hole to
stand in afterwards. Neutral all the same.

AND THE COUNT IS SET AGAINST THE COMBO, NOT THE GAMBIT ALONE. `now`
is the one gambit that can INTERRUPT -- it is gated on a spent arm
rather than a recovered one -- so an ordinary blow lands and the
gambit drops on top of it the very next interval. Measuring the
gambit by itself misses the whole point of the weapon. Measured as
the pair: eight blows put 89% of a health bar into two intervals,
which is a one-shot wearing a gamble's clothing. Five puts 70% there,
so there is a line to hold above and a real fight below it. A dagger
cannot do this at all -- `twice` waits for the arm, so its ordinary
blow and its gambit can never share a moment.

## 6af-v. And Blow Count Is The Variance Of A Burst

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:16859` by `spec-stubs.mjs`. Amends §6af.

§6af-v: AND BLOW COUNT IS THE VARIANCE OF A BURST.

Every gambit's blows were set for its CEILING, and nobody noticed
that the same number sets its RELIABILITY. Six blows of twelve and
two of thirty-six carry the same burst and are not the same weapon:
the first reliably takes a chunk, the second either ends the fight or
wastes the recovery. Measured, style is worth twenty points of
execute threshold at two blows and nothing at all at six -- six rolls
average their own spread away.

So the mell, whose whole identity is the largest single blow in the
world, becomes a HAYMAKER: two blows at two and a half times, which
is the same expected burst on the same recovery of ten. The dagger
stays a flurry. A citizen now picks a shape as well as a weapon.

## 6af-vi. And A Haymaker May Not Be A One-shot

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3544` by `spec-stubs.mjs`. Amends §6af.

§6af-vi: AND A HAYMAKER MAY NOT BE A ONE-SHOT.

`bite: 2` was set when a quick-mell's hit was 7. At 13 the same multiplier
makes a per-blow maximum of 46, and `now` is the gambit that can land ON
TOP of an ordinary blow -- so the pair reached 104 against a citizen with
99, measured, in about one combo in twelve hundred. A weapon that removes a
full bar from full health in two intervals is not a gamble, it is a coin
that sometimes deletes somebody.

Bite and recovery move TOGETHER or neutrality breaks: at 1.6 alone the mell
fell to 77% of its own ordinary damage. The pair is 1.5 and six.

AND IT IS THE SAME PAIR ON BOTH MAULS. They were briefly 1.6/7 and 1.4/6 --
not because a great-mell swings differently, but because each was lowered
only until it stopped one-shotting and then left there. `hit` already says
one is bigger than the other (sixteen against thirteen); a second number
saying it again is two rules for one weapon class, and a reader would go
looking for the distinction it draws. There is none.

## 6af-vii. And The Bursts Were Tuned Against Ninety-nine Flesh

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3529` by `spec-stubs.mjs`. Amends §6af.

§6af-vii: AND THE BURSTS WERE TUNED AGAINST NINETY-NINE FLESH.

Every blow count and recovery in this table was set when a citizen carried
ninety-nine hitpoints and they grew with a skill. Flesh is FLAT SIXTY-FOUR
now (§5j) and no skill feeds it, so the same numbers became one-shots:
measured, four of the seven gambits could take a citizen from full health
to nothing in a single interval, and the handgonne did it in all three
styles. A burst that always kills is not a gamble, it is a delete button.

Scaled to the new flesh, the worst case across every weapon and style now
falls between sixty-three and eighty per cent of a bar -- enough to end a
fight somebody was already losing, never enough to end one they were not.

## 6ah. And A Sigil In The Binding

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17578` by `spec-stubs.mjs`.

§6ah: AND A SIGIL IN THE BINDING.

Woodcraft's endgame -- the finest bow and the finest stave in the world
-- was made from two logs by somebody who never left the safe country.
Every other thing of that rank costs the Wilds: quick gear eats stones,
and every spell eats sigils, which ARE stones. The heartwood line ate
nothing, so the peaceful trades and the dangerous ones never had to
meet.

One sigil is three quick-stone, mined at seventy in the one place that
kills people. A fletcher who wants to sell staves must now buy from
somebody who goes in -- which is the whole point.

## 6ai. What A Dragon Is Worth To The People Who Killed It

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4626` by `spec-stubs.mjs`.

§6ai: WHAT A DRAGON IS WORTH TO THE PEOPLE WHO KILLED IT.

Four hundred and twenty health, twenty-eight a blow, and it
dropped two bones and an ore -- less than a skeleton knight. It
is not a fight one citizen wins, and everything it gave was a
bow that ONE of them could carry and that goes home in twelve
hours. There was nothing for the others to divide.

Six quick-stone and a set of dragon-bones. The stones are the
Wilds' own currency, so a party splits something every trade in
the world wants; the bones are the only ones worth more than a
goblin's, which gives the longest road in the world -- prayer,
fourteen hundred hours -- a reason to come here.

## 6aj. Unmaking At Range

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4823` by `spec-stubs.mjs`.

§6aj: UNMAKING AT RANGE, which is denial and not theft.

A citizen falls and their pack spills; the one who felled them walks over to
take it. Five tiles away, a sorcerer with a heartwood stave burns a sigil
and the pile is simply GONE -- the plate, the sword, the stones. Nobody gets
them. The caster least of all: no coin comes of it, because the thing was
unmade rather than sold, and unmaking somebody else's spoil should never be
a living.

A sigil is three quick-stone out of the Wilds, sixty gold of materials that
no keeper will sell, against the seven gold a beginner's goblin drops. It
costs nine times what it would deny them, so it cannot be used to torment
newcomers -- and against a quick-plate on the ground it is very much worth
doing, which is the fight where it belongs.

§6bn: THE INSTRUMENT MOVED. It was the heartwood stave, and the heartwood
stave is the ALCHEMY PACE staff -- two intervals against three, the whole
reason to walk to woodcraft ninety. So the fastest tool for the day's work
also carried the one verb that destroys another citizen's goods, and every
alchemy master was armed with it whether or not they ever wanted to be.
Nobody chose `unmake`; it arrived with the tool they were carrying anyway.

The wand shows the shape this world already had for it: a pure verb item,
no cadence at all, worth six coins. `unmake` belongs on that side of the
line, so it now lives on the goo staff -- which is a verb item and nothing
else, and which comes off the great-spider rather than off a bench.

The heartwood stave keeps its job. Two intervals against three is still the
whole of what its four hundred and ninety-five gold buys.

## 6ak. A Tree Does Not End At One Log

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:880` by `spec-stubs.mjs`.

§6ak: A TREE DOES NOT END AT ONE LOG.

A node gave one thing and slept, so two citizens at one tree was a RACE:
the first took the log and the second found it asleep. A resource nobody can
share is a resource that pushes people apart, in a world whose best moments
are the ones where they meet.

And it made gathering mostly walking. The nearest other tree is 2.8 tiles
off, so at woodcraft 57 with an iron axe a log was 2.3 intervals of
cutting and 2.8 of shuffling to the next trunk -- fifty-five per cent of the
work was travel between things that are identical.

So a node yields until a roll retires it: one success in four. No new field
on the node, nothing to migrate, and the same beacon that decides every
other chance in this world decides this one. A tree gives four logs on
average, sometimes one, sometimes nine -- which is how a tree behaves.

## 6al. Whose Stall, And The Most That Will Be Paid For It

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:6457` by `spec-stubs.mjs`.

§6al: WHOSE STALL, AND THE MOST THAT WILL BE PAID FOR IT.

It carried the item alone, and the world picked the stall: the first by id
that you stood beside. So with two stalls either side of you, pressing the
one that asked four paid the other one nine hundred, a neighbour selling
something else stopped you buying at all, and an owner could raise the
price in the interval between your press and its landing. A purchase now
says what was agreed to. `from` is empty for a trade stall, which belongs
to nobody and whose price is the constitution's, as `attester` is empty
for nobody above.

## 6am. You Cannot Be Paid Twice For One Interval

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:2138` by `spec-stubs.mjs`.

§6am: YOU CANNOT BE PAID TWICE FOR ONE INTERVAL.

A gather is an ACTION: it runs on by itself, interval after interval, and
costs no input once given. An instant deed costs the input. So a citizen who
set a pickaxe going and then transmuted, fletched, smithed, cooked, buried,
or pressed a sigil was earning TWO skills at full rate from one interval,
for as long as the rock lasted -- and every one of these left the action
running. Only drinking, mending and the stilling stopped it, and those three
are the ones that teach nothing.

The line is what a deed TEACHES. A deed that pays experience ends whatever
else the citizen had going; eating, drinking, picking a thing up, banking
and trading do not, because they pay nothing and a citizen should be able to
eat without losing their tree.
§2b-iv: THE ANSWER, IN ONE PLACE. A struck citizen strikes back, whichever
verb struck them. Both paths call this, and a future third way of hurting
somebody will call it too, or it will be obvious in review that it did not.
(It carried the Brand as well, until v8 retired it: see prayerKeeps.)

## 6am-ii. And The Skills Have The Names The World Uses

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3613` by `spec-stubs.mjs`.

§6am (v6): STAR IS THE ENDGAME NOW. With a mid tier filling the middle of
the road (mid-ore and mid-wood at thirty-five), quick rises to where it was
always meant to be -- the ninety-tier gear, forged from the quick-stone a
citizen carries out of the Wilds, so that reaching mastery finally buys
something to WEAR. The shape is the constitution's; these numbers are this
world's, and a v5 world (no gearReqs) keeps the old ladder to the byte.
§6am-ii: AND THE SKILLS HAVE THE NAMES THE WORLD USES.

This table named six skills that do not exist: `defence`, `attack`,
`woodcutting`, `mining`, `smithing` and `magic`, from before the nine
crafts were named. A requirement on a skill a citizen cannot have reads
`effLevel(undefined)`, which is ONE, so every line of it was `1 >= 80` and
false for ever.

The whole quick tier was therefore unobtainable: measured, a citizen with
every one of the nine skills at two hundred million experience could not
wield a quick-sword, while an iron one went straight into their hand. The
endgame gear this founding exists to introduce -- "so that reaching
mastery finally buys something to WEAR" -- could not be worn or forged by
anybody, and nothing said so.

It is the third time this exact rename has bitten: §5r-iii lost twenty
levels of labour the same way, and mourning's own `PRAYER_KEEP` read a
skill called `prayer`. `validateGenesis` refuses an unknown skill here
now, so it is the last time.

## 6an. The Deep Broth

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3339` by `spec-stubs.mjs`.

§6an: THE DEEP BROTH, and why it is eight rather than ten.

A deep fish already brewed -- into ordinary broth, five, the same as any
fish out of the shallows, so a master fisher's catch was worth no more in a
pot than a beginner's. This is the same shape as woodcraft ninety giving
heartwood where a lesser axe gives logs.

EIGHT, and not ten, because the cooked deep fish must stay worth cooking:
ten in one slot against eight that stacks is a real choice, and ten against
ten is not. The ladder stays evenly spaced -- ale four, broth five, a cooked
fish six, a deep broth eight, a cooked deep fish ten -- with no gap wide
enough to make the rungs beneath it pointless.

AND IT IS NOT DOUBLED. A brewer of ninety draws two draughts from a pot, and
two eights would be sixteen against the cooked fish's ten, which would end
cooking as a trade. A deep fish makes ONE draught; there is no second in it.

## 6ao. A Mending Has A Rhythm

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4785` by `spec-stubs.mjs`.

§6ao: A MENDING HAS A RHYTHM.

It healed twenty, cost a sigil, and had no rate at all -- one cast an
interval, for as many sigils as the pack held. Twenty-seven sigils is five
hundred and forty extra health; measured against the best weapon in the
world, survival went from thirty intervals to a hundred and eighty-four.

A mender cannot WIN, because casting spends the arm. But two prepared
citizens could not resolve a fight at all, and that -- rather than any
damage number -- was the binding constraint on the top of this world.

Twenty-five intervals: twenty-five seconds (§1c). Slower than the gullet ever was,
because a mending is four times a fish and made of three quick-stone out of
the Wilds. It is the emergency, not the diet.

## 6ap. Armour Is Not A Subtraction

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5949` by `spec-stubs.mjs`.

§6ap: ARMOUR IS NOT A SUBTRACTION.

SOAK took a flat two a piece off every blow, against a maxHit that never
passes about fourteen. That halved damage at ninety-nine and approached
immunity below it, and it made a quick-clad duel a minute of uninterrupted
swinging for single-digit hits: "2, 2, 2". A miss is dramatic; a two is not.

Armour now makes you HARDER TO HIT rather than harder to hurt. The same
duel lasts about as long -- sixty seconds against the sixty-six it took
before -- but it reads as "miss, miss, THIRTEEN", which is a fight.

It also repairs the mell without touching the mell: its whole problem was
that low accuracy was punished twice, once in the roll and again by a soak
its slow cadence could not out-pace.
§7l: a full quick suit is helm 16 + plate 24 = 40, which is the ceiling the
bare-blade measures against.

THE CURVE IS NOT A LINE, and the reason is a measurement. A flat
floor((40 - armour) / 4) gave +10 naked and +5 in iron, and the duels said
the middle beat both ends: naked won 40% against a quick-clad quick-sword,
and the SAME blade over an iron suit won 45%. Half the bonus plus real
protection was the optimum, so a weapon meant to ask "will you strip?"
was really asking "will you wear medium?" -- a duller question, and not the
one it was built for.

Squaring it puts the whole bonus in the last few points of armour. A citizen
in nothing keeps ten; one in a leather cap has already lost a third of it;
iron keeps two. The choice is now the one the design promised: bare, or not.

  armour   0    8   16   20   25   30   40
  bonus   10    6    4    2    1    0    0

## 6ap-ii. And The Beasts Are Rolled For The Same Way

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:18744` by `spec-stubs.mjs`.

§6ap-ii: AND THE BEASTS ARE ROLLED FOR THE SAME WAY.

Only the mob-strikes-citizen half was moved to the ratio. This half was
left on `clamp(128 + 4*(atk - def) + acc)`, so the twenty-eight level
plateau still existed against everything with teeth, and a weapon's acc
was read on the additive scale here and the multiplicative one in the
Wilds. The same steel cannot mean two things.

## 6aq. Repealed

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:6088` by `spec-stubs.mjs`.

§6aq (REPEALED, v0.87): STEEL IS NOT TAXED, AND NEVER NEEDED TO BE.

Armour carried a price for three revisions: first an interval added to every
swing, then a step every other interval, then that narrowed to the Wilds. The
argument was always that armour which only helps is a checklist rather than a
choice -- everybody wears the best they own and going without is a handicap.

The argument was answered by a rule this world already had. THE FLIGHT RULE
(§2b-i): everyone walks at the same speed and no reach-1 weapon lands on
somebody who is leaving, so a clad citizen CANNOT MAKE ANYBODY FIGHT THEM.
Armour only ever decides fights that were agreed to. It was never able to
dominate, so there was nothing to tax, and each version of the tax was a
second bolt on a door the first one already held.

The measurements say the same. With the tax and without it, the standing duel
orders identically -- quick full 73/96 against 78/96, and every loadout in the
same place -- so three rules, a state field and two off-by-one bugs bought a
difference that does not appear in the numbers. What they did buy was a
citizen who could be run down for wearing a helmet.

The armour VALUES stay. They belong to the roll (§6ap), where a suit makes
you harder to hit rather than harder to hurt, and that fix stands on its own.

## 6as. Strength Is Its Own Skill

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:651` by `spec-stubs.mjs`.

§11: HAULING IS THE EIGHTEENTH SKILL (v0.87).

It grants no power -- like prayer, exploration and brewing, the level IS the
achievement. What it adds is a REASON to be on the road carrying something
worth taking, and a rule saying who may take it. See §11.
§6as: STRENGTH IS ITS OWN SKILL (v0.86).

One skill drove both how often you land and how hard, so there was no build
space at all: every fighter in this world was the same fighter, further
along. A separate strength is what makes ninety-nine strength at
seventy-five attack a genuinely different citizen from the reverse, and it
is the thing that lets somebody choose what kind of fighter to be.

It is a constitutional change -- a new skill, a new rules hash, a new
founding -- which is why it comes last of the combat work and not first.

ATTACK decides the roll. STRENGTH decides the blow. Ranged keeps both, for
itself, because a bow's draw is the same muscle as its aim; splitting it
would need a second ranged skill nobody asked for.
6bz/6ca: FIVE SLOTS. `offhand` for a shield, `legs` for gold and nothing
else. Every layer reads this one list -- the wield validator, the state shape
check at 4242 which demands the keys match EXACTLY, and the hood sweep -- so
adding a slot anywhere but here would make a state that runs and will not
import. A citizen founded before this rule has three keys and must gain two
empty ones; see the migration below.

## 6as-ii. Strength'

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:18754` by `spec-stubs.mjs`.

§6as-ii: and the blow is STRENGTH's here too, or the only place to
raise a max hit would be on other citizens.
6bu: A FLOOR OF THREE, which touches the bottom and nothing else.

A newcomer holds 34 gold, and a tool is 20 of it. The arms stall sells
the iron-dagger at 16, the spear at 28, the sword at 30 -- so whoever
buys a tool first fights bare-handed, or with a dagger that has hit 0,
and `1 + floor(1/10) + 0` is one. `dmg = 1 + (roll % 1)`
is then ALWAYS EXACTLY ONE: never a two, never a lucky blow, for the
first several hours. Attack was 27 minutes to level five where every
other trade in this world takes three, and a beginner who never sees
a different number is not playing a combat system, they are watching
a subtraction.

A FLOOR rather than a larger base, deliberately. `3 + floor(str/10)`
would have added two to every max hit in the world, including a
master's quick-mell at ninety-nine -- eleven per cent more damage in
every duel, and a retune of a system that is correct at the top. The
floor binds only while `floor(str/10) + weapon.hit < 2`: a dagger or
bare hands under strength twenty, which is a newcomer and nobody
else. Buy a sword and it has never applied to you.

## 6as-iii. Where The Lesson Goes Is The Citizen's Choice, Not The Weapon's

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:6319` by `spec-stubs.mjs`.

§6as-iii: WHERE THE LESSON GOES IS THE CITIZEN'S CHOICE, NOT THE WEAPON'S.

Splitting a blow evenly is a sane default and a poor ceiling: measured at a
matched experience budget, roughly sixty attack to ninety strength is the
best melee anybody can bring against a lightly-armoured citizen (3.42 a
tick against 3.07 for an even build), while about eighty to seventy is what
beats a quick-clad one (1.36 against 1.27). Two different characters, and
the even split reaches neither.

Routing by WEAPON was the obvious alternative and it is a trap: the natural
strength weapon is the mell, second-worst damage in the world, so a citizen
would grind hundreds of hours with a weapon they do not want in order to
fight with one they do. It also binds two questions that are not the same
question -- what I swing, and what I am becoming -- and it has no honest
answer for the flail, the chain or the wand.

## 6as-iv. Style Shapes The Blow, Not Its Size

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3910` by `spec-stubs.mjs`.

§6as-iv: STYLE SHAPES THE BLOW, NOT ITS SIZE.

A symmetric inset on the damage range: the MEAN is untouched, so no style is
stronger and none is a trap, and the SPREAD moves, so they are differently
USEFUL. Measured on a quick-sword: aim lands for 4-11 with a spread of 2.3,
force for 1-14 with 4.1, and damage per swing is 3.74 against 3.61 -- the
same, within noise.

It deliberately does NOT trade against the accuracy roll, which was the first
attempt: accuracy is clamped at 250/256, so against a low-defence target
extra accuracy buys nothing while lost damage costs everything. Measured,
that version had force beating even by 25% against defence 1 and losing to
it against plate. A trade against a ceiling is lopsided at one end and dead
at the other.

Variance only survives where there are few rolls to average it, so this is a
dial for BURSTS, not for attrition -- see §6af-v.
§5s (v8): THERE ARE NO STANCES NOW, and every blow lands the way `even`
did: an eighth of the range trimmed off each end, the mean untouched.

## 6as-v. Eight, And Each Style Wins Somewhere

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4160` by `spec-stubs.mjs`.

§5s: STYLE IS THE SWING, NOT THE SCHOOL.

`style` used to decide which of attack, strength or defence a blow taught.
§5j made prowess one number and left the field inert -- validated, carried on
every action, and deciding nothing. A field that means nothing is worse than
no field: it reads like a choice and answers like a placebo.

It is the per-swing lever now, against the calling's permanent one. AIM buys
accuracy with damage, FORCE buys damage with accuracy, EVEN buys neither.
A citizen may change it every blow; a calling is said once and never again.
§6as-v: EIGHT, AND EACH STYLE WINS SOMEWHERE.

Measured at true mastery (100, not the 92 an old table made of it) against a
bare target, twenty-five hundred intervals a side:

  opponent prowess 1     aim 3.58   even 3.79   force 4.05   <- force
  opponent prowess 50    aim 2.85   even 2.94   force 2.92   <- even
  opponent prowess 100   aim 2.13   even 1.94   force 1.82   <- aim

Which is the whole design: force against a soft target where accuracy is
already near its ceiling and buys nothing, aim against a hard one where it
buys the most, and even in the middle where neither does. The spreads are
thirteen, three and seventeen per cent -- enough that the choice pays, little
enough that a wrong one is not a lost fight.

It was briefly twelve, on a measurement taken before the gambit bug was
found and sampled at only two defence levels, which missed the crossover
entirely and read as "force always wins". At twelve aim leads by thirty-one
per cent at mastery; at sixteen, forty-seven; at twenty, fifty-seven. The
trade only stays a trade at eight.

## 6au. A Maul Swings At The Same Speed As Everything Else

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3496` by `spec-stubs.mjs`.

§6au: A MAUL SWINGS AT THE SAME SPEED AS EVERYTHING ELSE.

`every: 3` was flavour the arithmetic could not pay for. A blow is
1 + level/10 + hit, and the level term is shared, so a slower weapon can
only buy back its lost interval through `hit` -- which is FLAT, and
therefore distorts low levels far more than high ones. At ninety-nine the
mell landed 3.62 a swing against a dagger's 3.83 and took half again as
long to do it: 1.21 a tick against 1.92. Measured over sixty duels with
neither citizen using a gambit, that is 5:55. Not situational -- broken.

At `every: 2` with the same hit and the same poor accuracy it is 30:30
against the dagger, and it keeps every bit of its character: the largest
ordinary blow in the world at seventeen against the dagger's twelve, the
worst chance of landing it at forty per cent against fifty-nine, and the
only gambit that can drop on top of an ordinary swing. It is the swingy
weapon, not the slow one. The alternative -- `hit: 16` to make `every: 3`
pay -- was measured too, and it hands a level-forty citizen 1.69 a tick
where the honest build gets 1.22. A flat number is a low-level number.

## 6av. The Handgonne

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3890` by `spec-stubs.mjs`.

THE DRAGONBOW (spec 6w). There is one, and there will only ever be one.
Reach 9 is the whole weapon: nothing else in the world touches past five,
so whoever draws it fights at a distance where almost nothing can answer.
Against a citizen in the Wilds that is not a duel, it is a decision made
before they knew it started.
§6w: THE LONG SHOT. The dragonbow reaches nine, further than anything
else in the world by four tiles, and had no gambit at all -- so its one
distinction was a number in a table.

It is not another 'flurry'. This world already has three gambits and they
are three different KINDS: two blows, off the rhythm, cannot miss. A
fourth should be a fourth kind, and the obvious one for this weapon is the
thing it alone can do.

'far' scales the blow with the distance it crossed. At arm's length it is
feeble -- worse than a dagger -- and at nine tiles it is the hardest blow
in the world. The bow's reach stops being a number and becomes the skill:
the shot you should not have been able to make is the one that kills.
§6av: THE HANDGONNE. Slow, short, wildly inaccurate, and it hits like
nothing else in the world -- a maximum blow of thirty-nine where the next
largest is fifteen. Measured at 1.54 a tick it sits mid-table among the
bows (heartwood 1.78, crossbow 1.57, sigil 1.51), and it loses to the two
best weapons in the game: 9:31 against an old-chain, 11:29 against a
dragonbow. Its gambit breaks the one load into three (§65d).

Four prototypes went into this and three were cleverer. A wind-up that
could be walked away from landed nothing in sixty fights; a wind that
survived walking killed a fleeing citizen thirty-three times in sixty and
repealed §2b-i doing it. The mechanism was never the interesting part. It
was `hit: 30`.

## 6av-ii. The Noise Belongs To The Gunshot, Not To Every Blow

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:15431` by `spec-stubs.mjs`.

§6av-ii: THE NOISE BELONGS TO THE GUNSHOT, NOT TO EVERY BLOW.

This read `d <= max(senses, GUN_NOISE)` for ANY maddened beast,
so eight tiles of pursuit -- written for a handgonne's report --
applied to a creature struck by an arrow, a sword or a javelin.
It silently repealed the archer's ladder written above: a goblin
that perceives THREE came for a citizen eight tiles off, so every
bow in the world was outranged by every beast in it. Measured, a
wooden bow at its full reach of four was closed on four times out
of four, and marksmanship trained at 0.03 an interval against
melee's 5.09 -- because a bow held adjacent IS melee, and pays
prowess. An archer could not train the skill they were using.

A beast that heard a gunshot still comes the eight, marked when
the shot was fired. Everything else comes exactly as far as it
perceives, which is what §6aa says and what the ladder needs.

## 6ax. A Vault Will Not Take A Hood

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17730` by `spec-stubs.mjs`.

§6ax: A VAULT WILL NOT TAKE A HOOD.

Not to stop hoarding -- it cannot; a sleeping citizen in a town is a
twelve-slot vault that costs nothing. It is to force the CHOICE.
A hood that can be banked is a hood nobody ever risks, and one that is
never worn is one nobody ever sees, which is the entire point of it.
Owning one has to be a decision renewed every time you leave a town.
This is the dragonbow's rule, and its reason inverted: the bow is
refused so its bearer cannot opt out of being hunted; the hood is
refused so its bearer cannot opt out of being seen.
§7.3a: THE WHOLE SLOT, and the rate limit goes with it.

This banked ONE UNIT an interval, so a stack of twenty-five arrows was
twenty-five intervals at the counter. The justification for that rate
is written at `transmute`: one input an interval means a full pack is
twenty-odd intervals of STANDING STILL IN THE OPEN, and standing still
in dangerous country is a real thing to choose.

That argument is exactly right, and it is an argument about the WILDS.
A bank is in a town. Nothing may strike you there, nothing may be
taken, and no decision is on offer -- the twenty-five intervals buy no
risk and no choice, only waiting. §8 says patience is never the tax,
and a script does not mind twenty-five clicks, so the whole of that
cost fell on the person and none of it on the thing §8 worries about.

## 6ba. The Lots Are Drawn From This Tick's Deeds, Not The Last One's

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:14826` by `spec-stubs.mjs`.

§6ba: THE LOTS ARE DRAWN FROM THIS TICK'S DEEDS, NOT THE LAST ONE'S.

v0.38 folded the input digest into the beacon and left it in the state for
the NEXT tick. That closed long-range prediction and left a one-tick hole
open: a citizen who has applied tick T-1 holds `s.beacon` before signing
for tick T, so `roll(beacon, pid, tag)` for tick T is knowable at the
moment the input is chosen.

An executor -- and this world expects executors -- reads that byte and
acts only on the ticks that win. It skips the gathers that would deplete
its node, so a tree never sleeps; and with a gold seam it would stand
between two rocks and strike the gold one on precisely the ticks the gold
one pays, keeping full ordinary mining experience AND every nugget. The
entire cost of gold -- an hour forgone -- would evaporate.

So the chain advances at the TOP of the tick and everything resolves
against the new value. The digest covers every input applied this tick,
including other citizens', so the lots a citizen is trying to read are
reshuffled by the very deed they are reading them for -- which is exactly
what the v0.38 note claimed and the ordering quietly did not deliver.

Nothing is stored that was not stored before and no message changes: the
same value that used to be written at the end of tick T-1 is now written
at the start of tick T. It is the same chain, advanced in a different
place, and only a founding may change where.

## 6bb. A Wider Lot, Because One Byte Cannot Say 'rare'

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:8571` by `spec-stubs.mjs`.

§6bb: A WIDER LOT, BECAUSE ONE BYTE CANNOT SAY 'RARE'.

`roll` reads a single byte, so the rarest a per-interval event can be is one
in two hundred and fifty-six -- about two and a half minutes. Everything in
this world that is genuinely scarce is scarce by DROP CHANCE out of 65,536
(the old-chain is two), and a gathered thing had no way to be.

Two bytes of the same hash, BIG-ENDIAN, which is written here in words as
well as in code because it is the whole of the compatibility surface: a
second implementation that reads them the other way round agrees with this
one on nothing. High byte first, low byte second, no arithmetic but a shift
and an or -- integers only, per 2m, and nothing a floating point unit could
disagree about.

`roll` is untouched. Every existing lot in this world draws the same byte it
has always drawn, from the same hash; this reads one more byte of it under a
different tag.

## 6bf. The Sapling And The Hollow Bow, Which The World Minted And Could

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5747` by `spec-stubs.mjs`.

§6bf: THE SAPLING AND THE HOLLOW BOW, WHICH THE WORLD MINTED AND COULD
NOT HOLD. The same fault as the `rod` above, found the same way and twice
over.

Felling a GROWN grove reverts the plot and hands back a sapling, and the
note there says why: "felling produces the means to replant, so a bald
ring is a thing people chose rather than a thing that merely happened."
The sapling is priced at 40, planting consumes one, and it was not in
this set -- so `carriedFrom` dropped it out of the inventory at a
crossing and `offer` refused it. The loop the comment describes closed
only for a citizen who never crossed.

The hollow bow is a weapon with wield reqs, combat stats, a price of 45
and a place in two drop tables, and it was not here either: a citizen who
had one equipped lost it to the `weapon:` line of the same function,
which reads `ITEMS.has(...) ? ... : null`.

Both were found from the HANDBOOK, which builds its vocabulary out of
PRICES, RECIPES, EQUIPPABLE and STACKABLE and so is a wider net than this
set: it printed a sapling with no picture beside it, because the icon
pipeline takes its list from ITEMS and had never heard of one.
`test/items.test.mjs` is that comparison, run every time.

## 6bk. One Bone In

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17621` by `spec-stubs.mjs`.

§6bk: ONE BONE IN, one lesson -- so take ONE, not the slot. This
nulled the whole slot, which is right for a bone (they do not stack)
and silently destroys the rest of any stack that ever does. The
comment above already said "one bone in": the code took whatever was
there. Spending exactly what the yield is paid for costs nothing
today and cannot become a hole later.

## 6bp-ii. The First Tally Has Two Halves, And One Had Gone

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:10082` by `spec-stubs.mjs`. Amends §6bp.

---- §6bp-ii: THE FIRST TALLY HAS TWO HALVES, AND ONE HAD GONE ----

A tally stick is split and both halves are kept, which is the whole of what
the monument means: one at Anchor, one across the water on Shrine Isle,
and the founder's own key cut into the isle's half. The island has been
carrying ONE half since v7 was written.

It was seated and then swept. Probed: `tally-isle` goes in where it should
and is gone by the time the founding returns, and a landmark is CLEARABLE
by more than one later pass -- the plough clears scrub, a holding sweeps
its yard, a place corrects what it finds. Every one of those is right about
what it is for and none of them knows a tally from a tree stump. Chasing
the single line that took it would fix this founding and not the next
sweep somebody adds.

So it is seated HERE, last, after every pass that clears ground, which is
the discipline this file already states: "the later pass corrects what it
finds." And it is CHECKED, because a unique monument quietly absent looks
exactly like a unique monument nobody has walked to.

## 6br. And She Gives Up The Graver

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4501` by `spec-stubs.mjs`.

THE SIREN (spec 6ac). The third thing, and the only one that FORBIDS a
party. The dragon needs one because you die alone; the spider needs one
because the arithmetic does not close; she will not have one at all.

She MIRRORS whoever engages her -- their combat levels, their weapon, and
their quiver as it stood at the moment she took their shape. So the fight
is exactly even, at any level, forever: it never trivialises and it never
gates. What breaks the tie is the one thing she cannot copy, which is
that you brought food and she did not.

`maxHealth` and `atk` here are only a floor for an unarmed opponent; almost
everything about her is read from the citizen at `bound` time.

`aggro` is what a beast can PERCEIVE, and she needs one or she perceives
nothing: senses default to zero, `d <= 0` is never true at any distance,
and she stood on her strand and never once swung back. Ten, because she
is looking out to sea and sees you coming a long way off -- and because a
mirrored archer must be answerable at their own reach, which can be nine.

§6br: AND SHE GIVES UP THE GRAVER, one kill in sixty-four. The mirror of
yourself is the source of the one item you cannot use on yourself, which
is the sort of joke this island's geography already tells.

She is ALONE on the island and comes back every twelve minutes, so even
camped without pause she mints under two a day. And she cannot be farmed
asleep: she copies your levels, your weapon and your quiver, so the fight
is exactly even at any level, forever.

## 6bs. The Brimstone Vents

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:7611` by `spec-stubs.mjs`.

§6bs: THE BRIMSTONE VENTS. The southern crags, where the iron and the coal
already are -- brimstone belongs with the working seams and not with the
patient wealth in the north, because it is a REAGENT and a master smith
will be coming back for it, load after load, for as long as they forge.

Safe country, deliberately. The great arms already cost fourteen quick
ingots, and quickmetal is Wilds work: asking the Wilds for the brimstone
too would be two dangers for one weapon, which is the mistake §6av names
about the handgonne's powder.

## 6bt. The Great Arms

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3777` by `spec-stubs.mjs`.

§6bt: THE GREAT ARMS. Level seventy, where woodcraft, earthcraft and shorecraft
each got a mastery tool and combat got nothing at all -- attack's last
unlock was fifty-five and then forty-four levels of nothing to want.

They are NOT a fourth tier. A tier is a bigger number and would make
quickmetal a stepping stone; the `great` tools earn their place by ACCESS
(a great-hatchet fells a wood nothing else fells), and these earn theirs
the same way: they answer a defence rather than out-damage one.

  `breaks` -- the off-hand shield is not there. §6x gave the flail
  `pierces` against ARMOUR and reasoned that the answer to a defensive
  system belongs to people who have earned that system. A shield is the
  other defensive system and had no answer at all: a quick-shield takes a
  flat quarter off everything, forever, and nothing in the world could
  do anything about it.

  `burns` -- brimstone catches. Small, short, and it can never kill
  (§6bu). It is the only damage in this world that arrives on an interval
  the striker did not act on.

AND NO GAMBIT. The flurries and the bite belong to the quick line, and a
mastery arm that took those as well would retire five weapons at a
stroke. Quick strikes oddly; great strikes through.
§7dr: worse than anything else you could hold, and the only thing that
answers the dark before level sixty. `burns` is the whole of its worth.

## 6bu. Brimstone Catches, And The Fire Never Lands The Last Blow

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:2412` by `spec-stubs.mjs`.

§6bu: BRIMSTONE CATCHES, AND THE FIRE NEVER LANDS THE LAST BLOW.

A landed blow from a `burns` weapon sets the target alight for BURN_TICKS
intervals; while lit they take one point every BURN_EVERY. It does not
stack -- a second blow REFRESHES it, exactly as a root does not chain --
so the whole of it is two points a window. Felt, never decisive.

TWO RULES MAKE IT CONSTITUTIONAL, and without either it could not exist:

  IT CANNOT KILL. Burn floors at one hitpoint, on a citizen and on a beast
  alike. §2b-i promises no one can be run down, and a fire that finishes
  somebody four intervals after they broke away and fled has run them down
  -- by the clock rather than on foot, which is worse, because there is no
  answer to it. Now there is: you always survive the fire, and whoever
  wants you dead must catch you. It also disposes of a whole class of bug,
  since a burn that killed a beast would have no striker to give the drop
  to.

  IT DOES NOT TOUCH A BEAST THAT MENDS. This is arithmetic, not flavour.
  §6ab's hard promise is that ONE citizen can never take the great-spider:
  the best sustained output in the world is the chain's 5.74 a interval
  against the web's six, a deficit of 0.26. A quarter-point of burn erases
  it almost exactly. Gated on the `mends` PROPERTY rather than the spider's
  name, so it is a rule and not an exception -- and so that any beast a
  later founding gives a web is covered by the same sentence.

## 6bv. And Whoever Puts One Down May Get The Horn

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4707` by `spec-stubs.mjs`.

§6ao (v6): THE INCURSION. A thing that walks out of the dark, fixes on ONE
citizen, and takes a while to put down -- long enough that the neighbours
notice and come, which is the whole point. It hits SOFTLY (maxHit stays
low even scaled) so that anyone may safely turn and help; the danger was
never the point, the gathering is. High HP so the fight LASTS; a leash so
it can be led toward help or lost; and it despawns on a timer so an
unanswered one is a story ("it came, none came, it left") and never a
permanent fixture. Its maxHealth and def are SCALED to the target at spawn by
the event step; these are the floor a level-one target would face.
§6bv: AND WHOEVER PUTS ONE DOWN MAY GET THE HORN. The incursion exists so
that "the neighbours notice and come" -- it fixes on one citizen and takes
long enough that help can arrive. The reward for having answered a call
being the power to MAKE one is the tightest loop in this world: the item
is worth nothing to somebody alone, and everything to somebody who is not.
§6cy-ii: A FIGHT FOR ONE, AND YOU MUST FIGHT IT OR RUN. It hit for four
every other interval with an attack of thirty, off a frame that became
sixty-four for everybody (§5j), and its own health counted prowess twice.
Measured: whoever it came for died of it alone, at every level, in full
steel with twenty fish, and three neighbours did not change that. Now it
is `matched`: its aim is the citizen's own prowess, so armour is what
turns it, and it strikes for one or two every fourth interval. Whoever
stands up to it with a weapon wins. Whoever turns their back on it until
it is done dies, and whoever runs gets away. Its drops are chosen PER
FACE (see INCURSION_FACE_DROPS) -- and no bones: a woodwraith or a drownling
is conjured of the country, not a beast with a skeleton to leave.

## 6bv-ii. And What It Teaches Follows What Came Apart

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4959` by `spec-stubs.mjs`.

§6bv-ii: AND WHAT IT TEACHES FOLLOWS WHAT CAME APART.

The lesson was flat -- twenty for a log and twenty for a quick plate -- and
the note below the cast argued for it: value-scaling made "acquire and
destroy the most valuable gear in the world" the efficient road to magic,
which is a fighter's road to what was then the anti-combat skill.

Two things have changed. Sorcery is not the anti-combat skill any more: the
barrow-work (§7ce) is offensive, and it TAKES transmute away, so the caster who
wants to burn things and the caster who wants to unmake them are already two
different citizens. And the objection turns out not to survive arithmetic.
Measured, with the cost of OBTAINING the input counted:

  chop a log, melt it            8,000 xp per hour of labour
  mine 400 quick-stone,
    forge a plate, melt it         675 xp per hour of labour

A quick plate is four hundred and fifty times a log in price and about four
hundred times a log in labour, so scaling the reward against price very
nearly cancels against the cost of getting one. The two roads land within
two per cent of each other for a citizen's own hours, and melting plate is
twelve times WORSE per hour the world spends. Nobody strips the Wilds to
learn a spell; they chop logs, exactly as before.

What it buys is a real ITEM SINK at the top of the economy. Quickmetal put
into a plate can now leave the world again, which gives smiths ongoing
demand for the same reason the handgonne's bursting does (§6av). A citizen
who wants to unmake something magnificent may, and it is a choice rather
than a mistake.

THE GOLD IS UNTOUCHED. TRANSMUTE_PAYS is four whatever came apart, and it stays
four: one integer sets the money supply of this world (§6bv) and this is not
that integer. Only the lesson follows the loss.
(three quarters, the same share TRANSMUTE_SHARE/TRANSMUTE_OF names below -- written
out here because that pair is declared further down and this is only ever
called from the apply path, long after both exist.)

## 6by. The Mere-lamprey

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4684` by `spec-stubs.mjs`.

§7cn: THE MERE-LAMPREY, and the first creature in this world that can be
USED UP.

§12c opened a door that can never be shut again: the South Pass, dug out by
whoever swung, and "every citizen who arrives afterwards lives in the world
they made and cannot join them in making it. That is a one-way door and it
is meant to be." This is the same door pointed the other way -- a thing the
island can SPEND -- and it is built out of the same two anti-farm
materials, calendar and appetite, because §12c is still true: identity is a
keypair and a threshold denominated in labour is denominated in the one
currency an executor has infinitely much of.

SEVEN OF THEM, sixty-four lives apiece. Not one boss with a counter: a
small named population that goes one at a time, because "there are three
left" is a sentence a world can say and "four hundred and eighty of five
hundred" is a progress bar. The first death barely registers. The fourth is
an argument. The last is `lasts`.

NOBODY DECIDES THIS. There is no vote, no committee and no seal to build --
which is the whole reason it is allowed to exist. §18a already works this
way: at most forty-one fall-stones, "the real number is the island's
decision", and no citizen ever cast one. Appetite decided. Each digger
wanted a stone and the sum of wanting ended the seam. A lamprey dies of
being wanted, every kill is somebody who came for spit, and there is no
villain anywhere in it.

AND WHAT IT LEAVES IS WALKABLE. When the last one is gone the mere is still
there and still empty. §12c's best line is that the road to the South Pass
still ARRIVES at rock; a reed-bed you can wade into with nothing in it says
more than a reed-bed that was never drawn.

The numbers: it kills a master in a shade over four minutes, which is the
band §6by set for the four things that are supposed to be dangerous. It is
not a boss. It is a hard beast in bad ground that four hundred and forty
eight people will each want a piece of.

## 6bz. Two Hands Or One, And What The Off Hand Holds

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:6053` by `spec-stubs.mjs`.

6bz: TWO HANDS OR ONE, AND WHAT THE OFF HAND HOLDS.

The quick-sword and the quick-mell sit in the same wield band, and measured
against an ARMOURED citizen they were already 87 intervals against 89 -- the
mell's -12 accuracy costing exactly what its +5 damage buys. That balance
was not designed and it is remarkably tight, so anything added here has to
preserve it.

A shield alone does not: any shield at all tips a coin-flip duel decisively
to the one-handed line. So the two arrive together. Two-handed arms gain six
to their blow; one-handed arms may carry a shield, which DIVIDES what lands.
At a quick shield's three-quarters the duel returns to 87 against 86.

A DIVISOR, NOT A BLOCK AND NOT MORE ARMOUR. More armour feeds the same
hitChance curve that already saturates, so a shield would be a number nobody
could feel. A block would need its own roll and would raise the question of
whether a blocked blow is a MISS -- which is what teaches defence, so it
would quietly retune a skill. A divisor touches neither the roll nor the
miss: what a defender learns and what an attacker learns are exactly what
they were, and the shield only changes what arrives.
§7cm: the bone spear is on the list because it is a spear. §6bz's trade is
the point -- reach and weight are bought with the off hand -- and a weapon
that gave a two-tile haft AND a quick shield would be answering a question
nobody asked it.

## 6cg. The Records

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:14249` by `spec-stubs.mjs`.

§7dk: THE RECORDS -- the one prize on this island that never runs out.

A FIRST IS SPENT THE DAY IT IS WON. There are thirty-eight of them and the
founding cohort will have every one inside a year; a citizen who arrives in
year ten walks into a world where every permanent mark has been taken. That
is the shape of a world that can only ever be finished.

A RECORD CANNOT BE SPENT. Somebody always walks it faster, and the board is
as alive in year twenty as on the first day -- at no cost in content, in a
world that has frozen its content on purpose.

AND THIS WORLD CAN PROVE ONE. Deterministic ticks, no wall clock, signed
inputs, a certified history: "fastest from fifty to a hundred in fishing,
in intervals" is a VERIFIABLE fact here in a way it is in no other game ever
made. Every other leaderboard in the world is a claim its operator asks you
to believe. This one is arithmetic anybody can redo.

It also repairs something. `master:<skill>` fires only on CROSSING a
hundred, so a citizen imported at a hundred arrives above the line, never
crosses it, and in any refounded world containing a master that first is
permanently unwinnable. A record is per-world, measured from a floor a
crossing citizen is already above -- so `began` must NOT ride in
GENESIS.imported, exactly as `firsts` does not. A clock that started in a
world which no longer exists is not a clock.

BOUNDED, and that is not negotiable. Three per board, NINE trades, two
boards each: fifty-four entries, fixed for ever, however many citizens ever
live here. (This said eighteen skills and a hundred and eight entries,
written when it was true and never touched again after §5m merged them --
the same fault as §6cg's 'all sixteen'. The CODE was always right; it
counts SKILLS.) §5's whole argument is that state which grows with
participation eventually stops the world -- "not because anyone was playing
but because everyone once did". Three is also the naming stone's number,
and for the same reason: a monument that keeps no history is only an
advertisement.

TWO BOARDS, because supplied and unaided are different disciplines and one
board that mixes them measures neither. Neither is the cheat. Being supplied
is what an island with an economy is FOR.

## 6ch. By Nodeid

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:13987` by `spec-stubs.mjs`.

reference: every matching node, BY NODEID -- the same canonical order the
indexed path below uses.

v0.81 sorted the indexed path and left this one in Object.entries
enumeration order, so the two halves of the same function answered
differently the moment two matching nodes stood beside one citizen. That
is the exact fault v0.81 was written to fix, surviving in the branch it
did not touch: `findAdjacentNode` got the nodeId tie-break in v0.80 and
this reference path never did.

Caught by the phase2 differential, which had been unable to see it because
its own fixture named a node type -- `waystone` -- that §6ch deleted, so
the comparison ran over an empty list and agreed with itself.

## 6cy-ii. A Fight For One, And You Must Fight It Or Run

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4712` by `spec-stubs.mjs`. Amends §6cy.

§6ao (v6): THE INCURSION. A thing that walks out of the dark, fixes on ONE
citizen, and takes a while to put down -- long enough that the neighbours
notice and come, which is the whole point. It hits SOFTLY (maxHit stays
low even scaled) so that anyone may safely turn and help; the danger was
never the point, the gathering is. High HP so the fight LASTS; a leash so
it can be led toward help or lost; and it despawns on a timer so an
unanswered one is a story ("it came, none came, it left") and never a
permanent fixture. Its maxHealth and def are SCALED to the target at spawn by
the event step; these are the floor a level-one target would face.
§6bv: AND WHOEVER PUTS ONE DOWN MAY GET THE HORN. The incursion exists so
that "the neighbours notice and come" -- it fixes on one citizen and takes
long enough that help can arrive. The reward for having answered a call
being the power to MAKE one is the tightest loop in this world: the item
is worth nothing to somebody alone, and everything to somebody who is not.
§6cy-ii: A FIGHT FOR ONE, AND YOU MUST FIGHT IT OR RUN. It hit for four
every other interval with an attack of thirty, off a frame that became
sixty-four for everybody (§5j), and its own health counted prowess twice.
Measured: whoever it came for died of it alone, at every level, in full
steel with twenty fish, and three neighbours did not change that. Now it
is `matched`: its aim is the citizen's own prowess, so armour is what
turns it, and it strikes for one or two every fourth interval. Whoever
stands up to it with a weapon wins. Whoever turns their back on it until
it is done dies, and whoever runs gets away. Its drops are chosen PER
FACE (see INCURSION_FACE_DROPS) -- and no bones: a woodwraith or a drownling
is conjured of the country, not a beast with a skeleton to leave.

## 6cz. Millbrook Is A Market, And A Market Is Paved

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3127` by `spec-stubs.mjs`.

§6cz: MILLBROOK IS A MARKET, AND A MARKET IS PAVED. The market's
drawing is spacious -- shops with a plaza between them -- and
townPaved only pays the tiles beside a building, so the open market
came out as grass with shops standing in a field. A market square is
cobbled end to end; pave the whole of its rect.
§7k: AND THE SQUARE ITSELF IS PLAZA. `plaza` is a ground kind this
constitution has always declared and NEVER LAID -- not one tile of
it existed anywhere on the island, while 5,334 tiles of flagstone
did. The market town's market square was flagstone like its side
streets, which is why it read as a wide street rather than a place.

The middle of Millbrook's rect, clear of its buildings, is plaza
now: the ground a citizen may raise a stall on (§7k in engine.js),
and the only such ground on Tallyholm.

## 6cz-ii. The Hollow Bow Is Not Made

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5367` by `spec-stubs.mjs`.

§7bq: bone and gut. A fletcher's first bow, and it costs no metal at all.
§6cz-ii: THE HOLLOW BOW IS NOT MADE. It was `{ bones: 4, logs: 1 }` at
woodcraft twelve, and that is four bones from beasts that sixteen of the
world's twenty-four drop, for a bow that is `noAmmo` and `selfAmmo` -- it
draws its own. Never buying an arrow again is the largest single thing a
ranged weapon can offer, and it was a day-one craft out of trash.

It also DROPS, from gibbet-dead at one in two hundred and fifty and from
skeleton-knight at one in a hundred and thirty-one, and while the craft
stood those drops were worthless: nobody waits five hundred kills for a
thing they can whittle in an afternoon. Removing the recipe does not take
the bow out of the world. It puts it back where the drop table already
said it was.
§7l: CHEAP ON PURPOSE. A weapon whose whole point is that you are wearing
nothing is a weapon carried by people with nothing to lose -- and by
pures, who never gear up and should not have to risk a fortune to train
the only build the world offers them. Steel, and not much of it.

## 6cz-iii. Twelve Hours, And It Is A Floor Rather Than A Rate

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4610` by `spec-stubs.mjs`.

TWELVE HOURS, because the bow now lives exactly as long as the
dragon is dead. At six it changed hands fourteen hundred times a
year, which is a great deal of turnover for a thing whose rule
is that there is one. At twelve a tenure is long enough to plan
something with and short enough that two citizens a day get the
chance -- and the clock runs from the KILL, not a fixed hour, so
tenures drift across the day by themselves and no timezone ends
up owning the dragon.
§6cz-iii: TWELVE HOURS, AND IT IS A FLOOR RATHER THAN A RATE.
43,200 intervals is twelve hours at §1c's second, which is the
figure the prayer note below argues from and was written at.
It stood at 72,000 for a while, which was the same twelve hours
measured at the old 600ms and never rescaled -- §1c warned
that comments arguing a TUNING were left alone because both
sides of the comparison moved together, and here they did not:
the respawn is in intervals and scaled with the clock, the road
to a mastery is in experience and did not.

Nobody takes it at the moment it stands up, so the real supply
is well under two a day. That is the point of a floor: it bounds
what the world can pour out at its most generous, and everything
slower than that is the market's business rather than the
engine's.

## 6dj. The Height Of The Land, As Data

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3457` by `spec-stubs.mjs`.

§6dj: THE HEIGHT OF THE LAND, AS DATA.

This field is not new and it is not decoration: it is what routed every
road in the world. `elevAt` charges six for every unit a step climbs, which
is why the roads follow valley floors, contour along hillsides and arrive
at passes rather than summits. The hills are already TRUE: they are the
reason the roads wander, and every window has been drawing flat ground
underneath a winding road and disagreeing with the world about why it winds.

Served on a four-tile lattice, because the field's finest octave is eight
tiles wide: sampling every fourth tile and interpolating between reproduces
it, and costs a thirty-second of a byte a tile instead of a whole one.

It changes NO tile's walkability and enters no geography hash. A window may
draw the land as it lies; whether a step should COST what it climbs is a
question for the spec and the engine, not for this table.

## 6m-ii. And It Costs A Swing

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17922` by `spec-stubs.mjs`. Amends §6m.

§6m-ii: AND IT COSTS A SWING.

v0.32 said eating does not lower your guard, and the fight still
holds -- the ACTION is untouched, so nobody has to give an order
again. But swallowing something cost nothing at all: full healing
and a blow in the same interval, so a fight was decided by who
brought more food and never by when they ate it.

The arm is spent, exactly as a gambit spends it, so the next blow
comes a cycle later. One swing in eight -- the gullet allows no more
than that -- so it is a tempo cost and not a survivability one.

The RATE stays, and its reason has changed. It was written when
nothing in this world could kill anybody; now it is the only thing
stopping food from out-healing damage. Without it a citizen eating
every other interval restores three a tick against the two a sword
at ninety-nine lands, and fights become a question of who empties
their pack first.

A MENDING FROM SOMEBODY ELSE COSTS THE WOUNDED NOTHING, and that is
deliberate: twenty health and they never break rhythm. Fighting
in a pair should be worth something that fighting alone is not.

## 6m-iii. The Gullet Rhythm Is Repealed

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:2302` by `spec-stubs.mjs`. Amends §6m.

v0.73: the gullet has its own rhythm, as the arm does (§6b, lastSwing).
Without one, a citizen ate every interval while the fight held, and broth
heals 5 against a skeleton-knight's 2 health per interval at absolute maximum:
nobody carrying brews could die, so death, the Wilds and the brand were all
decoration. Eating mid-fight stays legal, as §6m intends. It simply has a
rate now, and that rate is what makes a beast dangerous to the unready.
§6m-iii: THE GULLET RHYTHM IS REPEALED.

It was written in v0.41 because nothing in this world could kill anybody,
and a citizen with brews ate every interval and was immortal. That reason is
long gone. What it was defended with afterwards -- that food would otherwise
out-heal damage -- does not survive arithmetic: the old chain lands up to
eleven EVERY interval, a mell gambit seventeen, the long shot thirty, and a
fish heals six. Nothing about eating has ever made a citizen unkillable
against anything that could really hurt them.

What is left is the cost that actually bites, and it arrived tonight: a meal
SPENDS THE ARM. Eat every interval if you like -- you will heal six and deal
nothing, and anybody serious will kill you anyway or simply walk off. The
brake is that eating is not fighting, which needs no constant at all.

The value stays for old states, which carry `lastAte`, and for nothing else.

## 6m-iv. And It Spends The Arm

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17290` by `spec-stubs.mjs`. Amends §6m.

§6m-iv: AND IT SPENDS THE ARM, as a meal does.

A cooked fish restores six and costs a swing. A mending restored
TWENTY and cost nothing at all -- the `p.action = null` above belongs
to the stilling, not to this. So the best heal in the world was also
the only free one, which is backwards.

One rule covers both: whatever restores YOUR OWN health spends
your arm. Being mended by somebody else stays free to the wounded,
and that asymmetry is the whole reason to fight in a pair.

## 6m-v. A Richer Meal Is A Longer One

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:2319` by `spec-stubs.mjs`. Amends §6m.

§6m-v: A RICHER MEAL IS A LONGER ONE.

A flat rhythm made the heal value a RATE, and the rate is what decides a
fight. A deep broth restored one point of health an interval for ever -- against the
1.11 a quick-sword lands through quickmetal and the 0.62 a mell does -- so the
citizen with the stack could not be killed. Measured 0:12, and the burst
could not close it either: a finisher that removes half a health bar is no
answer to somebody who never falls below three quarters.

So the gullet asks in proportion to what it was given. Every food now
restores the SAME half a point an interval over time, and the heal value
buys something better than throughput: it buys the SIZE of one swallow, which
is how a wounded citizen leaves an execute window in a single interval.
A deep fish is still the best food in the world -- it lifts you ten in one
breath, out of reach of any burst -- it simply cannot also be a wall.

Below the weakest weapon in the world by a clear margin, so food lengthens a
fight and never decides one.
Tenths of an interval of gullet per point of health restored. At 25 every food
sustains 0.40 a tick, comfortably under the 1.11 a quick-sword lands through
quickmetal. Measured with both citizens fed and quick-clad: at the old flat
rhythm a pair with stacked broth STALLED -- sixteen fights of three thousand
intervals, nobody ever fell. At 25 the same fight resolves in about two
hundred and forty and is decided by the burst (11:5 for the citizen who uses
it), which is the shape this world wants: food lengthens a fight, timing ends
one.
§6m-vi: A PACK RUNS OUT; A STACK DOES NOT.

One rate for everything left food as decoration. Measured at 25: a survivor
finished an old-chain duel holding 18 of 20 fish, having eaten THREE, while
spending 78% of the fight wanting to eat and being refused. The pack was not
a decision, and four fish played the same as twenty.

Dropping the rate fixes that for fish and breaks it for brews, because a
faster clock helps an ENDLESS source proportionally more: at 12 a stacked
deep-broth went to 0:20, which is the v0.86 regression wearing a new hat.

So they are clocked apart. Fish are bounded by the pack and may be eaten
briskly; brews pool to a million in one slot and may not. Measured at 12/25:
a long armoured fight runs a citizen dry a third of the time, a short one is
still decided by damage, and an endless brew stays where it was at 4:16.

## 6m-vi. A Pack Runs Out

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:2345` by `spec-stubs.mjs`. Amends §6m.

§6m-v: A RICHER MEAL IS A LONGER ONE.

A flat rhythm made the heal value a RATE, and the rate is what decides a
fight. A deep broth restored one point of health an interval for ever -- against the
1.11 a quick-sword lands through quickmetal and the 0.62 a mell does -- so the
citizen with the stack could not be killed. Measured 0:12, and the burst
could not close it either: a finisher that removes half a health bar is no
answer to somebody who never falls below three quarters.

So the gullet asks in proportion to what it was given. Every food now
restores the SAME half a point an interval over time, and the heal value
buys something better than throughput: it buys the SIZE of one swallow, which
is how a wounded citizen leaves an execute window in a single interval.
A deep fish is still the best food in the world -- it lifts you ten in one
breath, out of reach of any burst -- it simply cannot also be a wall.

Below the weakest weapon in the world by a clear margin, so food lengthens a
fight and never decides one.
Tenths of an interval of gullet per point of health restored. At 25 every food
sustains 0.40 a tick, comfortably under the 1.11 a quick-sword lands through
quickmetal. Measured with both citizens fed and quick-clad: at the old flat
rhythm a pair with stacked broth STALLED -- sixteen fights of three thousand
intervals, nobody ever fell. At 25 the same fight resolves in about two
hundred and forty and is decided by the burst (11:5 for the citizen who uses
it), which is the shape this world wants: food lengthens a fight, timing ends
one.
§6m-vi: A PACK RUNS OUT; A STACK DOES NOT.

One rate for everything left food as decoration. Measured at 25: a survivor
finished an old-chain duel holding 18 of 20 fish, having eaten THREE, while
spending 78% of the fight wanting to eat and being refused. The pack was not
a decision, and four fish played the same as twenty.

Dropping the rate fixes that for fish and breaks it for brews, because a
faster clock helps an ENDLESS source proportionally more: at 12 a stacked
deep-broth went to 0:20, which is the v0.86 regression wearing a new hat.

So they are clocked apart. Fish are bounded by the pack and may be eaten
briskly; brews pool to a million in one slot and may not. Measured at 12/25:
a long armoured fight runs a citizen dry a third of the time, a short one is
still decided by damage, and an endless brew stays where it was at 4:16.

## 6t. Take Back Out Of A Bank

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:6304` by `spec-stubs.mjs`.

§6t: a chart is a thing a citizen can hold, so it is a thing they can
take back out of a bank. `deposit` takes a SLOT and `isItemName` accepts
charts, so one banked fine and `withdraw` -- which takes a name and
checked ITEMS only -- could never return it. Silent, permanent loss of a
survey reward, from two gates disagreeing about what an item is.

## 6x-ii. And The Accuracy Is A Ratio, Not A Clamp

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:6124` by `spec-stubs.mjs`. Amends §6x.

§6ap: AND THE ACCURACY IS A RATIO, NOT A CLAMP.

`clamp(128 + 4*(atk - def) + acc, 16, 240)` saturated at a twenty-eight
level gap, so against a ninety-nine attacker DEFENCE 1 THROUGH 71 WERE
LITERALLY IDENTICAL: seventy levels bought nothing. It was symmetric --
attack 50, 60 and 71 all sat at 6.3% against a defence-99 target -- and
against a low-defence target everything clamped to the ceiling, so weapon
accuracy stopped existing and the whole table collapsed to maxHit/every.

Ratios asymptote instead of clamping, so every level keeps buying
something and no two builds are the same character. Integer arithmetic
throughout: this decides fights, and every node must agree to the bit.
§6x-ii: AND `pierces` NOW MEANS THE ARMOUR IS NOT THERE.

The flail's whole identity was that it ignored SOAK -- "the only weapon in
the world that ignores this subtraction", paid for with the lowest base
damage of any steel. Moving armour out of the damage and into the roll
deleted that identity in one line: `pierces` had nothing left to ignore, and
the flail became simply a weak sword.

The translation is exact rather than approximate. Armour used to subtract
from the blow and the flail went round it; armour now subtracts from the
CHANCE, and the flail goes round that. A citizen in a full quick suit is as
easy to hit with a flail as a naked one -- which is what the weapon has
always meant, expressed in the new currency.

## 6y. The Sigil-bow

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5900` by `spec-stubs.mjs`.

§6y: THE SIGIL-BOW. Not made -- IMBUED. You bring a horn-bow that already
works and three sigils, and you bind them to the limbs, which is why the
magic asked for is higher than the earthcraft.

## 7ab. The Moorgrave

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-places-v7.mjs:120` by `spec-stubs.mjs`.

A tower with no roof and no stair, four days' walk from anywhere, and
whoever built it is not on any list.
§7ab: THE MOORGRAVE. The one big place on Tallyholm.

Everything a citizen walks into here is small: a cottage is three by four,
the training yard is nine by six, the largest drawn place before this was
the Barrow Crown. That is a world of rooms and no HALLS, and a landscape
wants somewhere that takes a while to cross.

Twenty-nine by seventeen, on the open moor, on the road that runs up to the
Gibbet King -- so it is a thing you pass on the way to the worst fight in
the world, and a thing you pass again coming back with the bones. The
ossuary inside is the point: kill on the moor, bury on the way home,
consecrated. It closes a loop that had no middle.

Not the Boneyard again. The Boneyard is bones lying in the open Wilds where
nobody put them. This is a graveyard: walled, gated, laid out in rows, with
a mort-house and a mourner and yews at the corners. Somebody dug these.

The yard is '.', not ','. A comma is boards, and with the yard drawn in
commas the whole graveyard was the floor of one enormous room with no roof.
Only the mort-house has a floor; the dead lie in the moor.

## 7ac. Iron Railing

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:838` by `spec-stubs.mjs`.

§7ac: IRON RAILING. A palisade is a town's defence work -- the thing
Norwick keeps a watch on -- and the Moorgrave was drawn with one because it
was the only long boundary the vocabulary had. A churchyard is not a fort.
Railing blocks like a wall and reads like a fence: you can see through it,
which is most of what a graveyard wall is for.

## 7af. And The Countries The Furniture Used To Fill

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:5423` by `spec-stubs.mjs`.

§7af: AND THE COUNTRIES THE FURNITURE USED TO FILL. The heartlands and
the fens had no landmark trees at all -- their texture was carts and
haystacks and hurdles, and that is exactly what came out looking
generated. Hedgerow oaks and fen willows instead: a farmed country is
full of trees nobody planted deliberately, in ones and twos along a
boundary, and it never reads as a machine's work.
§7ed: ONES AND TWOS, WHICH IS WHAT THE NOTE ABOVE ASKED FOR.

§7af wanted hedgerow oaks "in ones and twos along a boundary", and
what it wrote was a flat one-in-thirty-seven on EVERY heartlands tile:
the same chance everywhere, which is a uniform sprinkle and the one
thing that cannot read as somebody's work. Measured per 24-tile cell
against every other landmark on the island, the oaks were the most
evenly spread thing in the world: 304 of them touching 29% of all land
cells, where the pines touch 14%, the willows 15% and the wind-thorns
16%. A wood has thickets and clearings. A sprinkle has neither.

"Along a boundary" cannot be taken literally: §7u refuses a tree
within two tiles of anything a field is made of, and it is right to,
because these are laid after the sealed-enclosure sweep and a tree
blocks its tile. So the other half of the sentence does the work.
Seed points on a coarse grid, and two to four oaks around each, which
is a clump of hedgerow timber rather than one tree per acre.

Every placement still goes through `tree()`, so every refusal the
island already makes is unchanged.
TWO GATES, because one is a sprinkle however coarse it is. The
heartlands is a single large country, so seeding it anywhere at any
spacing still touches nearly every acre of it. The first gate asks
whether this PART of the country has hedgerow timber at all -- a third
of it does, which is what leaves open furlongs with none -- and the
second plants a clump where it does.

## 7ag. A Waymark Is For A Junction, Not For Every Wiggle

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:6832` by `spec-stubs.mjs`.

---- what the trails go around ----
§7ag: A WAYMARK IS FOR A JUNCTION, NOT FOR EVERY WIGGLE.

This put one at every road BEND, and a routed road bends constantly -- so
a winding stretch collected a mark every few tiles. Measured: 133 of them,
median nearest-neighbour distance FIVE tiles, minimum one, and seventy of
the hundred and thirty-three with another inside six. Whatever that is, it
is not "one thing every thirty-five tiles of road", and it is exactly why
the roadsides read as generated.

A mark means SOMETHING HAPPENS HERE: a fork, a ford, a county boundary, a
pass. So a bend qualifies only if nothing else has been marked within
twenty-five tiles -- which cuts a winding lane to one mark and leaves the
junctions, because a junction is a place a road actually turns toward
somewhere.

## 7ah. A Country Wants A Creature Of Its Own, And The Heartlands Want Peace

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-camps-v7.mjs:28` by `spec-stubs.mjs`.

---- SOURCE: worldgen-camps-v7.mjs ----
THE CAMPS AND LAIRS OF TALLYHOLM.

Seven hundred beasts scattered by rule is not a population, it is weather.
The resource seams on this island were designed as SCHELLING POINTS -- a few
remembered places a crowd converges on, rather than a smear of trees over
every wood -- and the beasts were the one thing still smeared.

So they are camps. A camp is a KIND, a MIDDLE, a COUNT and a SPREAD: "eight
goblins round the burnt croft", not eight coordinates. That is the unit a
person actually places, it is the unit that can be moved and thinned by
hand, and it is the unit a citizen remembers -- nobody says "there is a wolf
at 412,208", they say "the wolves are on the Hollybarrow road".

Baked once off the scatter and edited from there, the way the holdings were.
Capped on the way in, because the scatter put nineteen wolves in one clump
and a lair is six: the numbers here start at something a person would have
written rather than at something an accumulator produced.

The hand-placed spawns are NOT in this table and never were -- the beasts in
the eighteen places, the goblin pound, the scree-imps in the South Pass, and
the four named things (the dragon, the siren, the spider, the Gibbet King)
each have their own reason to be where they are.

  kind   what stands there
  x, y   the middle of the camp
  n      how many
  r      how far they spread from the middle
§7ah: A COUNTRY WANTS A CREATURE OF ITS OWN, AND THE HEARTLANDS WANT PEACE.

Four species did all the work across seven countries and overlapped so
completely that none of them belonged anywhere: skeleton-knights in the Wilds
AND in the meadow outside Anchor, trolls in the Crags AND the Wilds, goblins
in the Fens AND the heartlands. Meanwhile the Moor held the Gibbet King and
two sheep.

Seventeen camps moved home -- goblins to the Fens, skeletons to the Wilds,
wolves to the Greenwood, trolls to the Crags -- so the peaceful country is
peaceful, which is what a starting country is for and what the training yard
standing in it already implied.

And five creatures that belong somewhere: the BOAR charging in the Greenwood,
the MOUNTAIN-GOAT on the Crags (harmless, and the island had exactly two
things a pure could train on, both at sea level), the CARRION-CROW and the
BARROW-WIGHT over the Moor's graves, the FEN-ADDER in the wet. None of them
drops anything new. A creature that exists so the Fens do not feel like the
Downs is doing a job.

## 7ai. Ten Burials Make A Flask

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17707` by `spec-stubs.mjs`.

§7ai: TEN BURIALS MAKE A FLASK.

An ossuary paid experience and nothing else, so consecrated ground
was a better rate and not a PLACE. Ten bones laid in it -- at the
Moorgrave, the monastery, or the Boneyard -- and the ground gives
something back: a flask of holy water.

It is the only thing in the world made by an act of respect rather
than by labour, and it is counted on the CITIZEN rather than the
node, so a burial in the Moorgrave and a burial at the monastery are
the same errand and neither place can be farmed by itself.

## 7aj. A Folded Flock

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-camps-v7.mjs:189` by `spec-stubs.mjs`.

§7aj: A FOLDED FLOCK.

Sheep were fifty-two head loose across the Downs, and a sheep on an open
hillside is wallpaper: you walk past it, you kill one in passing, it means
nothing. Penned, it is a PLACE -- you go to the Sheepfolds, you go IN, and
the fight is somewhere rather than everywhere.

The Sheepfolds have stood since the first week as six empty pens with a
shepherd beside them. Six empty pens. This is the same argument as the
goblin pound and the training yard: a thing behind a fence is a
destination, and a thing roaming loose is scenery.

A tight radius, so they stay in the pens they belong to.

## 7ak. A Few, Not A Ring

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:7994` by `spec-stubs.mjs`.

§7ak: A FEW, NOT A RING. Forty-six were raised around the mound's edge
and they came out shoulder to shoulder -- a fence of skeletons, which
reads as a spawner rather than as a haunting. The Barrow is the one
dangerous thing in the safe country and it works by being UNEXPECTED,
not by being crowded: three or four standing among the stones is more
frightening than forty, because forty is obviously a farm.

NINE, AND COUNTED RATHER THAN SCALED. The number of tries went down with
the island's area, but the mound did not get smaller, so the smaller
island left three of its dead standing. It tries until nine have a place.

## 7al. The Spade Pays Prowess, And It Is The Only Thing That Does

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:19101` by `spec-stubs.mjs`.

§7al: THE SPADE PAYS PROWESS, AND IT IS THE ONLY THING THAT DOES
WITHOUT A FIGHT.

Prowess came from melee and from nowhere else, so a citizen who
wanted a strong arm had to want to be a fighter, and the only arm in
the world was a fighter's. Digging is the obvious answer and this
world already has two things worth digging: the muck heaps of the
farm country and the rockfall shutting the South Pass.

A spade in the hand instead of a sword: it turns a shift at either
into prowess. It is a poor weapon, it comes off a barrow-wight about
one kill in eleven, and it asks a citizen to give up their weapon slot
to use it.

THAT NUMBER WAS WRITTEN AS "one time in six thousand" HERE AND IN §26,
and it is 6144 out of a DROP_DEN of 65536, which is one in ten point
seven. Five hundred and sixty times out. It is also COUNTED rather than
rolled, so it is exactly one in eleven and not a gamble. A wight is a
real fight at ninety-five health, which is the cost; finding one is not.

## 7am. The Siphon

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3574` by `spec-stubs.mjs`.

§7am: THE SIPHON. A brass tube on a pump, and what comes out of it sticks
and keeps burning.

Fire is the one thing in this world already written to go ROUND armour --
the dragon's breath takes no soak, and the note on it says so in as many
words -- so a weapon that throws fire inherits that and needs no new rule:
`pierces` is the flail's word for it and it is used here unchanged.

Reach TWO, because you do not stand next to something you are setting
alight, and `burns` so it goes on burning after the blow. The cost is the
brimstone: six of it, which is the Crags' scarcest thing and until now was
spent on nothing but endgame plate.

It is not a gonne. A gonne is a bang and a ball and a supply line three
countries long. This is a nasty short-range thing that a citizen can build
once and carry forever, and it answers armour rather than distance.
§7am: and it EATS. A weapon that pierces plate at reach two and costs
nothing to swing is a weapon nobody puts down -- so the siphon burns
brimstone, one measure to every eight blows, and will not light without
it. That gives the Crags' scarcest thing an ongoing buyer instead of a
one-off, and it means a long fight has a bottom to it.

A `spec` of 'now' is the right gambit for a siphon and the wrong one for
a gonne: no flurry, no volley -- one sustained gout, out of rhythm,
when you decide. It costs the arm exactly as the mell's does.
§7cx: AND A SIPHON HAS TO BEAT THE FLAIL IT COPIES.

Measured at hit 3, every 3: 1.34 a tick bare and 1.39 through quick plate --
against a quick-flail, which pierces the same way, at 2.23 and 2.29. The
flail wants no fuel, no earthcraft 62, no attack 60 and no 1450 gold, so the
siphon was strictly dominated by a cheaper weapon that does its trick
better. Nothing about `burns` closes that: a fire is one point every four
intervals for eight, which is two points that cannot land the last blow --
about a twentieth of a tick, invisible next to a gap of nine tenths.

So the cadence goes to two, where every other short arm in the world sits,
and the blow rises to answer the price. It keeps its own shape: the only
weapon that pierces AND burns, and the only one that drinks brimstone.

## 7ao. A Maul Answers To Strength

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:1083` by `spec-stubs.mjs`.

§7ao: A MAUL ANSWERS TO STRENGTH.

Every mell was gated on ATTACK, which is the finesse stat -- and a mell is
the one weapon in the world that has no finesse: `acc: -12`, the worst
accuracy on the table, bought with the largest blow. It was asking for the
exact quality it does not have.

It also left a build with nowhere to go. The spade (7al) gave strength a
way to rise without fighting, and a citizen who took it had nothing worth
wielding at the end of it: every weapon in the world wanted attack. A
strength pure can pick up a mell now, which is what a strength pure would
pick up.

## 7ap. The Third Great Arm

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:1126` by `spec-stubs.mjs`.

§6bt: seventy, where every gathering skill already has its mastery tool.
§7ap: THE THIRD GREAT ARM. The great tier had a sword for attack and a
crossbow for ranged, and nothing for strength -- which was invisible while
mells were gated on attack (§7ao) and glaring the moment they were not. A
citizen who trains strength alone now has a ladder that reaches the top of
the world like everybody else's.

## 7aq. A Town, Not Three Terraces -- Second Drawing

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:248` by `spec-stubs.mjs`.

§7aq: A TOWN, NOT THREE TERRACES -- SECOND DRAWING.

The first attempt got the principle right and the execution wrong: the
lanes came out four and five tiles across, which reads as a courtyard
rather than a street, and nothing in it dominated -- 7x6 beside 6x4
beside 5x4 is one register, not a town.

Six rules, off the plan of a town that works:

  LANES ONE TILE WIDE. A street is a gap you walk down, not a plaza you
  cross. The buildings crowd it on both sides.

  SOMETHING DOMINATES. The hall is 13x7 and holds the whole north end;
  the smallest building on the plan is 3x3. That is the range a town has
  -- a manor and a shed -- and it is what the first drawing lacked.

  SEPARATE FOOTPRINTS. Nothing shares a wall with anything.

  BROKEN ALIGNMENT. No two doors on a line, no two frontages flush.

  LANES THAT FORK AND DEAD-END. Three run north-south, one runs the
  width of the town, and the smithy's lane stops at the smithy.

  A KEEPER IN EVERY HOUSE. Nine buildings, nine people. A room nobody
  lives in is the fault of 16 all over again, and the first drawing
  left four of them.

§7as: AND NO ANVIL. The first pass of this drawing gave Oxenford a
smithy -- 's' and 'A' -- which put a SECOND anvil on an island whose own
crier says, at Cragfoot, "Mine here; the anvil is at Thornbury." One
anvil is a rule this world states out loud and builds a two-hundred-mile
errand around; a drawing does not get to quietly add another.

A ford town gets the trade a ford town has: a wheelwright's shop, which
is a hearth, a bench and a man, and no forge.

Nothing stands below plan row 24: that band is water and blocked ground
at this seat, which the validator refused three times before the first
drawing was accepted. The lane runs down through it to the ford.

§7bf: AND ROOM TO STAND IN. Two of these were drawn so small that their
furniture filled every tile of the floor -- a 3x1 interior with three
things in it, a 2x2 with four. Nobody could enter, and the audit that
found it only ran because PLAN_ROOMS finally listed every room rather
than the shops (7bd). A room needs a tile with nothing on it.

§7bi: a panel or two opened by planopen.mjs. The linter found floor here
that no citizen could reach -- rooms with nobody in them, which every
check before it was blind to -- and this cuts one wall between each and
the nearest ground the town can walk. A repair, not a design: the
drawing was wrong, and a door nobody chose still beats a sealed room.

Two of those cuts took a house's corner instead of making a door: the
east range stood open at the side and read as a ruin. Both are walled
again, and the smaller house is arranged so its floor is all one piece.

## 7ar. A Street Is Drawn, Not Inferred

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:2998` by `spec-stubs.mjs`.

§7ar: A STREET IS DRAWN, NOT INFERRED.

This paved any tile within ONE of anything built -- which was fine for a
town of three long terraces with wide bands between them, and is wrong for a
town of scattered buildings: every gap is within one of a wall, so the whole
interior comes out as a single sheet of flagstone. Oxenford was rebuilt with
separate houses and lanes bending between them, and the lanes vanished --
not because they were not drawn, but because the ground around them was
paved too.

A town is roads with GROUND either side of them. So the pavement follows
what the drawing says is a lane: ',' outside a building is a street; '.' is
the grass between the houses, and stays grass.

## 7as. And No Anvil

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:275` by `spec-stubs.mjs`.

§7aq: A TOWN, NOT THREE TERRACES -- SECOND DRAWING.

The first attempt got the principle right and the execution wrong: the
lanes came out four and five tiles across, which reads as a courtyard
rather than a street, and nothing in it dominated -- 7x6 beside 6x4
beside 5x4 is one register, not a town.

Six rules, off the plan of a town that works:

  LANES ONE TILE WIDE. A street is a gap you walk down, not a plaza you
  cross. The buildings crowd it on both sides.

  SOMETHING DOMINATES. The hall is 13x7 and holds the whole north end;
  the smallest building on the plan is 3x3. That is the range a town has
  -- a manor and a shed -- and it is what the first drawing lacked.

  SEPARATE FOOTPRINTS. Nothing shares a wall with anything.

  BROKEN ALIGNMENT. No two doors on a line, no two frontages flush.

  LANES THAT FORK AND DEAD-END. Three run north-south, one runs the
  width of the town, and the smithy's lane stops at the smithy.

  A KEEPER IN EVERY HOUSE. Nine buildings, nine people. A room nobody
  lives in is the fault of 16 all over again, and the first drawing
  left four of them.

§7as: AND NO ANVIL. The first pass of this drawing gave Oxenford a
smithy -- 's' and 'A' -- which put a SECOND anvil on an island whose own
crier says, at Cragfoot, "Mine here; the anvil is at Thornbury." One
anvil is a rule this world states out loud and builds a two-hundred-mile
errand around; a drawing does not get to quietly add another.

A ford town gets the trade a ford town has: a wheelwright's shop, which
is a hearth, a bench and a man, and no forge.

Nothing stands below plan row 24: that band is water and blocked ground
at this seat, which the validator refused three times before the first
drawing was accepted. The lane runs down through it to the ford.

§7bf: AND ROOM TO STAND IN. Two of these were drawn so small that their
furniture filled every tile of the floor -- a 3x1 interior with three
things in it, a 2x2 with four. Nobody could enter, and the audit that
found it only ran because PLAN_ROOMS finally listed every room rather
than the shops (7bd). A room needs a tile with nothing on it.

§7bi: a panel or two opened by planopen.mjs. The linter found floor here
that no citizen could reach -- rooms with nobody in them, which every
check before it was blind to -- and this cuts one wall between each and
the nearest ground the town can walk. A repair, not a design: the
drawing was wrong, and a door nobody chose still beats a sealed room.

Two of those cuts took a house's corner instead of making a door: the
east range stood open at the side and read as a ruin. Both are walled
again, and the smaller house is arranged so its floor is all one piece.

## 7at. The Market Town, Third Drawing

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:177` by `spec-stubs.mjs`.

§7at: THE MARKET TOWN, THIRD DRAWING.

Five terrace bands first. Then thirteen buildings scattered evenly over a
52x36 rect, which came out as ISLANDS IN A CAR PARK -- five to ten tiles
of pavement between every pair, so nothing read as a street because there
was no ground for a street to be a street AGAINST.

A town is DENSE. In a real one the houses nearly touch; the gap between them IS
the street, one tile, and the open ground is one square everything faces.
Seventeen buildings here, shoulder to shoulder in four ranges, from a 9x6
store down to a 4x4 cot, with a one-tile gap between neighbours, a spur
from every door to the nearest lane, and the middle left clear.

THE MIDDLE IS EMPTY ON PURPOSE. 7k lays plaza where the centre is open
and no wall stands within a tile, and that plaza is the only ground on
Tallyholm a citizen may raise a stall on.

§7bo: THREE MORE ROOMS UNKEPT. The lumber stall walked back out into the
square every time the room list changed -- the seater takes rooms in
index order, so growing the list moves which house each stall gets, and
a stall whose house is now occupied falls back to open ground. Slack is
the answer: more unkept rooms than stalls, so the order cannot matter.

## 7au. And Only The Lanes Are Flagged

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3157` by `spec-stubs.mjs`.

§7au: AND ONLY THE LANES ARE FLAGGED. This returned 'flag' for
EVERY remaining tile in Millbrook's rect -- fifty-two by
thirty-six of unbroken pavement -- so when the town was redrawn as
separate buildings they came out as islands standing in a car
park. There were no streets because there was no ground for a
street to be a street AGAINST.

A market town is paved where people walk and where they trade.
Between the backs of two houses it is grass, exactly as it is
everywhere else on the island.
§7au-ii: THE ROAD IS PAVED THROUGH THE TOWN, NOT SPECKLED ACROSS IT.

This asked the town's plan first and the road second, and the two
do not agree about where a street is: the plan draws the lanes and
the King's road is a spline laid centuries earlier. Where the
spline clipped a drawn lane you got a cobble; where it did not, you
got a dirt trail. Millbrook came out as fifty tiles of flagstone
with TWO cobbles in the middle of its high street, single cobbles
speckled round the market, and a dirt track cutting diagonally
across the square. That is not a carriageway and a footway, it is
noise, and it is what "cobblestone and flagstone is mixed" means.

The road goes first now. A road through a town is the high street
and it is cobbled from end to end; the plan's lanes are the footway
and they are flagged; between the backs of two houses it is grass,
as it was. The distinction the rule was reaching for survives and
is finally visible, because the cobble is continuous.

## 7au-ii. The Road Is Paved Through The Town, Not Speckled Across It

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3167` by `spec-stubs.mjs`.

§7au: AND ONLY THE LANES ARE FLAGGED. This returned 'flag' for
EVERY remaining tile in Millbrook's rect -- fifty-two by
thirty-six of unbroken pavement -- so when the town was redrawn as
separate buildings they came out as islands standing in a car
park. There were no streets because there was no ground for a
street to be a street AGAINST.

A market town is paved where people walk and where they trade.
Between the backs of two houses it is grass, exactly as it is
everywhere else on the island.
§7au-ii: THE ROAD IS PAVED THROUGH THE TOWN, NOT SPECKLED ACROSS IT.

This asked the town's plan first and the road second, and the two
do not agree about where a street is: the plan draws the lanes and
the King's road is a spline laid centuries earlier. Where the
spline clipped a drawn lane you got a cobble; where it did not, you
got a dirt trail. Millbrook came out as fifty tiles of flagstone
with TWO cobbles in the middle of its high street, single cobbles
speckled round the market, and a dirt track cutting diagonally
across the square. That is not a carriageway and a footway, it is
noise, and it is what "cobblestone and flagstone is mixed" means.

The road goes first now. A road through a town is the high street
and it is cobbled from end to end; the plan's lanes are the footway
and they are flagged; between the backs of two houses it is grass,
as it was. The distinction the rule was reaching for survives and
is finally visible, because the cobble is continuous.

## 7ax. And A House Somebody Already Lives In Is Not A Shop

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:9118` by `spec-stubs.mjs`.

§7ax: AND A HOUSE SOMEBODY ALREADY LIVES IN IS NOT A SHOP.

The `busy` test that chose these rooms reads the DRAWING, and the
residents pass puts people into empty rooms at a different point in
the founding -- so a room the drawing left bare could have a citizen
in it by the time the roster arrived, and the stall sat down beside
them. Millbrook came out with two keepers in one building and a
stall alone in the next, which is a shop with a lodger and a lodging
with a shop.

The world is built by now. Ask IT, not the plan.

## 7ay. The Capital, Rebuilt

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:93` by `spec-stubs.mjs`.

§7ay: THE CAPITAL, REBUILT.

Four terrace bands and a walled compound: seventeen near-identical rooms
in ruled rows, every door on the same line. The starkest statement of the
fault Oxenford and Millbrook were redrawn to fix, and the biggest town on
the island wearing it.

A capital needs something that DOMINATES and Anchor had nothing -- its
largest room was a 13x6 in a row of 13x6s. THE KEEP is 16x8 and holds the
whole north: the three banks, the vault clerk, and a hall behind them.
Everything else defers to it, which is what a capital is.

The GAOL is kept as it was drawn: a curtain wall of its own, three cell
blocks, two guards and the second bank. It is the one thing in this town
that should read as a compound rather than a street.

THE FOUNTAIN STAYS. The crossing out of Nought is offered at Anchor's
fountain and nowhere else in the world; a redrawing that lost it would
have closed the only door into this island.

THE STREETS REACH THE GATES, AND THE SQUARE IS A SQUARE. The roads used
to be aimed at the middle of the drawing, so dirt ran through the town
beside its own paving, and the lanes stopped short of the walls. Now the
roads end at the gates (`anchorGate`), two cobbled streets run in from
them, and both open on a flagged square in front of the keep, with the
fountain in the middle of it where everybody arrives.

THREE GATES, AND NONE TO THE WEST. There was one, and the street ran out of
it into the river: no bridge, and no road on the far bank. The crossings
are few and named, so it is wall, and the street stops at the last lane.

The keep's own walls are the town's outer work and not a house's: '%', as
the gaol's are.

Drawn against planlint.mjs and roomfind.mjs: no essential cut off, and
nine rooms left unkept for the roster's stalls.

## 7b. Cannot Follow You Out Of The Throat: The Pass Should Have A Noise In It

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:4583` by `spec-stubs.mjs`.

§7b: and something lives in it. Two scree-imps, which hit for one and
cannot follow you out of the throat: the pass should have a NOISE in it,
not a danger. Whoever is digging has company and nothing worse.

## 7bb. The Forge Town

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:337` by `spec-stubs.mjs`.

§7bb: THE FORGE TOWN.

Three terrace bands and a walled quarter, with the island's only anvil
sitting in the middle band between a bed and a barrel -- the single most
important object on Tallyholm, drawn as a piece of furniture in a row of
cottages.

THE FORGE IS THE TOWN. It is 11x8, alone in its own yard inside the
wall, the largest building here by a long way, and everything else
stands outside looking at it. Cragfoot's crier says "Mine here; the
anvil is at Thornbury" and a citizen who walks two hundred tiles on the
strength of that should arrive somewhere that looks like the reason.

The wall is kept: this is where the metal of the island is worked, and a
town like that is guarded.

§7bi: a panel or two opened by planopen.mjs. The linter found floor here
that no citizen could reach -- rooms with nobody in them, which every
check before it was blind to -- and this cuts one wall between each and
the nearest ground the town can walk. A repair, not a design: the
drawing was wrong, and a door nobody chose still beats a sealed room.

## 7bc. The Mining Town, Cut Into The Crag

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:485` by `spec-stubs.mjs`.

§7bc: THE MINING TOWN, CUT INTO THE CRAG.

Six identical blocks in a two-by-three grid, with retaining walls between
them and every stair in a line. The banded structure was RIGHT -- a town
on a hillside is terraced, and those walls are what hold it up -- and
everything inside them was the same fault as everywhere else.

Same terraces, stairs off-centre on each, and eleven buildings of
different sizes crowding the lanes: the store holding the top level,
where a delver spends what the seam pays, and the cots stepping down
below it.

Nothing stands below the last wall. That band is three rows deep -- a
house needs three for itself and a fourth for the street it faces -- so
it is the town's approach: open ground, a fire, and the road to the seam.

Drawn with townkit: lanes first, then each house chooses the wall that
faces one. Four towns were drawn houses-first and every one cost several
passes to the same three faults -- a door a later stroke overwrote,
furniture on the threshold, a door opening on ground no lane reached.
The kit cannot make any of them, and it refuses a house no street
touches, by name, before the world is built.

§7bi: a panel or two opened by planopen.mjs. The linter found floor here
that no citizen could reach -- rooms with nobody in them, which every
check before it was blind to -- and this cuts one wall between each and
the nearest ground the town can walk. A repair, not a design: the
drawing was wrong, and a door nobody chose still beats a sealed room.

## 7bd. Every Room, Not Just The Shops

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:25` by `spec-stubs.mjs`.

§7bd: EVERY ROOM, NOT JUST THE SHOPS.

This table has two readers and they want different things from it. The
stall seater treats it as "rooms a rostered stall may stand in", so the
redrawn towns listed only the ones left unkept. But `isIndoor` reads the
SAME table to answer "is this tile inside a building" -- and it is
consulted by the paving, so every room NOT listed was outdoors as far as
the world was concerned, and its floor was flagged as street.

Listing every room satisfies both: isIndoor gets the truth, and the stall
seater filters the list by what is already occupied, which is what its
`busy` test was always for.

AND THE FIRST PASS AT THIS WAS INCOMPLETE, which is why these lists are
longer now. The tool that found them (roomfind.mjs) was never committed
and is gone, and it had left SLIVERS: Norwick declared [28,6,2,1] for a
room that is [28,4,2,4], so a quarter of that room had a roof and three
quarters of it was outdoors. Thirty-one rooms across nine towns were in
that state, with fifteen hearths, twenty-seven keepers and a bed standing
in walled boxes open to the sky. It is what a settlement sweep kept
reading as half-built buildings.

`roomcheck.mjs` is the replacement for roomfind and IS committed. It takes
the maximal wall-bounded rectangle around every indoor thing and keeps it
only where the ring around it is at least seventy per cent wall, which is
what tells a room from a street: Oxenford has a twenty-tile strip of floor
with a barrel on it, and that is a market, not a room.

## 7be. The Port

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:392` by `spec-stubs.mjs`.

§7be: THE PORT.

Three terrace bands with the sea to the east and three jetties reaching
out of them -- the same ruled rows as everywhere else, and a town whose
whole reason is the water arranged so that almost nothing faced it.

A port is a ROAD ALONG THE WATER with the town pressed against it. The
quayside street runs the length of the shore, three ways lead down to the
jetties, and the warehouses stand on the quay with the houses behind
them and the cots behind those.

The jetties are kept exactly: 21 deck tiles and three fishing marks off
their ends. The first draft laid its warehouses straight ACROSS them and
took six of the twenty-one -- a later stroke over an earlier one, and
this time over the thing the whole town is for. They stand between the
jetties now.

§7bg: AND A SHOP FOR THE FISHMONGER. Eastmere's rostered stall stood in
the open because every room in the town had a keeper in it -- the same
fault as Millbrook (7aw), committed again one town later, because "leave
rooms unkept" was learned as a fact about Millbrook rather than as a rule
about towns that hold a stall. Two quayside rooms are empty on purpose.

§7bi: a panel or two opened by planopen.mjs. The linter found floor here
that no citizen could reach -- rooms with nobody in them, which every
check before it was blind to -- and this cuts one wall between each and
the nearest ground the town can walk. A repair, not a design: the
drawing was wrong, and a door nobody chose still beats a sealed room.

## 7bf. And Room To Stand In

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:288` by `spec-stubs.mjs`.

§7aq: A TOWN, NOT THREE TERRACES -- SECOND DRAWING.

The first attempt got the principle right and the execution wrong: the
lanes came out four and five tiles across, which reads as a courtyard
rather than a street, and nothing in it dominated -- 7x6 beside 6x4
beside 5x4 is one register, not a town.

Six rules, off the plan of a town that works:

  LANES ONE TILE WIDE. A street is a gap you walk down, not a plaza you
  cross. The buildings crowd it on both sides.

  SOMETHING DOMINATES. The hall is 13x7 and holds the whole north end;
  the smallest building on the plan is 3x3. That is the range a town has
  -- a manor and a shed -- and it is what the first drawing lacked.

  SEPARATE FOOTPRINTS. Nothing shares a wall with anything.

  BROKEN ALIGNMENT. No two doors on a line, no two frontages flush.

  LANES THAT FORK AND DEAD-END. Three run north-south, one runs the
  width of the town, and the smithy's lane stops at the smithy.

  A KEEPER IN EVERY HOUSE. Nine buildings, nine people. A room nobody
  lives in is the fault of 16 all over again, and the first drawing
  left four of them.

§7as: AND NO ANVIL. The first pass of this drawing gave Oxenford a
smithy -- 's' and 'A' -- which put a SECOND anvil on an island whose own
crier says, at Cragfoot, "Mine here; the anvil is at Thornbury." One
anvil is a rule this world states out loud and builds a two-hundred-mile
errand around; a drawing does not get to quietly add another.

A ford town gets the trade a ford town has: a wheelwright's shop, which
is a hearth, a bench and a man, and no forge.

Nothing stands below plan row 24: that band is water and blocked ground
at this seat, which the validator refused three times before the first
drawing was accepted. The lane runs down through it to the ford.

§7bf: AND ROOM TO STAND IN. Two of these were drawn so small that their
furniture filled every tile of the floor -- a 3x1 interior with three
things in it, a 2x2 with four. Nobody could enter, and the audit that
found it only ran because PLAN_ROOMS finally listed every room rather
than the shops (7bd). A room needs a tile with nothing on it.

§7bi: a panel or two opened by planopen.mjs. The linter found floor here
that no citizen could reach -- rooms with nobody in them, which every
check before it was blind to -- and this cuts one wall between each and
the nearest ground the town can walk. A repair, not a design: the
drawing was wrong, and a door nobody chose still beats a sealed room.

Two of those cuts took a house's corner instead of making a door: the
east range stood open at the side and read as a ruin. Both are walled
again, and the smaller house is arranged so its floor is all one piece.

## 7bg. And A Shop For The Fishmonger

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:409` by `spec-stubs.mjs`.

§7be: THE PORT.

Three terrace bands with the sea to the east and three jetties reaching
out of them -- the same ruled rows as everywhere else, and a town whose
whole reason is the water arranged so that almost nothing faced it.

A port is a ROAD ALONG THE WATER with the town pressed against it. The
quayside street runs the length of the shore, three ways lead down to the
jetties, and the warehouses stand on the quay with the houses behind
them and the cots behind those.

The jetties are kept exactly: 21 deck tiles and three fishing marks off
their ends. The first draft laid its warehouses straight ACROSS them and
took six of the twenty-one -- a later stroke over an earlier one, and
this time over the thing the whole town is for. They stand between the
jetties now.

§7bg: AND A SHOP FOR THE FISHMONGER. Eastmere's rostered stall stood in
the open because every room in the town had a keeper in it -- the same
fault as Millbrook (7aw), committed again one town later, because "leave
rooms unkept" was learned as a fact about Millbrook rather than as a rule
about towns that hold a stall. Two quayside rooms are empty on purpose.

§7bi: a panel or two opened by planopen.mjs. The linter found floor here
that no citizen could reach -- rooms with nobody in them, which every
check before it was blind to -- and this cuts one wall between each and
the nearest ground the town can walk. A repair, not a design: the
drawing was wrong, and a door nobody chose still beats a sealed room.

## 7bi. A Town, Not Three Terraces -- Second Drawing

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:294` by `spec-stubs.mjs`.

§7aq: A TOWN, NOT THREE TERRACES -- SECOND DRAWING.

The first attempt got the principle right and the execution wrong: the
lanes came out four and five tiles across, which reads as a courtyard
rather than a street, and nothing in it dominated -- 7x6 beside 6x4
beside 5x4 is one register, not a town.

Six rules, off the plan of a town that works:

  LANES ONE TILE WIDE. A street is a gap you walk down, not a plaza you
  cross. The buildings crowd it on both sides.

  SOMETHING DOMINATES. The hall is 13x7 and holds the whole north end;
  the smallest building on the plan is 3x3. That is the range a town has
  -- a manor and a shed -- and it is what the first drawing lacked.

  SEPARATE FOOTPRINTS. Nothing shares a wall with anything.

  BROKEN ALIGNMENT. No two doors on a line, no two frontages flush.

  LANES THAT FORK AND DEAD-END. Three run north-south, one runs the
  width of the town, and the smithy's lane stops at the smithy.

  A KEEPER IN EVERY HOUSE. Nine buildings, nine people. A room nobody
  lives in is the fault of 16 all over again, and the first drawing
  left four of them.

§7as: AND NO ANVIL. The first pass of this drawing gave Oxenford a
smithy -- 's' and 'A' -- which put a SECOND anvil on an island whose own
crier says, at Cragfoot, "Mine here; the anvil is at Thornbury." One
anvil is a rule this world states out loud and builds a two-hundred-mile
errand around; a drawing does not get to quietly add another.

A ford town gets the trade a ford town has: a wheelwright's shop, which
is a hearth, a bench and a man, and no forge.

Nothing stands below plan row 24: that band is water and blocked ground
at this seat, which the validator refused three times before the first
drawing was accepted. The lane runs down through it to the ford.

§7bf: AND ROOM TO STAND IN. Two of these were drawn so small that their
furniture filled every tile of the floor -- a 3x1 interior with three
things in it, a 2x2 with four. Nobody could enter, and the audit that
found it only ran because PLAN_ROOMS finally listed every room rather
than the shops (7bd). A room needs a tile with nothing on it.

§7bi: a panel or two opened by planopen.mjs. The linter found floor here
that no citizen could reach -- rooms with nobody in them, which every
check before it was blind to -- and this cuts one wall between each and
the nearest ground the town can walk. A repair, not a design: the
drawing was wrong, and a door nobody chose still beats a sealed room.

Two of those cuts took a house's corner instead of making a door: the
east range stood open at the side and read as a ruin. Both are walled
again, and the smaller house is arranged so its floor is all one piece.

## 7bj. The Fen Town, And The Mirror It Was

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:549` by `spec-stubs.mjs`.

§7bj: THE FEN TOWN, AND THE MIRROR IT WAS.

A pier down the middle with the SAME blocks either side of it, twice
over: four identical 9x4s, then four more, in perfect bilateral symmetry.
A town does not grow symmetrically; a fen town least of all, because it
grows where the reed lets it.

The pier stays -- it is the one dry line through the marsh -- and the
walks branch off it at different lengths on each side. THE EEL HOUSE is
10x6 and holds the east, where the fen's catch is smoked and packed; a
3x5 cot hangs off a walk on the other side.

(It also held a SMITH, which the anvil rule of 7as forbids and nobody
had noticed, because the rule lived in a comment rather than in the
tool. townkit refuses it now.)

A BOARDWALK IS A STREET. The kit counted only ',' as a lane, so in a town
that is nothing but decking no house could find a frontage and the whole
drawing was refused. Decking is footing: it is what a fen town walks on.

## 7bl. The Garrison And The Monastery

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:594` by `spec-stubs.mjs`.

§7bl: THE GARRISON AND THE MONASTERY.

Four blocks in a two-by-two, guards scattered between them, and a SMITH
in the north-east range -- which 7as forbids, and which nobody had seen
because the rule lived in a comment until townkit was taught to refuse it.

The curtain wall stays: a place that holds both a garrison and the only
ossuary outside the Boneyard is walled. THE MONASTERY HALL holds the
north-west, and the ossuary is the reason a citizen walks to Norwick at
all. The garrison ranges sit below the cross of the gates.

§7bo: AND NO WAYSTONE. The first drawing put a 'W' in the hall and the
comment called it a waystone -- and THERE ARE NO WAYSTONES IN V7. They
were taken out deliberately: this world has no recall, and a stone that
moves a citizen across it would undo the tolls, the roads, the two
hundred tiles between the seam and the anvil, and the flight rule.

Nothing was placed, because the engine no longer knows the type -- which
is worse, not better: a character the loader silently drops is a landmine
that arms itself the day somebody makes the type valid again.

## 7bm. The Clearing

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:448` by `spec-stubs.mjs`.

§7bm: THE CLEARING.

Four blocks in a two-by-two with a neat border of trees round them, and a
SMITH in the south-east range that 7as forbids. A clearing is not a
rectangle with a hedge of trees: the wood closes in raggedly, and the
town is what the wood has not taken back.

One crooked street through the middle, forking at the timber end. THE LOG
HALL is 9x6 and holds the centre -- where the Greenwood's timber is
graded and stacked, which is the whole reason anyone lives here.

## 7bn. The Farm Town

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:642` by `spec-stubs.mjs`.

§7bn: THE FARM TOWN.

Four blocks in a two-by-two inside a hedge, with the orchard and the
crofts laid out in rows as regular as the houses. A farm is the least
regular place there is: it is a yard with buildings round it, and the
buildings are of every size because they do different work.

THE GREAT BARN is 13x7 and holds the east -- a farm's biggest building is
not a house -- with the farmhouse, the byres and the cots round the yard,
and the ploughed strips where the hedge lets them run.

The hedge stays, gates north and south where the drove road runs through.

§7bo: AND TWO ROOMS LEFT UNKEPT. Hollybarrow's seed stall stood in the
open yard -- the fourth town to make this mistake, after Millbrook,
Eastmere and the rest. A stall brings its own keeper. townkit refuses a
drawing that leaves no room for one now, and this drawing predated the
check being applied to it.

## 7bo. Three More Rooms Unkept

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-shire-v6.mjs:194` by `spec-stubs.mjs`.

§7at: THE MARKET TOWN, THIRD DRAWING.

Five terrace bands first. Then thirteen buildings scattered evenly over a
52x36 rect, which came out as ISLANDS IN A CAR PARK -- five to ten tiles
of pavement between every pair, so nothing read as a street because there
was no ground for a street to be a street AGAINST.

A town is DENSE. In a real one the houses nearly touch; the gap between them IS
the street, one tile, and the open ground is one square everything faces.
Seventeen buildings here, shoulder to shoulder in four ranges, from a 9x6
store down to a 4x4 cot, with a one-tile gap between neighbours, a spur
from every door to the nearest lane, and the middle left clear.

THE MIDDLE IS EMPTY ON PURPOSE. 7k lays plaza where the centre is open
and no wall stands within a tile, and that plaza is the only ground on
Tallyholm a citizen may raise a stall on.

§7bo: THREE MORE ROOMS UNKEPT. The lumber stall walked back out into the
square every time the room list changed -- the seater takes rooms in
index order, so growing the list moves which house each stall gets, and
a stall whose house is now occupied falls back to open ground. Slack is
the answer: more unkept rooms than stalls, so the order cannot matter.

## 7bq. The Hollow Bow

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3754` by `spec-stubs.mjs`.

§7bq: THE HOLLOW BOW, and the asymmetry it answers.

Melee trains itself: pick up a sword or nothing at all and keep swinging,
forever, for free. Ranged asks for a continuous supply of arrows AND falls
apart the moment the beast closes -- `clubbed` says a drawn bow at arm's
length is a stick. So an archer looses two or three, gets rushed, and is
holding an expensive club. That is a lot of friction to put on one skill's
ladder and none on another's.

A bow of hollow bone that whistles instead of shooting. `selfAmmo` sends
`ammoOf` to the weapon's own name and the bow is in the WEAPON slot, not
the pack -- so there is nothing to spend, and the same flag exempts it from
`clubbed`, which is the other half of the problem. An archer can train.

It is deliberately poor: hit 2 against the horn bow's 8, accuracy -10, and
reach 3 where a horn bow reaches 5. Nobody takes this into the Wilds when
they can afford arrows. It is the thing you own before you can.
`noAmmo` rather than `selfAmmo`: selfAmmo means THE PACK IS THE MAGAZINE,
which is right for a javelin and wrong here -- a bow in the weapon slot is
not in the pack, so the first cut of this could not shoot at all. It needs
nothing, and it is exempt from `clubbed` for the same reason a javelin is.

## 7br. Fire Arrows

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3944` by `spec-stubs.mjs`.

§7br: FIRE ARROWS, if the archer is carrying them and nothing else.

Melee already has a shape to choose between -- a mell that answers plate, a
flail that goes round it, a bare blade that pays for nakedness. Ranged had
one arrow and a ladder of bows, so the only decision an archer ever made
was which bow they could afford.

A fire arrow is a cage of tinder on a head: it SETS THE TARGET ALIGHT, it
flies shorter because it is heavy and dirty in the air, and it is bad
against armour, because there is no point on it to drive through plate.
Historically right and mechanically the opposite of the siphon, which is
fire that goes ROUND armour rather than failing against it.

Chosen by what is in the pack: plain arrows first, so an archer who wants
fire carries only fire.
§7bs: what the archer nocked, if they still have any of it.

## 7bs. Which Shaft Is On The String

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:11819` by `spec-stubs.mjs`.

§7bs: WHICH SHAFT IS ON THE STRING.

`ammoOf` took plain arrows whenever any were carried, so an archer with
both kinds in the pack always shot plain and the choice fire arrows
exist to offer could not be made. There is no way to reorder a pack in
this world -- no swap, no drag -- so slot order cannot carry it either.

One verb. Nock a slot and that is what the bow draws until you nock
something else or run out, at which point it falls back to whatever
remains. A citizen meeting a naked goblin and a plated citizen in the
same hour changes shaft between them, which is the whole point.

## 7bt. The Greenwood Had No Excuse

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-places-v7.mjs:208` by `spec-stubs.mjs`.

---- THE GREENWOOD -------------------------------------------------------
The sawyer's camp: a lean-to, a fire, a stack of what he cut. He is not
here today either.
§7bt: THE GREENWOOD HAD NO EXCUSE.

Measured tiles-per-node by country: the heartlands 14, the downs 21, the
crags 27, the moor 28, the fens 37 -- and the GREENWOOD 68, second only to
the Wilds at 111. The Wilds is meant to be bare; that emptiness is what it
is for, and a world with nowhere empty reads as built rather than found.
The Greenwood is the timber country, the whole reason woodcutting exists,
and it was the emptiest place on the island that had a reason to be full.

Three camps, the work of the wood: burning, felling, and the man who counts
what leaves it.

## 7bu. The Deep Fishing Moved To Whiting Isle

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-seams-v7.mjs:171` by `spec-stubs.mjs`.

§7bu: THE DEEP FISHING MOVED TO WHITING ISLE.

It sat in the north-western sea, reachable on foot along the shore, and an
island whose only draw is a second-best copy of something is a detour
rather than a destination. The master fishing is the isle's whole reason,
it is nowhere else, and the only way to it is the boat from Eastmere.
Placed HERE after all. The isle pass tried three ways and landed none: the
search stopped short of the water, then `put()` silently refused every sea
tile because SEA IS NOT FREE, then addNode placed nothing I could find. The
seam table demonstrably works -- it has carried these four since v5 -- so
they move by changing their coordinates, which is what "moving a tier"
should have meant in the first place.
REVERTED to the north-western sea, where they have stood since v5.

Four attempts to move this tier to Whiting Isle landed none of them: the
isle search stopped short of the water; `put()` silently refuses a sea tile
because SEA IS NOT FREE; `addNode` placed nothing I could find; and moving
the coordinates in this table -- which demonstrably works, it has carried
these four for two versions -- produced zero as well, for a reason I did
not find before running out of room to look.

A tier deleted from the world is far worse than a tier in the wrong place,
so it goes back. The isle and its ferries stand and are sound; what the
isle is FOR is unfinished, and that is the next thing to do.

## 7bv. Memoised, And Then Indexed

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:2880` by `spec-stubs.mjs`.

§7bv: MEMOISED, AND THEN INDEXED.

This walked every holding and every roofed place and pushed a 1x1 rect for
each interior tile -- thousands of them -- and `groundKindAt` calls it ONCE
PER TILE. 458,752 tiles times a few thousand rects is the reason a founding
took two minutes and forty seconds, and the reason the last four fixes were
guesses rather than measurements: I could not look at the world without a
five-minute round trip.

The list is a pure function of the genesis, so it is built once, and the
lookup is a Set of 'x,y' rather than a scan. Every entry is a single tile BUT
ONE: the Lantern's room is 5x3, and read as its first corner it was one square
of boards in the snow with the hearth standing on grass beside it.

## 7bw. Salting Is Cooking Without A Fire

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17967` by `spec-stubs.mjs`.

§7i/§7j: FLOUR BECOMES BREAD, on the same tally as every other cook.
Grain goes to the mill first (see `grind`); a loaf is two steps and a
destination, which is what earns it seven points and beats a fish.
§7bw: SALTING IS COOKING WITHOUT A FIRE.

The saltern needed no new verb: `cook` already means "turn this raw
thing into food where you are standing", and where you are standing is
the whole difference. At a fire a fish is cooked; at the pans on
Whiting Isle it is SALTED -- worth two less to eat and stackable, so a
citizen crosses with an empty pack and comes home with a column.

It never burns. Salt does not overcook, and a trade that cannot fail is
the compensation for a trade that must be done on an island.
...and ANY raw fish, not just the common one. The first cut asked for
'raw-fish' by name, so a deep fish or an eel carried to the pans could
not be salted at all -- an arbitrary line through three things the rest
of this function treats alike, and exactly the fault the note at the
top of the rule describes about cooking deep fish.

A salted deep fish is worth more, as a cooked one is. An eel salts to
the common bite: it is a poor fish however you keep it.

## 7bx. The Hollow Bow Is Not Made

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17549` by `spec-stubs.mjs`.

§7bx: THE HOLLOW BOW IS NOT MADE. It was four bones and a log at
woodcraft 12 -- an hour's work for a weapon that removes the arrow
economy from training altogether. A bow that needs no ammunition is a
large thing to hand out for the price of a log, however poor its
numbers are, because what it costs is not damage: it is the SUPPLY
LINE, and that is the whole of ranged's asymmetry.

It comes off a skeleton-knight, one in five hundred. An archer who
wants to train without arrows goes and earns it, which is a fair price
for never buying another shaft.

## 7by. The Gold Chain

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5578` by `spec-stubs.mjs`.

§7by: THE GOLD CHAIN. Gold armour is quick armour's equal in defence and
nothing more -- a pure cosmetic, worn because it is worth being seen in.
Melee had no such thing, so a citizen who wanted to look like they had
arrived could dress the part and not arm it.

The OLD CHAIN is the one to gild, and the joke is the whole reason: it is a
length of rusted chain, the worst weapon in the world, and this is the
version cast in gold. Same numbers exactly. Somebody will carry it.

## 7c. undrafted

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:13678` by `spec-stubs.mjs`.

§11e: TILES. Chebyshev between store tiles, exactly as survey XP is paid by
chebyshev to the anchor (§7c). A walk graph would be truer and cannot be
computed every interval by every node; this can.

## 7ca. A Flurry Is Six Blows And Said So Once

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:16978` by `spec-stubs.mjs`.

§7ca: A FLURRY IS SIX BLOWS AND SAID SO ONCE.

The window makes a hit splat by DIFFING health between ticks, so
six blows landing in one interval come out as a single number. All
the information exists here and is thrown away at the door: a
dagger's flurry of 3,0,5,2,0,4 reads as 14, and a citizen cannot
tell a lucky burst from an even one, or see the two that missed.

`blows` is a list of what each swing did, cleared at the top of the
next tick. It is state, so it is in the hash and validated -- a
cosmetic that lies is worse than no cosmetic, and the only honest
way to show six numbers is for the engine to have said six.

## 7cb. The Gibbet-dead

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4432` by `spec-stubs.mjs`.

BARROW-WIGHT -- the Moor again, and the reason to be careful there. It is
what the Moorgrave is full of, if anybody had dug.
§7ai: WARDED. A wight takes ONE from any blow unless the citizen striking
it carries holy water -- and the flask is spent when it falls. Ten bones
buried in consecrated ground for one fight.

It is the only gate in this world that is not a level or a tool: you
cannot buy past it, smith past it, or out-level it. You go and bury the
dead first. That is a strange requirement and it is the point -- the Moor
is a country of graves, and the thing that walks there answers to the only
courtesy anybody ever paid it.

GRAVE-SILVER is what it carries: worth seven hundred, made by nothing,
mined nowhere, and the only way to it is through the ossuary.
§7cb: THE GIBBET-DEAD. What the Mourner keeps behind the bars.

It stands in a ring of iron railing in the Moorgrave: see-through, and no
way in or out. Nobody can put a blade in it and it cannot put a hand on
anybody, so it is fought at four tiles or not at all -- the one creature in
the world that is ranged-only for BOTH sides.

It never wanders, because it cannot. It hurls what comes to hand.

## 7cd. Fall In

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:14539` by `spec-stubs.mjs`.

§7cd: FALL IN -- the step, and everything that breaks it.

A follower takes ONE tile toward the person they are following and stops
beside them. It obeys the flight rule the same as any other step, by the
same line: a step clears your action, so a follower who is carried into
reach cannot also swing that interval. A pursuer who moves cannot swing --
that is true of feet, whoever chose the direction.

It breaks by itself when the following stops making sense: they are gone,
they are dead, or they are further off than you can see. It does NOT break
in the Wilds, because a band crossing the Wilds behind one navigator is the
whole point of the thing, and it never copies an action, because a follow
that swings for you is a bot with extra steps.
v8: AND IT WALKS ROUND THINGS, by the walker's own rule. It tried the one
tile on the straight line and stood still if that was a hedge, so in walled
country two people walking together were parted by the first gate. Now it
tries the tiles either side of the line as well, and every one of them is
asked of `canStep`: the copy of the walking rule that stood here had never
heard of a crossing, so a follower was carried over a ford or a rockfall
that would have refused them on their own feet.

In id order, because one follower may be following another.

## 7ce. The Second Book

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:11666` by `spec-stubs.mjs`.

§7ce: THE SECOND BOOK.

Magic here was four unrelated verbs -- still, seal, char, transmute -- each
with its own requirement and no sense of WHICH magic you are doing.
What makes a second spellbook worth having is not that its spells are
stronger. It is that you WALK TO IT, that it changes your whole hand at
once, and that it TAKES SOMETHING AWAY. A book that is strictly better
is a tier with a ceremony attached.

The barrow-work is turned to at an ossuary -- the Boneyard's, or the
one at Norwick, or the Moorgrave's -- which is a journey wherever you
start. It gives you the WAKING, which strikes everything standing
round your mark, and it takes TRANSMUTE: the barrow-dead do not do commerce,
and a caster who wants to turn things into money speaks the common book
like everybody else.

## 7cf. Two Books, And Nothing In Both

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:2978` by `spec-stubs.mjs`.

§7cf: TWO BOOKS, AND NOTHING IN BOTH.

Magic in this world was built as THE REJECTION OF COMBAT -- 8b. Stilling ends
a fight, sealing shuts a way, charring unmakes, transmuting turns a thing into
money. Not one of them hurts anybody, and that is the whole argument for the
skill: a caster is somebody who has decided not to swing.

A book of the dead is therefore not an ADDITION to that. It is the reversal
of it, and the honest form of a reversal is that you cannot hold both. The
first cut took only transmute away, which made the barrow-work "the common book
plus a war spell" -- the exact tier-with-a-ceremony it was written not to be.

So the two lists are disjoint and every spell asks the same question. A
citizen at an ossuary chooses which kind of caster they are, and walks back
to change their mind.

## 7cg. The Rot

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3052` by `spec-stubs.mjs`.

§7cg: THE ROT, and where the barrow book's rungs actually go.

The common ladder is sparser than it looks: TRANSMUTE at 1, MEND at 50, STILLING
at 85. Three rungs, and the top one is the highest requirement of any spell
in the world -- because ending a fight outright is the strongest thing magic
does and it is priced accordingly.

So the barrow book is set against THAT and not against a guess. ROT at 40 is
below mend: it is what a turned caster has instead of a first useful spell,
and it must be reachable or nobody would ever turn before 50. THE WAKING at
75 sits below the stilling, because striking a clump is a lesser thing than
stopping a fight, and above everything else, because it is the reason to walk
to an ossuary at all.

    common     transmute 1        mend 50       stilling 85
    barrow     rot 40        waking 75

Rot is cheap in sigils and SLOW: it does nothing at all the interval it is
cast. It costs the caster the opening of the fight and pays over the next
twenty-four, which is the opposite of every blade here and the reason it is
worth having. It ignores armour entirely -- plate does not stop decay -- the
exact inverse of the fire arrow, where plate counts double.

## 7ci. The Taking

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3099` by `spec-stubs.mjs`.

§7ci: THE TAKING, priced against the mend it replaces.

MEND is +20 every twenty-five intervals -- a strong heal on a long leash,
which keeps it premium without making sigil-stackers unkillable. The barrow
book loses it, so the taking is what a turned caster has instead, and it must
answer the same question differently rather than better.

It heals LESS and has NO leash: what it costs is not time but somebody else.
A mend closes your wounds out of nothing; a taking moves the health across
-- exactly what it does to them is what it does for you, so it can never heal
more than they had left, and against a corpse or a full-strength caster it
does nothing at all.

Level 60: above the rot at 40, below the waking at 75, and ten above the mend
it stands in for -- because taking life is a worse thing to know than mending
it, and this world charges for the worse thing.

## 7cj. The Bone Staff

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3685` by `spec-stubs.mjs`.

§7cj: THE BONE STAFF. Not a better weapon -- a worse one.

"A WAND SENDS WHAT A BARE HAND KEEPS" is the rule already: a caster can
mend themselves bare-handed and needs a wand to mend anybody else. The
barrow book had no such instrument, so the rot, the taking and the waking
all worked out of an empty hand, which made the wand's rule look arbitrary
rather than principled.

The bone staff sends what the barrow book keeps. It is the WORST weapon in
the world by accuracy -- worse than the wand, which was already terrible on
purpose -- because a caster who has turned to the dead has given up hitting
people with a stick even harder than an ordinary one has. What it does is
carry a spell, and it is the only thing that will.

## 7ck. The Withering

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3116` by `spec-stubs.mjs`.

§7ck: THE WITHERING, and what an endgame spell has to be the inverse OF.

The common book's top is the STILLING at 85: it ENDS a fight outright, and it
is the highest requirement in the world because that is the strongest thing
magic does. The barrow book's answer cannot be a bigger number -- a bigger
number is a tier -- so it is the exact reversal: the stilling stops a fight,
and the withering makes one IMPOSSIBLE TO SURVIVE BY THE USUAL MEANS.

For sixteen intervals the marked citizen cannot be healed. Not by food, not
by a mend, not by a taking, not by anything. Their health only goes down.

It is terrifying because in a fight in this world, EATING IS HOW YOU LIVE --
twelve slots of cooked fish is what a duel is made of -- and this shuts
that door while the blows keep landing. And it is the perfect price for what
the book gave up: a caster who surrendered the mending of anybody, including
themselves, gets in exchange the power to deny it to everybody.

Level 88, three above the stilling: the last thing anybody learns. Four
sigils, two tiles -- you must be close enough to be in the fight yourself.

## 7cl. And The Barrow Book Had No Cadence At All

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3136` by `spec-stubs.mjs`.

§7cl: AND THE BARROW BOOK HAD NO CADENCE AT ALL.

A citizen submits ONE input an interval, so nothing can be cast twice in the
same tick -- but nothing stopped the WAKING going off every single interval
forever, nine damage to a whole clump for three sigils, or the TAKING moving
eight health a tick with no leash whatsoever. The common book has leashes
everywhere: MEND_EVERY 25, STILL_CD 150. I gave the new book none, and wrote
in the SPEC that the taking has "no leash at all" as though that were the
design rather than an omission.

The rot and the withering were already self-limiting -- neither stacks on
somebody who has it -- so they keep their own shape. The other two get a
leash each, and they are the SAME leash the common book uses for the same
kind of thing:

  TAKING every 12   -- half of mend's 25, because it heals less than half of
                       mend's 20 and takes it from somebody who felt it
  WAKING every 40   -- it strikes a whole clump; a quarter of the stilling's
                       150, because stopping a fight is worth more than
                       hurting everybody in it

## 7cm. The Desperate Curve

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5985` by `spec-stubs.mjs`.

§7cm: THE DESPERATE CURVE. `bare` pays you for what you are not wearing;
`desperate` pays you for what you have already lost. They are the same
argument on two axes -- one chosen at the bank and permanent for the trip,
the other involuntary and arriving whether you wanted it or not.

THE SHAPE IS BORROWED ON PURPOSE, and so is the reasoning behind it. §7l
measured a FLAT bare bonus and found the middle beat both ends: half the
bonus plus real protection was the optimum, so a weapon meant to ask "will
you strip?" was really asking "will you wear medium?". A linear hitpoint
curve fails in exactly the same way -- the optimum becomes hovering at half
health, half the bonus and a real margin of safety, and the weapon asks
"will you hover?", which is a duller question and not the one it is for.

Squaring puts the whole bonus in the last few points of life.

  health/max   99   50   25   15    5    1
  bonus     0    2    6    7    9   10

SEVEN AT FIFTEEN is not a coincidence and was not tuned to be one. Fifteen
health is the quick-mell's bite -- "against a citizen at fifteen it ends
the fight, because they do not get a later". The interval where this weapon
becomes worth carrying is the interval in which you can be deleted in one
blow, and the price is therefore already in the engine: to hold the bonus
you must stand inside somebody else's execute window. Nothing new had to be
invented to pay for it, which is the same sentence §7l ends on.

## 7cn. The Mere-lamprey

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4652` by `spec-stubs.mjs`.

§7cn: THE MERE-LAMPREY, and the first creature in this world that can be
USED UP.

§12c opened a door that can never be shut again: the South Pass, dug out by
whoever swung, and "every citizen who arrives afterwards lives in the world
they made and cannot join them in making it. That is a one-way door and it
is meant to be." This is the same door pointed the other way -- a thing the
island can SPEND -- and it is built out of the same two anti-farm
materials, calendar and appetite, because §12c is still true: identity is a
keypair and a threshold denominated in labour is denominated in the one
currency an executor has infinitely much of.

SEVEN OF THEM, sixty-four lives apiece. Not one boss with a counter: a
small named population that goes one at a time, because "there are three
left" is a sentence a world can say and "four hundred and eighty of five
hundred" is a progress bar. The first death barely registers. The fourth is
an argument. The last is `lasts`.

NOBODY DECIDES THIS. There is no vote, no committee and no seal to build --
which is the whole reason it is allowed to exist. §18a already works this
way: at most forty-one fall-stones, "the real number is the island's
decision", and no citizen ever cast one. Appetite decided. Each digger
wanted a stone and the sum of wanting ended the seam. A lamprey dies of
being wanted, every kill is somebody who came for spit, and there is no
villain anywhere in it.

AND WHAT IT LEAVES IS WALKABLE. When the last one is gone the mere is still
there and still empty. §12c's best line is that the road to the South Pass
still ARRIVES at rock; a reed-bed you can wade into with nothing in it says
more than a reed-bed that was never drawn.

The numbers: it kills a master in a shade over four minutes, which is the
band §6by set for the four things that are supposed to be dangerous. It is
not a boss. It is a hard beast in bad ground that four hundred and forty
eight people will each want a piece of.

## 7cn-ii. And A Cleave May Not Spend What It Cannot Pay For

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:18813` by `spec-stubs.mjs`.

§7cn-ii: AND A CLEAVE MAY NOT SPEND WHAT IT CANNOT PAY FOR.

A cleaved beast dies without dropping: the loot block below is
inside the named target's `health <= 0`, and only the named target
ever reaches it. For an ordinary wolf that is the weapon's price
-- it kills more and loots less. For a FINITE beast it was a hole
in the floor of the economy: a lamprey has 448 lives in the whole
world and each one is a spit, two of which are a barb. A citizen
holding a barb, standing where two lampreys meet, burned the
world's only supply of barbs and left nothing on the ground. The
weapon ate its own source.

So the cleave does not touch a finite beast at all. Not "drops
nothing" -- it is not reached. Its life is spent only by a blow
aimed at it, which is the blow that pays.

## 7cn-iii. What A Corpse Leaves

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:2477` by `spec-stubs.mjs`.

§6bw: THE TWO REFUSALS.

The mastery armour does not soak better than steel. Each piece spends itself
to say NO, once, to the worst thing in its category -- and then it is gone.

  the plate refuses DEATH: a blow that would put you at nothing leaves you
  at one instead, and shatters.
  the helm refuses being HELD: the next root that would take your feet does
  not, and it shatters.

Death for the body, and the loss of your own control for the head -- which
are the two things §2b-i already says this constitution cares most about. It
keeps both pieces off the damage ladder entirely: neither is "more armour",
so neither starts an arms race with the great arms that answer armour.

A HELM NEVER REFUSES A STILLING. A root is a weapon's grip and may be broken
by better gear; a stilling is a TRUCE, and §6k built the whole of magic on
it. Armour that let a master ignore a peace would undo the one capstone in
this world that exists to stop fights rather than win them.

They break rather than persist, which makes them the first consumable at the
top of this game: a sink that scales with how often people actually fight,
rather than with how long they have played.
§7cn-iii: WHAT A CORPSE LEAVES, asked in ONE place.

The drop loop lived inside the named target's death, so a beast killed by a
cleave left NOTHING -- and the barb, whose whole purpose is a crowd, killed
six wolves for a sword's eight and produced a third of the loot. It was worse
at the only thing it exists for. A body is a body: what it carried does not
depend on which blow of the swing reached it.

XP is NOT here, and that is deliberate. A drop is the BEAST'S and belongs to
the corpse; a lesson is YOURS and belongs to the swing, of which there was
one. §7cn already says a weapon that taught six times an interval in a lair
of crows would be the fastest ladder in the world, and it is right.

The counted tally comes with it (v0.64): the rate is per citizen per drop, so
five bodies in one interval advance one counter five times and the promised
rate is the rate. WHERE in the count a drop falls is the citizen's own (see
dropDue). A second copy of this loop is how the two halves drifted
apart in the first place, which is the fault §11h is about.

## 7co. The Barrow Book Is Spoken Standing

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3157` by `spec-stubs.mjs`.

§7co: THE BARROW BOOK IS SPOKEN STANDING.

A blade or a bow is an order, and a step ends the order (§2b-i). A spell is a
deed of one interval and has no order to end, and the rot goes on biting by
itself, so a sorcerer could walk away from a fight and go on winning it. So
for the barrow book the step is counted directly: whoever took one in either
of the last two intervals cannot speak it, and the rot they laid does not bite.

Only a step of their own feet counts. Being carried by a boat or a recall is
not walking.

## 7cp. A Built Thing Is Built Of Boards

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:1796` by `spec-stubs.mjs`.

---------------------------------------------------------------------------
A CITIZEN'S STALL
---------------------------------------------------------------------------
Every economic rule in this constitution ends the same way: the only
sensible buyer is another citizen. Quick-stone at twenty when a plate wants
seven. Dragon-bones at five hundred when they are worth six thousand. A
keeper's purse holding twelve hundred against a master smith's thirty-five
million. The world is built to force citizens to trade with each other --
and until now that required both of them awake at the same moment.

A stall a citizen raises sells while they sleep.

STOCK IS ONE-WAY, and that single rule is what keeps it a shop. You may put
things in; the only ways out are a SALE or a SPILL. Never a withdrawal.
Without it a stall in the Wilds is a vault in the Wilds -- mine twelve
stones, walk five tiles, empty the pack, mine twelve more -- and the
six thousand trips out of the Wilds that the whole quick economy rests on
would simply evaporate.

THE PRICE IS NOT THE WORLD'S BUSINESS. There is no cap on the ask. What a
thing is worth between two citizens is the one number in this world that no
rule should touch; a ceiling would be the constitution having an opinion
about a market it exists to make possible.

It never blocks a tile, so no run of stalls can wall anybody in or out.
§7cp: A BUILT THING IS BUILT OF BOARDS.

The stall cost SIXTEEN LOGS and eight ore -- twenty-four slots of a pack of
twenty-eight -- and it still did after the sawpit and planks were added. The
toll at Millbrook takes planks and nothing else in the world does, so the
whole middle of that chain existed for one bridge-keeper.

A log is a tree you dragged. A board is a thing somebody made. Everything
this world BUILDS should be built of the second, and the sawpit is where the
first becomes it.

The arithmetic is deliberate: sixteen logs sawn is THIRTY-TWO planks, so the
stall costs the same wood and MORE WORK -- fell sixteen, walk to a sawpit,
saw sixteen, then build. What it costs less of is CARRYING, because planks
stack and logs do not: twenty-four slots becomes two. That is the right trade
for a thing you build once and stand beside for hours.
§7da: IRON ORE, BECAUSE `ore` CANNOT BE MINED.

The old `rock` seam that yielded `ore` was retired and replaced by `iron-rock`
yielding `iron-ore` -- and the stall's recipe was never moved with it. There
are ZERO rock nodes on the island, so a stall cost eight of a thing no pickaxe
can produce. It survives only as a rare mob drop and a waymark find, which is
not a supply, it is a lottery.

A recipe whose material was retired is a recipe nobody can complete, and it
had been that way since the seam table was rewritten. This is the same fault
as the room list that outlived its town (7bd) and the buildLogs key that
outlived planks (7cp): a table changed, and the things that read it did not.
§6al: twelve slots, the whole pack. ONE DECLARATION EACH, because anything
that reads a constant out of this source reads `const NAME = <digits>;` and
a pair on one line is invisible to it: the handbook could not print what a
stall costs, which is a rule, and said nothing rather than guessing.

## 7cs. The Lists

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3198` by `spec-stubs.mjs`.

§7cs: THE LISTS. What the isle refuses.

A rule that removes something is only interesting where the thing mattered,
and armour and magic only matter where people fight -- so the isle is Wilds
ground, and the three refusals do different work on it:

  NO ARMOUR   makes the accuracy ratio the whole game (6ap put armour in the
              roll, so removing it is removing the roll's other half), and it
              is the first place the bare-blade bonus is worth anything.
  NO MAGIC    means the barrow book is real everywhere EXCEPT the place people
              go to fight, which is a better trade than making it real there.
  NO PRAYER   means always full risk. Prayer's only effect is that your
              dearest priced thing survives your death; on the isle nothing
              does. You brought it, you can lose it.

It is enforced at the QUAY and not on the ground: the boat will not take you
wearing armour. If you cannot bring it you cannot wear it, and that is one
check when you sail rather than a check every interval forever.

## 7ct. And The Boat Is Not An Escape Hatch

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:11797` by `spec-stubs.mjs`.

§7ct: AND THE BOAT IS NOT AN ESCAPE HATCH.

`sail` refused nothing -- not rooted, not branded, not mid-fight -- so
on the Lists it was a keystroke that ended any fight you were losing,
from a tile everybody knows the location of. That is exactly what 2k
forbids the ANCHOR for: "the walk out, the decision whether to keep
going with a full pack, was answered by a keystroke."

A boat is not a recall and it should not become one. It answers to the
same two rules the anchor does, and to a third of its own: a fight you
are in is a fight you are in.

## 7cu. An Isle Is Ground, And Had None

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3275` by `spec-stubs.mjs`.

§7cu: AN ISLE IS GROUND, AND HAD NONE.

This fell through to null on every isle tile, and a window paints null as
SEA -- so Whiting and the Lists were drawn as open water on the chart, an
island you can walk on and cannot see. The shrine isle only ever looked
right because it is small enough to be entirely beach: every tile of it was
caught by the `sand` line above.

Their ground follows what they ARE: Whiting is a salt shore of shingle and
pan, the Lists is bare trodden ground with nothing growing on it, because
nothing on it is allowed to grow.

## 7cv. The Charter

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3221` by `spec-stubs.mjs`.

§7cv: THE CHARTER, and why it is not a chart.

A master explorer already makes CHARTS -- and the engine says of them, "it
opens no doors, nobody travels by it, it is the export of a trade whose whole
product was previously experience." That sentence is worth keeping true, so
the charter is a different thing MADE from one: a chart of a crossing, drawn
up as a licence for a voyage, which is what the word has always meant.

It is spent on the boat to the LISTS and not on the boat to Whiting. Whiting
is work -- salt, and the fish that becomes cargo -- and gating a trade behind
somebody else's skill would put a toll on a living. The Lists is a place you
go to fight, and a fight can afford a price.

What it buys is an economy nobody designed: the master explorer is a citizen
who has done nothing but WALK, peacefully, for a very long time, and he turns
out to be the person who supplies the fighters. Ninety levels of wandering,
sold to people about to lose everything they carry.

## 7cw. A Charter Is Spent Once, And You Are Chartered For Good

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:11778` by `spec-stubs.mjs`.

§7cw: A CHARTER IS SPENT ONCE, AND YOU ARE CHARTERED FOR GOOD.

It was consumed on every crossing out, and DEATH RETURNS YOU TO SPAWN
-- 142 tiles from the Fenmarch quay. So on a duelling isle where the
whole point is fighting repeatedly and losing everything, each death
cost a fresh charter and a walk across the island. That is not risk,
it is FRICTION, and the two are not the same thing: risk makes a
decision interesting, friction makes it tiresome.

Spent once. After that the boat knows you. What the explorer sells is
not a ticket but an INTRODUCTION -- every citizen buys exactly one,
ever, and the market is every citizen who ever decides to fight rather
than every fight anybody has.

(Which is also the honest version of what a charter IS. A licence for a
voyage is a thing you are granted, not a thing you hand over at a gate
each time.)

## 7cx. And A Siphon Has To Beat The Flail It Copies

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3599` by `spec-stubs.mjs`.

§7am: THE SIPHON. A brass tube on a pump, and what comes out of it sticks
and keeps burning.

Fire is the one thing in this world already written to go ROUND armour --
the dragon's breath takes no soak, and the note on it says so in as many
words -- so a weapon that throws fire inherits that and needs no new rule:
`pierces` is the flail's word for it and it is used here unchanged.

Reach TWO, because you do not stand next to something you are setting
alight, and `burns` so it goes on burning after the blow. The cost is the
brimstone: six of it, which is the Crags' scarcest thing and until now was
spent on nothing but endgame plate.

It is not a gonne. A gonne is a bang and a ball and a supply line three
countries long. This is a nasty short-range thing that a citizen can build
once and carry forever, and it answers armour rather than distance.
§7am: and it EATS. A weapon that pierces plate at reach two and costs
nothing to swing is a weapon nobody puts down -- so the siphon burns
brimstone, one measure to every eight blows, and will not light without
it. That gives the Crags' scarcest thing an ongoing buyer instead of a
one-off, and it means a long fight has a bottom to it.

A `spec` of 'now' is the right gambit for a siphon and the wrong one for
a gonne: no flurry, no volley -- one sustained gout, out of rhythm,
when you decide. It costs the arm exactly as the mell's does.
§7cx: AND A SIPHON HAS TO BEAT THE FLAIL IT COPIES.

Measured at hit 3, every 3: 1.34 a tick bare and 1.39 through quick plate --
against a quick-flail, which pierces the same way, at 2.23 and 2.29. The
flail wants no fuel, no earthcraft 62, no attack 60 and no 1450 gold, so the
siphon was strictly dominated by a cheaper weapon that does its trick
better. Nothing about `burns` closes that: a fire is one point every four
intervals for eight, which is two points that cannot land the last blow --
about a twentieth of a tick, invisible next to a gap of nine tenths.

So the cadence goes to two, where every other short arm in the world sits,
and the blow rises to answer the price. It keeps its own shape: the only
weapon that pierces AND burns, and the only one that drinks brimstone.

## 7cy. The Hands That Have Been Here

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:10466` by `spec-stubs.mjs`.

§7cy: THE HANDS THAT HAVE BEEN HERE.

A specialist in this world is unfindable. The rune-crafter was findable
because they STOOD at the altar for hours and you could see them -- but
this world will not have a directory of who is online and where, because
that repeals the walk as surely as a waystone does.

A TRACE, then, and not a tracker. A work remembers the last few citizens
who used it and how long ago, and it tells you when you stand beside it.
It says who works here; it does not say where they are. You still have to
go to the furnace to learn who works the furnace, and you still have to
find them yourself.

WHICH WORKS REMEMBER. The four where something is made -- the anvil, the
furnace, the sawpit and the mill -- and both fires, the furnace and the
watchfire, whenever somebody feeds one or burns it down for charcoal.

The fires were missing, and that was the wrong way round for the whole
purpose of this. A smith who smelted an hour ago tells you nothing you
need to know. Whoever has been feeding the fire tells you whether it will
still be alight when you get there and whether to bring coal, which is
the one thing on this island that genuinely has to be arranged between
people who cannot see each other. `stokedBy` kept the LAST hand only and
the next person to feed it overwrote them, so one name was all anybody
could ever read and it was gone a minute later.

## 7cz. Rubble, Which Did Nothing At All

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5179` by `spec-stubs.mjs`.

§7cz: RUBBLE, WHICH DID NOTHING AT ALL.

Two mentions in the whole engine: the rockfall that yields it and the item
list. You could mine it and it fed nothing, bought nothing, and built
nothing -- a gather with no consequence, which is the only kind of work this
world has that is not work.

And FARMING took nothing from any other skill. Seeds go in, twelve minutes
pass, grain comes out; no tool, no input, no reason to have done anything
else first. It is the most isolated skill on the island.

So the two answer each other. Rubble is broken stone, and broken stone
spread on a plot is what makes ground drain and warm: MARL. Sow with rubble
in the pack and the crop comes on in two thirds the time. It is not a bigger
harvest -- farming's yield is farming's business -- it is the WAIT, which is
the thing a farmer actually spends.

A miner who has never sown now makes something a farmer wants, out of a node
that was previously a way to waste a pickaxe.

## 7d. The Looking Glass

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:5923` by `spec-stubs.mjs`.

================= THE LOOKING GLASS =================

§7d. A citizen's first face is free, at the door. Changing it afterwards
is a walk to the one place on the island you can see yourself.

Two things are wrong with a face you edit in a menu. It costs nothing, so
it means nothing -- and every window wired the verb to its own door, so
the world had no idea the choice existed. Meanwhile Anchor's west gaol room is a
four-by-eight room containing one hearth, and the same is true of most of
the eighty-one buildings on this island: a door, a floor, and no reason.

One glass, in one hall, in the capital. Scarce on purpose: it is a
Schelling point like the seams, and the walk is the whole point of it.

## 7da. Iron Ore, Because

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:1812` by `spec-stubs.mjs`.

---------------------------------------------------------------------------
A CITIZEN'S STALL
---------------------------------------------------------------------------
Every economic rule in this constitution ends the same way: the only
sensible buyer is another citizen. Quick-stone at twenty when a plate wants
seven. Dragon-bones at five hundred when they are worth six thousand. A
keeper's purse holding twelve hundred against a master smith's thirty-five
million. The world is built to force citizens to trade with each other --
and until now that required both of them awake at the same moment.

A stall a citizen raises sells while they sleep.

STOCK IS ONE-WAY, and that single rule is what keeps it a shop. You may put
things in; the only ways out are a SALE or a SPILL. Never a withdrawal.
Without it a stall in the Wilds is a vault in the Wilds -- mine twelve
stones, walk five tiles, empty the pack, mine twelve more -- and the
six thousand trips out of the Wilds that the whole quick economy rests on
would simply evaporate.

THE PRICE IS NOT THE WORLD'S BUSINESS. There is no cap on the ask. What a
thing is worth between two citizens is the one number in this world that no
rule should touch; a ceiling would be the constitution having an opinion
about a market it exists to make possible.

It never blocks a tile, so no run of stalls can wall anybody in or out.
§7cp: A BUILT THING IS BUILT OF BOARDS.

The stall cost SIXTEEN LOGS and eight ore -- twenty-four slots of a pack of
twenty-eight -- and it still did after the sawpit and planks were added. The
toll at Millbrook takes planks and nothing else in the world does, so the
whole middle of that chain existed for one bridge-keeper.

A log is a tree you dragged. A board is a thing somebody made. Everything
this world BUILDS should be built of the second, and the sawpit is where the
first becomes it.

The arithmetic is deliberate: sixteen logs sawn is THIRTY-TWO planks, so the
stall costs the same wood and MORE WORK -- fell sixteen, walk to a sawpit,
saw sixteen, then build. What it costs less of is CARRYING, because planks
stack and logs do not: twenty-four slots becomes two. That is the right trade
for a thing you build once and stand beside for hours.
§7da: IRON ORE, BECAUSE `ore` CANNOT BE MINED.

The old `rock` seam that yielded `ore` was retired and replaced by `iron-rock`
yielding `iron-ore` -- and the stall's recipe was never moved with it. There
are ZERO rock nodes on the island, so a stall cost eight of a thing no pickaxe
can produce. It survives only as a rare mob drop and a waymark find, which is
not a supply, it is a lottery.

A recipe whose material was retired is a recipe nobody can complete, and it
had been that way since the seam table was rewritten. This is the same fault
as the room list that outlived its town (7bd) and the buildLogs key that
outlived planks (7cp): a table changed, and the things that read it did not.
§6al: twelve slots, the whole pack. ONE DECLARATION EACH, because anything
that reads a constant out of this source reads `const NAME = <digits>;` and
a pair on one line is invisible to it: the handbook could not print what a
stall costs, which is a rule, and said nothing rather than guessing.

## 7dc. Coal Burns Longer Than Charcoal, And Is Now Worth Mining

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3297` by `spec-stubs.mjs`.

§7r: one coal buys the furnace this many intervals of heat, and it will not
bank more than the cap -- so a fire cannot be stoked once and left for a
week, and there is a reason for somebody to be standing there.
§7r: one coal buys the furnace this many intervals of heat (§1c: an hour is
3,600 intervals at a second), and it will not bank past the cap -- so a fire cannot
be stoked once and left for a week, and there is a reason for somebody to be
standing there.

TWENTY-SIX, and the first cut said twelve. The watchfire -- this world's
other public fire -- pays TWENTY for a log, and coal is dearer than a log by
every measure the constitution already has: mining 21 against a chop, and
hardness 2. Twelve made the dearer fuel pay less, which meant the fireman
was doing it for the greater good and nobody does a job for the greater good
twice. A stoke may be sent every interval, and a full fire still takes the
coal and still pays for it (the watchfire's own rule, for the same reason),
so the rate is bounded by what a citizen can mine -- which is the honest
bound, and self-limiting.
§7dc: COAL BURNS LONGER THAN CHARCOAL, AND IS NOW WORTH MINING.

Coal was strictly the worse material. It substituted for charcoal as fuel
ONE FOR ONE, and charcoal also had a monopoly on gunpowder -- which is
correct and should stay, because real powder wants charcoal and coal's
sulphur makes a bad one. So a woodcutter at woodcraft 60 could do
everything a coal miner could, plus one thing more, and coal existed to be
the option you took when you could not be bothered.

What coal actually IS, is denser. It burns hotter and longer, which is why
the world went to the trouble of digging it out of the ground instead of
making charcoal forever. So it lasts half again as long in the furnace.

The result is two fuels with two masters. A fire-keeper wants COAL, because
each one buys more hours of fire; a powder-maker wants CHARCOAL, because
nothing else will do. A miner and a woodcutter now supply different people,
instead of one of them supplying everybody.
§1c: rescaled for the second-long interval. A coal was fifteen minutes of
heat and a charcoal ten; the cap was an hour, which is what stops a furnace
being stoked once and left for a week.

## 7dd. And Coal Banks A Watchfire

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5919` by `spec-stubs.mjs`.

§7dd: AND COAL BANKS A WATCHFIRE. Six seams feed ONE furnace, which is why
coal is thirty times oversupplied -- the demand does not grow with the number
of citizens, because there is only ever one fire that wants it.

A WATCHFIRE does grow: they are player-built, two to a citizen, and every one
of them has to be fed or it goes out. Coal banks one the way it banks a
furnace -- three logs' worth from a single lump, because that is what denser
fuel means and it is the same 1.5x the furnace already gives it over
charcoal.

It closes a loop that was half-open: CHARRING NEEDS A LIT WATCHFIRE, and
charcoal is what powder is made of. So a coal miner keeps the fire that makes
the charcoal that somebody else turns into powder. The miner supplies the
burner supplies the gunner, and none of the three can do the others' work.

## 7dg. Smoking, And The Window

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3076` by `spec-stubs.mjs`.

§7dg: SMOKING, AND THE WINDOW.

Longer than a ferment (genesis.brew.ferment is 3000) because smoking is
slower than fermenting and because the rack is the scarcer vessel: there
are four in the world and eight brewpots to a citizen.

Module constants and NOT genesis, deliberately. validateGenesis pins
genesis.brew by an exact key list -- Object.keys(bw).sort().join(',') --
so a `smoke` block there is a constitutional change to a table that has
nothing to do with eels. These are the same shape as ROT_TICKS above.

THE WINDOW IS THE LOAD-BEARING NUMBER. §8a made the inn's pot hold nothing
so that no citizen could sit on it, and four racks world-wide is exactly
the case that rule feared. The answer is not the public-pot trick -- the
scarcity here IS the design -- it is a clock on BOTH ends: a rack finishes,
stays collectable for a window, and then the catch is over-smoked and the
rack clears itself. The longest anyone can hold a rack is bounded, it
costs them the eel, and it resolves with nobody intervening.

It also turns a rack into an APPOINTMENT. You have to come back, and being
late is a real loss -- which is the one thing a world with no clock of its
own has been short of.

## 7dh. A Lane Ends At A Village

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:1783` by `spec-stubs.mjs`.

§7dh: A LANE ENDS AT A VILLAGE. IT DOES NOT GO THROUGH THE KITCHEN.

A road reserves its tile before any plan is laid, and layPlan silently
skips a reserved tile -- so a road crossing a drawing does not knock a wall
down, it deletes whatever the drawing put there and says nothing. Measured
on the first honest founding: the road from Fenmarch ran through the Eel
Sheds and took the fourth rack with it. Three racks in the world, four in
the drawing, and no warning anywhere.

A town does not meet this. Its outer work is '%', and layPlan's gate rule
lets a palisade yield to a road wherever the traffic really arrives. A
village has no palisade -- it is four cottages and a well, drawn in '#',
and a house's wall holds: "a road clipping the corner of somebody's
kitchen is not a doorway, it is a hole."

THE FIX CANNOT BE AT SEAT TIME. A village is a road's ENDPOINT, so a seat
that tested onRoad would ask for the roads that are waiting for the seat.
(It does, loudly: stack overflow on the first attempt.)

So the road aims at the village's DOOR instead of its middle: the tile just
outside the drawing, on the side the traffic is coming from. The lane still
arrives -- that is the whole point of siting these on roads people already
walk -- and the village street takes over from there, which is exactly what
happens when you walk into a village.

Pure arithmetic on seats that already exist, so no cycle and no hash draw.

A village with a hedge round it has gates, and the road goes to one of them:
Woodwardstead is open to the north, which is the shore, and to the south.
Aimed at its west side the road stopped against the hedge and broke the
corner getting there.

## 7di. The Scene Nouns

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:9643` by `spec-stubs.mjs`.

§7di: THE SCENE NOUNS (worldgen-scenes-v7).

The island had fifty-seven kinds and two thousand of them standing about,
one at a time, spread by a hash. It was never short of nouns; it was short
of SENTENCES. A stump alone is texture. A stump, a second stump, a
chopping-block and a cold charcoal-ring within four tiles is somebody’s
afternoon, and the difference between those two things is the whole of
what makes a world look authored rather than generated.

These are the words the scenes needed and the fifty-seven could not say.
Most of them are LABOUR CAUGHT IN THE MIDDLE -- a scaffold, wood-chips, a
wheel-rut, an unfired shot-hole -- because a trace of work implies a
person who is not on the map, and that implication is most of what makes
a country feel lived in.

Cheap, and safe, for the reason §7o gives: no verb in this constitution
reaches a landmark. It cannot be worked, fought, lit or consumed. A kind
adds texture to the world without adding a rule to the world.

## 7dj. Gravable

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:9693` by `spec-stubs.mjs`.

§7dj: and four that exist only because the obvious word already has a job.
A stone-heap is not a cairn, a way-post is not a milestone, a slag-lump is
not a glass-stone and a hay-wain is not a cart -- each of those four is
reachable by a verb (the first three are GRAVABLE, the fourth is a node
type a hauler drops on death with a shelf anybody may unload). Scenery is
cosmetic and nothing else, so scenery gets its own words.

## 7dk. The Records

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:14220` by `spec-stubs.mjs`.

§7dk: THE RECORDS -- the one prize on this island that never runs out.

A FIRST IS SPENT THE DAY IT IS WON. There are thirty-eight of them and the
founding cohort will have every one inside a year; a citizen who arrives in
year ten walks into a world where every permanent mark has been taken. That
is the shape of a world that can only ever be finished.

A RECORD CANNOT BE SPENT. Somebody always walks it faster, and the board is
as alive in year twenty as on the first day -- at no cost in content, in a
world that has frozen its content on purpose.

AND THIS WORLD CAN PROVE ONE. Deterministic ticks, no wall clock, signed
inputs, a certified history: "fastest from fifty to a hundred in fishing,
in intervals" is a VERIFIABLE fact here in a way it is in no other game ever
made. Every other leaderboard in the world is a claim its operator asks you
to believe. This one is arithmetic anybody can redo.

It also repairs something. `master:<skill>` fires only on CROSSING a
hundred, so a citizen imported at a hundred arrives above the line, never
crosses it, and in any refounded world containing a master that first is
permanently unwinnable. A record is per-world, measured from a floor a
crossing citizen is already above -- so `began` must NOT ride in
GENESIS.imported, exactly as `firsts` does not. A clock that started in a
world which no longer exists is not a clock.

BOUNDED, and that is not negotiable. Three per board, NINE trades, two
boards each: fifty-four entries, fixed for ever, however many citizens ever
live here. (This said eighteen skills and a hundred and eight entries,
written when it was true and never touched again after §5m merged them --
the same fault as §6cg's 'all sixteen'. The CODE was always right; it
counts SKILLS.) §5's whole argument is that state which grows with
participation eventually stops the world -- "not because anyone was playing
but because everyone once did". Three is also the naming stone's number,
and for the same reason: a monument that keeps no history is only an
advertisement.

TWO BOARDS, because supplied and unaided are different disciplines and one
board that mixes them measures neither. Neither is the cheat. Being supplied
is what an island with an economy is FOR.

## 7dl. The Cleat Is Gone, And Why

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:663` by `spec-stubs.mjs`.

§7dl: THE CLEAT IS GONE, AND WHY -- the note stays so nobody rebuilds it.

A third gap in the ridge, three rows wide, passable only with a light pack.
It worked, it was tested, and it was WRONG, for a reason no tuning of the
threshold could reach.

THE SOUTH PASS'S WHOLE JOB IS TO BE THE SECOND WAY THROUGH. Forty-one
rockfalls, weeks of collective digging, and the country changes because
people worked at it. A cleat hands a second crossing to most travellers most
of the time, free, from the first interval -- so the citizens digging at the
Pass are working for weeks to unlock something the map already gave away.
And the North Pass being ALONE is a forcing function: everyone funnels there,
which is where they meet. A third gap thins that out.

Ask what would make it not simply the better option, and the answer is
nothing: for a light traveller it is shorter and free, always.

THE RULE THIS TAUGHT, which is worth more than the gate was:

  AN ENCUMBRANCE GATE SHOULD GATE A PLACE, NOT A CROSSING.

A crossing always has an alternative to be measured against, so a
conditional one is either better than the alternative (and undermines the
work that made it) or worse (and nobody walks it). There is no third result.
A place has no alternative. You are in or you are not, the gate competes
with nothing, and "you may carry eight slots in and eight out" becomes a
property worth having rather than a restriction worth resenting: whatever is
inside must be worth a light trip, and nobody empties it in one visit.

The MECHANISM was right and stays -- `crossing` in the registry below, and
crossingBlocked in the engine. It never assumed a ridge. Only the content
came out.

## 7dm. The High-water Mark

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:19074` by `spec-stubs.mjs`.

§7dm: THE HIGH-WATER MARK -- the hardest rung this citizen has ever
worked in this skill.

Two years and 532,000 shrimp for a ninety-nine caught on the small net
alone. Somebody did that, and a company's data team had to be asked to
go through their logs and confirm it. THIS WORLD CAN SETTLE IT IN ONE
COMPARISON, for ever, and it costs one small integer.

Half of what the genre argues about is already free here: a citizen
who has never fought reads zero prowess, one who has never cast reads
zero sorcery, and one who worked the shore and nothing else reads
nine numbers of which eight are zero. Every "pure" is a DERIVED fact
of state that anybody can check.

What is NOT visible in a skill number is METHOD -- only the small net,
only the shallow seam -- and this is the whole of what method costs. It
is monotonic, so it cannot be washed off, and it needs no history at
all, which matters because a node DISCARDS its inputs the interval it
executes them. Nothing not written down here can ever be asked later.

FACTS, NOT ACHIEVEMENTS. There is no table of blessed challenges and
there must not be: nobody designed "only small net", a player invented
it, and a challenge the world has already named and rewarded is not
self-imposed any more -- it is a quest. The world records dumb
monotonic facts and leaves the inventing to citizens.

## 7dn. The Squeeze

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:2666` by `spec-stubs.mjs`.

§7dn: THE SQUEEZE -- the mouth of the Chalk Barrow, and the one piece of
ground on Tallyholm that asks a question before it lets somebody through.

A GATE ON A PLACE, NOT ON A CROSSING, and that distinction cost a whole
build to learn. The first version of this was a third gap in the ridge
passable with a light pack, and it was wrong in a way no threshold could
reach: a crossing always has an alternative to be measured against, so a
conditional one either beats the alternative -- and quietly undoes the weeks
of digging that opened the South Pass -- or is never walked. There is no
third result.

A place has no alternative. You are in or you are not, the gate competes
with nothing, and the restriction turns into a PROPERTY worth having: eight
slots in, eight slots out, so whatever is down there has to be worth a light
trip and nobody empties it in one visit. It is also, precisely, why the
barrow has not already been stripped -- which the drawing has claimed since
v4 without anything making it true.

It gates nothing anybody needs. Not a road, not a seam, not a way home:
§14a's rule holds trivially, because there is nothing on the far side except
the barrow itself.
THREE, NOT EIGHT.

Eight slots was a haulier's limit and it left the barrow a place you visited
with a shopping bag. Three is a decision: you go in carrying almost nothing,
and what you carry out has to be worth the walk back. That is only worth
asking BECAUSE there is now something in there to choose between -- a gate on
an empty room is a rule about nothing.

It also means nobody clears the barrow in one visit, which is the property
the drawing has claimed since v4 without anything making it true.
§7dq: AND THE SMOTHER'S MOUTH ASKS FOR FIRE.

The second use of the crossing predicate, and the second gate on a PLACE
rather than a crossing. It goes nowhere: a citizen refused here has lost a
visit, never a way home, so §14a holds as trivially as it does at the barrow.

Something BURNING, which is a thing anybody may bring at any level and
nobody carries by accident -- a great sword, a great crossbow, the fire-
siphon fed on brimstone. Not a level and not a tier: gating on great weapons
would lock the cave behind gear, where this locks it behind forethought.

## 7do. A Hoard

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:691` by `spec-stubs.mjs`.

§7do: A HOARD. Grave goods, in a barrow, behind a squeeze.

Not a cart: a cart's `unload` takes the DEAREST thing automatically,
because whoever stops at a dead hauler's shelf would reach for the plate
before the ore and a script would do it anyway. A hoard is the opposite --
the whole of it is that a citizen CHOOSES, having got in with three slots.

Not a stall either: nothing is bought here and there is no keeper. It is a
hole in the ground with things in it that somebody was buried with.

## 7dp. Four Masks, And A Citizen Takes One

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:6162` by `spec-stubs.mjs`.

§7dn: RUIN IN A SHAPE. Four glyphs, and between them a citizen can
read what a building USED TO BE.

A rubble field says nothing. One wall standing to full height with a
window still in it says "chapel", and a stump of tower beside it says
how it ended. The Wilderness shot this island keeps being measured
against does exactly that: the ruin is legible because it is BROKEN IN
A SHAPE rather than merely broken.

'j' is the one that does the work. A wall you can see over and step
across is what lets a drawing be a FLOOR PLAN a citizen walks through
rather than a fenced-off silhouette they walk around. A ruin you
cannot enter is scenery; a ruin whose rooms you can pace is a place.
§7do: the grave goods. Eight kinds at most and one of each -- a hoard
is what somebody was buried WITH, not a shop, and the whole design is
that a citizen who got in with three slots has to choose.
Four kinds, and a citizen with three slots takes three of them. The
helm is the prize; the graver is the useful thing; the holy water is
the thing you want if you are going on to the Moorgrave; the bones are
what was actually buried here, and prayer is what they are for.
§7dp: FOUR MASKS, AND A CITIZEN TAKES ONE.

The gold helm that was here took a hundred hours at an anvil, which
made the barrow a shortcut past somebody else's work. These are worth
nothing at all: they soak nothing, sell for nothing, and do nothing
but say where their wearer has been and which of the four they chose.

Four kinds and one take, so the choice is the whole of it -- and it is
made in the dark, three slots deep, past the knight.

## 7dp-ii. A Thing With A Weapon's Stats Can Be Held, Without Anybody

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5594` by `spec-stubs.mjs`.

§6ad:  is listed here BY NAME because it is no longer in
RECIPES -- it is fletched, not forged. EQUIPPABLE was built from the recipe
keys plus the four things nobody makes, so moving a weapon between crafts
silently made it unwieldable.
§7dp-ii: A THING WITH A WEAPON'S STATS CAN BE HELD, WITHOUT ANYBODY
REMEMBERING TO SAY SO.

This was every forge recipe plus a list somebody keeps by hand, and the
hand list is for the things a smith does NOT make. Two weapons are made by
nobody: the SPADE, which is bought, and the HOLLOW BOW, which falls off a
skeleton knight. Neither was ever added, so both had a full set of weapon
stats, a level to hold them, a price, and no way to be picked up: the
window offered no wield because the engine would have refused one.

`WEAPONS` is the table that decides what a thing does in a hand. Deriving
from it means a weapon is wieldable BY BEING A WEAPON, and the hand list
goes back to its real job, which is the worn things that are not weapons.

## 7dq. And The Smother's Mouth Asks For Fire

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:2697` by `spec-stubs.mjs`.

§7dn: THE SQUEEZE -- the mouth of the Chalk Barrow, and the one piece of
ground on Tallyholm that asks a question before it lets somebody through.

A GATE ON A PLACE, NOT ON A CROSSING, and that distinction cost a whole
build to learn. The first version of this was a third gap in the ridge
passable with a light pack, and it was wrong in a way no threshold could
reach: a crossing always has an alternative to be measured against, so a
conditional one either beats the alternative -- and quietly undoes the weeks
of digging that opened the South Pass -- or is never walked. There is no
third result.

A place has no alternative. You are in or you are not, the gate competes
with nothing, and the restriction turns into a PROPERTY worth having: eight
slots in, eight slots out, so whatever is down there has to be worth a light
trip and nobody empties it in one visit. It is also, precisely, why the
barrow has not already been stripped -- which the drawing has claimed since
v4 without anything making it true.

It gates nothing anybody needs. Not a road, not a seam, not a way home:
§14a's rule holds trivially, because there is nothing on the far side except
the barrow itself.
THREE, NOT EIGHT.

Eight slots was a haulier's limit and it left the barrow a place you visited
with a shopping bag. Three is a decision: you go in carrying almost nothing,
and what you carry out has to be worth the walk back. That is only worth
asking BECAUSE there is now something in there to choose between -- a gate on
an empty room is a rule about nothing.

It also means nobody clears the barrow in one visit, which is the property
the drawing has claimed since v4 without anything making it true.
§7dq: AND THE SMOTHER'S MOUTH ASKS FOR FIRE.

The second use of the crossing predicate, and the second gate on a PLACE
rather than a crossing. It goes nowhere: a citizen refused here has lost a
visit, never a way home, so §14a holds as trivially as it does at the barrow.

Something BURNING, which is a thing anybody may bring at any level and
nobody carries by accident -- a great sword, a great crossbow, the fire-
siphon fed on brimstone. Not a level and not a tier: gating on great weapons
would lock the cave behind gear, where this locks it behind forethought.

## 7dq-ii. A Place May Name Its Own Ground, And The Smother Has To

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3025` by `spec-stubs.mjs`.

§7dq-ii: A PLACE MAY NAME ITS OWN GROUND, AND THE SMOTHER HAS TO.

`floors` was the only thing a place could say about what is underfoot, and it
says one of two things: a roofed room lays `floor`, and anything else lets
the country show through. That is right for the Nine Stones and the Boneyard,
which are ruins with the moor in them.

It is wrong for a cave. The Smother has rock over it, not sky, and with
`floors: false` every tile in it answered `crags` exactly like the fellside
outside the mouth -- so no window could tell it was underground, and the
whole place is written around being dark. Its own note says the mouth needs
no marker because "the dark either side of it is the marker", and there was
no dark: the window drew a cave as a patch of hillside with eight creatures
standing on it, in daylight, taking no damage from anything, with nothing
said about why.

So a place may name a ground, and naming one is the whole of it: the bridge
already forwards whatever this function returns, `cave` has been in the
window's tile list since it was written, and a surface the window knows is a
surface it can light differently.

## 7dq-iii. And A Window Has To Know

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7389` by `spec-stubs.mjs`.

§7dq-iii: AND A WINDOW HAS TO KNOW, so there is one definition and not two.

`lit` decides whether the Smother's mouth lets a citizen through, and until
now it existed only inside `crossingView` -- computed for the terrain
predicate, used once, thrown away. A window needs the same answer for a
different reason: the cave is dark, the light a citizen carries is what they
see by, and a torch BURNS DOWN, so the thing is a clock and not a state.

A window that worked it out for itself would be reimplementing the rule: the
weapon table's `burns`, the siphon's fuel, fire-arrows counting as a light,
and the torch's timer. Four things, in a client, drifting. This is the same
argument the terrain makes and it gets the same answer: ask, do not copy.

## 7dq-iv. The Tiles That Are Dark

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:2724` by `spec-stubs.mjs`.

§7dq-iv: THE TILES THAT ARE DARK, as data for a window to draw by.

The engine says, in its own margin beside `carriesLight`, that "the cave is
dark, the light a citizen carries is what they see by". The world had never
said WHICH tiles that is: the only place light decided anything was one
tile, the Smother's mouth, which refuses anybody not lit. So the rule was
real and the dark was not drawn anywhere.

This is the dark: the Smother's interior, every reserved tile inside its
closing wall, with the mouth itself left light because it is the threshold
you stand on to be refused.

LIKE `elevGrid`, IT CHANGES NO TILE'S WALKABILITY and enters no geography
hash. It is a list of coordinates a window may draw by, and the question of
what a citizen may DO in the dark stays with the engine.

## 7dr. A Cave-mouth Inside A Cave Is A Door In The Middle Of A Room

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-places-v7.mjs:365` by `spec-stubs.mjs`.

§7dr: A CAVE-MOUTH INSIDE A CAVE IS A DOOR IN THE MIDDLE OF A ROOM.
The first draft put one at the centre, which said nothing except that
whoever drew it had not pictured standing in the place. You are already
in the cave. The mouth is the gap at the bottom and needs no marker: the
dark either side of it is the marker.

AND IT HAD TO GET BIGGER. A fire deep inside is only a checkpoint if
there is a depth for it to be at the bottom of -- a hearth eight tiles
from daylight is a hearth beside the door. So: a mouth, an upper
chamber, a throat one tile wide, and a lower hall with the fire in it.
A citizen with a guttering torch has to decide whether to press on to
the fire or turn round, and that decision is the whole cave.

Solid rock throughout, one gap, exactly as the barrow had to be: '~' is
nothing and the country shows through, so a ring of corners is not a
ring.

## 7ds. And Near The Door, Where There Is One

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:6257` by `spec-stubs.mjs`.

a board at the near edge, because a place with no name is scenery

§7ds: AND NEAR THE DOOR, WHERE THERE IS ONE. The four candidates below
are the four sides in a fixed order, which is right for a ring of
stones and wrong for anything a citizen walks INTO: the Smother's
board fell through to the far side and stood eighteen tiles away at
the deep end, where nobody approaching the mouth would ever read it.

So a drawing with a gap in its closing wall gets its board beside that
gap first. A warning nobody passes is not a warning.

## 7dt. A Torch Is A Log And Nothing Else

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:12614` by `spec-stubs.mjs`.

§6ad: THE HEARTWOOD BOW IS FLETCHED, NOT FORGED.

It was in RECIPES with a `fletching: 90` gate, which made it a bow
you MAKE AT AN ANVIL while shaping heartwood by hand still gave a
beginner's wooden bow. The one crafted bow in the world, forged. Its
whole point is that woodcraft finally has a summit, so it belongs at
the bench with the rest of the bowyer's work.
§7dt: A TORCH IS A LOG AND NOTHING ELSE.

Deliberately the cheapest thing anybody makes: no level, no second
ingredient, no bench. The whole reason the torch exists is that the
Smother was gated on gear at level sixty and should have been gated on
forethought -- so the answer has to be something a citizen on their
first afternoon can carry, or it is the same fault wearing a different
hat. One log, one torch, and the cost is that it burns out.

## 7du. The Drowned Bell

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:814` by `spec-stubs.mjs`.

§7du: THE DROWNED BELL, and the one raising on this island that CANNOT be
done alone.

Every other collective work here is many hands OVER TIME: the South Pass
is 41 rockfalls and six strikes an hour however many citizens swing, the
spanwork is a pool of planks, a watchfire is fed. Each of them is finishable
by one determined person given enough weeks, and so each of them is really
a long errand that several people may share.

This is many hands IN ONE INTERVAL. Three citizens must haul on the same
tick or the water takes it back, and no amount of patience substitutes.
It is the only thing in the constitution that requires a citizen to have
found two others and agreed a moment with them -- which is a different
social shape from anything else on the island, and the reason to build it.

Once in the world's life. When it comes up it is a BELL: a thing that
rings, that everybody hears, that nobody can un-ring, and that carries the
names of whoever was on the rope.

## 7du-ii. Merewick's Bell Is Not The Drowned Bell

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:8622` by `spec-stubs.mjs`.

§7du-ii: MEREWICK'S BELL IS NOT THE DROWNED BELL.

There were two. The one at the centre of this ruin was scenery
carrying the name and the line "on some mornings, the mud still
rings" -- which is exactly the false promise §7du was written to end,
when it took the OTHER drowned bell out of the landmarks and made it
a `bellwork` you can actually haul out of the water. A citizen who
finds this one will reasonably put their hands on it, and there is
nothing here to pull.

So the name belongs to the bell that can be raised, and Merewick
keeps its centre: a boat turned over in what was the square, which is
what a drowned village leaves and promises nothing at all.

## 7dv. The Tide

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3538` by `spec-stubs.mjs`.

§7dv: THE TIDE. One window, computed from the interval count, the same for
everyone, and it is the whole of the feature.

THERE WERE THREE AND TWO OF THEM DID NOTHING. A six-minute window twenty
times a day, a fifteen-minute one five times, and this one. They were
chosen when the tide GATED SPEECH at range, and the case for three was a
coverage argument: the far channel stood open 16.7% of all intervals, an
hour at the world caught a window 94% of the time, and the longest stretch
with everything shut was sixty-six minutes. Every one of those numbers was
about whether a citizen could be HEARD.

§7dx repealed that gate, because a world that already allows ninety
minutes a day was making two scarcities out of one and the second only
stopped people talking. The coverage argument went with it and nobody
noticed, so the two short tides stayed: computed every interval, validated
by the constitution, printed in the handbook as "tide 1" and "tide 2", and
read by nothing. The announcement has only ever looked at the longest.

WITH NO GATE, COVERAGE IS THE WRONG QUESTION. You do not need to be inside
a tide. You need to be able to say "at the deep tide" to a stranger and
have them know when that is, and three of them makes that sentence
ambiguous rather than more available. One unmistakable time is the feature;
the rest was answering a question that is no longer asked.

WHY THESE TWO NUMBERS AND NOT PRETTIER ONES. The tide turns every 43801
seconds, so two turns take 87602 -- twelve hundred and two seconds, twenty
minutes, longer than a day. The window therefore slips twenty minutes
later every day and goes right round the twelve-hour cycle in thirty-six.
43200 would be exactly twice a day for ever, so whoever drew four in the
morning would keep four in the morning for life, which is the unfairness
of a raid schedule arriving without anybody choosing it.

(The old note here said `86400 mod P` was the drift. It is not: for this
period that leaves 42599 seconds and means nothing. The rule of thumb was
written for the two short tides, which turn many times a day, and it was
carried onto the long one where it does not hold.)

Thirty minutes open is long enough to arrive late and still find people.

THE SCHEMA STILL ALLOWS EIGHT. A later founding may want more, and the
burden is on that founding to say what they are for; this world ships one
because one is what it uses.

## 7dw. Closing Time

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7023` by `spec-stubs.mjs`.

§7dw: CLOSING TIME.

A ceiling on how much of the world one citizen may stand in any rolling
window. Not a day: a DAY would need a wall clock, and every midnight anybody
could pick is dinnertime for somebody else. A rolling window has no calendar,
no reset to race toward, and nothing to hoard or waste -- it refills
continuously, which removes the whole "use it or lose it" pressure that makes
a daily allowance itself a retention hook.

It counts PRESENCE, not stint time. A ceiling that only counted sworn
intervals would be escaped by never swearing, and a citizen could stand the
world forever so long as they stayed unreachable. The promise and the
ceiling measure the same thing for the same reason.

It is enforced the way every other rule here is enforced: every node
computes it from state it already holds, and no owner is involved. A second
keypair is not a way around it, it is the price of it -- skills, standing, a
calling sworn at thirty that cannot be put down, kept names, and vaults that
have a location. A limit you must pay that much to leave is a limit.

The ledger is BINNED rather than exact. `bins` counts of `window / bins.length`
intervals each, advanced and zeroed as the count moves. The window is
therefore accurate to within one bin, which is the right trade: an exact
rolling sum would want a stamp per sample and hundreds of integers per
citizen in a state that has to hash.

## 7dw-ii. The Ledger Keeps Its Own Clock Now, Separate From The Promise

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:9127` by `spec-stubs.mjs`.

§7dw-ii: THE LEDGER KEEPS ITS OWN CLOCK NOW, SEPARATE FROM THE PROMISE.

Both ran on `stint.sample`, and only one of them wanted to. The stint is
sampled coarsely on purpose -- "a promise measured to the interval
invites the citizen to watch a clock" -- and the ledger inherited that
without the argument applying to it. A sample charges a citizen for the
WHOLE block it finds them in, so at five minutes a two-minute visit to
look at your crops cost five, and a citizen could lose most of an
allowance to a handful of short visits.

Finer is strictly fairer here, and it cannot be gamed in the other
direction either: the presence lookback equals the sample period, so
there is no quiet gap between blocks to act inside.

IT IS NOT EXACT, AND THE IMPRECISION ROUNDS AGAINST THE CITIZEN. The
lookback is inclusive, so a burst landing on a sample boundary is caught
by that sample and by the next one and costs TWO blocks rather than one.
Measured, not reasoned: one step costs 10 of a 10-interval sample when
it falls mid-block and 20 when it falls on the edge. Left alone, because
the lookback is shared with the promise and tightening it there would
quietly shorten every stint; the honest fix for the cost was to make the
block small, which is this. At five minutes the rough edge was worth up
to ten minutes of somebody's day; at one it is worth two.

## 7dw-iii. Attendance Pay Requires Somebody To Be Attending

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:14971` by `spec-stubs.mjs`.

§7dw-iii: ATTENDANCE PAY REQUIRES SOMEBODY TO BE ATTENDING.

This is the second time this rule has had to learn the same lesson. It
once paid a firekeeper every interval their beacon burned, "anywhere in
the world, asleep, in another country -- twelve thousand experience a
cycle for having once lit something", and the fix was to require them to
be NEXT TO IT. That fixed the place and left the person: a body stays
standing where it stood after the window is closed, so a citizen could
feed the furnace, step one tile, shut the client and go to bed earning an
experience an interval for the hour the fire holds -- and the ceiling
never charged them for it, because the ceiling counts inputs and there
were none.

So it is the world's own measure of presence, the one the promise uses: an
input within the last sample, or an action still running, which is what
keeps somebody watching a pickaxe from having to jog the keys. A citizen
who has done nothing at all for five minutes is indistinguishable from
one who walked away, and the engine says so itself: "a world cannot see
somebody walk away from a keyboard. What it can see is that no input
arrived."

AND NOT THE STOOD DOWN. They have spent their day; the world has stopped
transacting with them, and paying them to stand beside a fire would be
the ceiling's one hole.

## 7dx. A Voice Is Not A Licence Any More

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:7087` by `spec-stubs.mjs`.

§7dx: A VOICE IS NOT A LICENCE ANY MORE.

This required a tide up AND an open stint, on the amateur-radio analogy:
receiving unrestricted, transmitting licensed. The analogy was good and
the rule was wrong, and closing time is what made it wrong.

When a session was unbounded, gating the far channel MANUFACTURED a
scarcity that did not otherwise exist. Now presence itself is scarce --
ninety minutes in any rolling day -- and the two scarcities multiplied.
The far channel stands open about a sixth of all intervals, so a citizen
spending their whole allowance could be heard across the island for
roughly fifteen minutes of it. That is not a bounded conversation. That is
mostly not being able to talk, inside a window that was already short.

And it taxed the wrong thing. The ceiling bounds HOW LONG YOU ARE HERE,
which is the boundary this world wanted. The tide bounded WHETHER YOU
COULD BE HEARD WHILE HERE, which adds no shape and only frustration --
and typing to people while the world goes on around you is most of what
there is to do here.

## 7dy. The Grove

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5131` by `spec-stubs.mjs`.

§7dy: THE GROVE. A ring of empty plots around each of the two stands worth
tending, and a tree takes two days to come on. Days rather than minutes
because a grove is meant to be an INVESTMENT and not a rotation -- and it
costs nobody any of their ninety minutes, since growth runs off the interval
count and asks for no presence at all.
§7dy: SIX HOURS, not two days, and the experience is the reason.

Two days made a grove an ornament: a farmer could not use it, so the only
citizens planting would be ones doing it as a favour, and public goods that
need favours do not get built. At six hours a farmer sows in the morning,
comes back in the evening, fells and sows again -- and because the ninety
minutes may be split however a citizen likes, two short visits a day is a
perfectly ordinary way to live here.

The experience is the crop rate, exactly. A row of grain is forty for seven
hundred and twenty intervals; a tree is six hours of the same arithmetic, so
it pays 1200 and not a point more. This is NOT a faster method. It is a
LOWER-ATTENTION one -- the same wage for waiting instead of clicking -- and
under a presence ceiling that is worth having without being worth
abandoning the fields for.

What stops it dominating is that there are SIXTEEN plots in the world. The
whole island's grove throughput is capped at a number you can count, and
the ring being empty when you arrive is a race that puts people at the
stands -- which is what the stands were placed for.

## 7dz. The Eels Belong To Whoever Pulls Them Out

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17088` by `spec-stubs.mjs`.

§7dz: THE EELS BELONG TO WHOEVER PULLS THEM OUT. THE SKILL BELONGS
TO WHOEVER WOVE THE TRAP AND CHOSE THE RUN.

Anybody may lift a buck -- §13h said working an eel spot is
"emptying somebody's trap" and meant it. But paying the lifter the
experience made robbing the fen strictly better than working it:
one action for a full catch against one action, one log and half an
hour of waiting. That is a parasite, and the easiest thing in this
world to script.

So a thief gets supper and no progress. The experience is not
transferred to the setter either -- it is simply gone. Paying an
absent citizen would mean levels arriving while nobody is playing,
and this world does not pay anybody for not being here.

## 7e. One Thing You Can Only Do There

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:4919` by `spec-stubs.mjs`.

================= ONE THING YOU CAN ONLY DO THERE =================

§7e. Thirty-nine of this island's eighty-one buildings hold nothing but a
bed, a hearth and a table -- a door, a floor, and no reason to open it.
The answer is not to furnish them. It is to give a FEW of them the only
place in the world where something can be done, the way the looking glass
has the only face-changing in Tallyholm.

Scarce on purpose. Eight brewhouses would be wallpaper for exactly the
reason nine shrines were.

## 7ea. The Dragon's Isle

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:316` by `spec-stubs.mjs`.

§7ea: THE DRAGON'S ISLE, and it is a different KIND of place from the
three above.

Whiting is twelve by eight and the Lists nine by six -- rocks you cross
in under a minute, visited inside an evening spent mostly elsewhere.
This is thirty by twenty-two: about eight times Whiting's area, and it
is meant to BE the evening rather than an errand inside one.

AND IT IS IN THE WILDS. That is not a detail, it is the whole design.
The dragon cannot be killed alone, so it wants a party -- and a party
that assembled in a place where anybody may hunt anybody is a party you
had to TRUST. Put the isle in safe water and the fight becomes a raid
with a boat ride, which is the one thing it must never be.

It sits at 34,30: open sea inside the Wilds rectangle, a hundred and
sixty tiles west of the Norwick frontier. `inWilds` already covers it --
no rule changes, because the sea west of the line was always the Wilds.

The APPROACH is the content. You cross the frontier at Norwick and walk
west through open hunting ground to reach the quay, and you may simply
not arrive. Everything after that is a fight you chose to have with
people who could have taken it from you on the way.

Closing time is why it is thirty by twenty-two rather than another
twelve-by-eight rock. Ninety minutes is the whole allowance and the walk
spends a real share of it, so the destination has to hold the rest of
the evening or nobody makes the trip twice.

## 7ea-ii. And The Isle Is Swept Last

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:9646` by `spec-stubs.mjs`.

§7dy: THE RINGS GO LAST. Placed mid-build they encircled where the
ironbark stood at the time, and a later pass moved the stand seventy-five
tiles -- leaving eight plots in an empty field. A ring must be drawn round
the trees' FINAL position, so it is drawn when nothing will move again.
§7ea-ii: AND THE ISLE IS SWEPT LAST.

General scatter passes do not know this isle exists, and they left a
campfire and two keepers on it -- a fire to warm yourself at and two
people who would trade with you, on the one shore in the world where
nobody is bound to keep faith with you. Absence is doing the work here,
so the absence has to be enforced after everything else has finished
placing things, or a later pass quietly makes the place habitable again.

## 7eb. An Isle Has A Shore

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:346` by `spec-stubs.mjs`.

§7eb: AN ISLE HAS A SHORE, not a circumference.

This was `dx*dx + dy*dy < 1` and nothing else, so every isle in the world
was a flawless ellipse. It reads as exactly what it is -- a formula rather
than a place -- and it is the more obvious the smaller the isle, because a
nine-by-six rock is entirely outline.

THE MAINLAND ALREADY SOLVED THIS. `coastR` gives the big island its shape by
taking a base radius and adding two `meander` harmonics keyed on the bearing,
and `meander` is hash-based with a smoothstep between whole numbers: exact
arithmetic, no `Math.sin` in it. `angleOf` is trig-free for the same reason.
Geography is hashed into the founding, and two nodes whose trigonometry
disagrees in the last place would build two different worlds.

THAT IS TRUE OF THE COAST AND IT IS NOT TRUE OF THIS FILE. `inlandSet` draws
every mere, tarn and pool with `Math.sin` and `Math.atan2`, and the roughly
fifty places that seat a prop or scatter a cluster use `Math.cos`, `Math.sin`
and `Math.hypot`. The sentence that used to stand here said "no `Math.sin`
anywhere", which was never true of anything but `coastR` and `meander`.

MEASURED, BECAUSE THE CLAIM IS CHECKABLE AND WAS NOT BEING CHECKED. V8 and
JavaScriptCore, the two engines this project ships on, do return different
doubles for these calls: hash a hundred and forty thousand of them and the
two engines disagree. What saves the fifty is that none of them keeps the
double. Every one rounds to a tile, which is half a unit of cushion, or
compares two distances between tiles, which is integers underneath.

THE ONE THAT KEPT IT WAS THE LAKE SHORELINE. `inlandSet` drew every mere and
pool with five sine harmonics and asked `d < rAt(atan2(dy, dx), x, y)`: two
doubles compared raw, deciding water. It had eleven orders of margin and
would never have said so if it had not. It is `meander` and `angleOf` now,
like everything else that decides where the ground stops.

So the two engines build a byte-identical island: all 458,752 tiles, every
settlement, every road. `test/engines.test.mjs` runs both and compares, and
`worldgen-exact.mjs` holds every call in these files to the three cases §2s
allows.

So an isle gets the same treatment as the island it sits beside, at a
smaller scale: one coarse harmonic for the headlands and one fine for the
bites out of them.

AND THE WOBBLE ONLY EVER ADDS. Every tile that was land stays land, which is
not an aesthetic choice: the shrine, the tally-half, the Lists and both
ferry quays are seated by `islesOf` coordinates, and an inward wobble could
drop any of them into the sea and strand a landmark nobody can reach.

## 7ec. The Road Takes Its Country's Colour, And The Shore Is A Shore

> **DERIVED, NOT YET RATIFIED.** Drafted from `terrain-mirror.mjs:2167` by `spec-stubs.mjs`.

§7ec: THE ROAD TAKES ITS COUNTRY'S COLOUR, AND THE SHORE IS A SHORE.

This path answered `trail` for every road on the island and gave the
shores nothing at all, while the world lays chalk through the Downs, peat
across the Moor, a causey over the fen, gravel in the Crags, sand on the
sea beaches and shingle along the river banks. Measured against the
generator: 15,397 tiles where the window drew different ground from the
one a citizen walks on, and the roads and the beaches were most of it.

Nothing was holding the two together. `check-mirrors-seeds.mjs` was meant
to and reads terrain blocks out of the window HTML files, which have not
held one since this module was factored out; it tests expanse4, three
foundings ago; and it throws before it compares anything.
`check-mirror-ground.mjs` walks the island and asks both.

Safe to correct at any time, and the truth says so in its own margin:
"groundKindAt is NOT in the geography hash (only blockedAt and biomeAt
are), so surfaces can be retuned after the founding without forking the
world." The one thing that must not move is `sand`, which seats the Wreck.

## 7ec-ii. Unsigned

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:4258` by `spec-stubs.mjs`.

---- the locales, UNSIGNED ----
There were twenty posts here, one at the heart of each locale, reading
"Bleakfell" or "Watersmeet" and nothing else. They are gone, and the
reason is worth keeping because it is a rule about the whole island.

The argument for them was "a name nobody can read is not a name". That
was true when it was written: nothing in the window ever said the word
Bleakfell, so the only way to learn it was to walk onto the post. It is
not true now. The pillar serves the locales at /api/ground (§7ec-ii) and
the window names the one you are standing in, in the strip, continuously.
So the post and the strip said the same word at the same moment, and the
post was the worse of the two: it said it in exactly one tile out of the
few thousand the locale covers.

And a bare name plaque is the one kind of sign that teaches nothing. The
others all carry something a traveller cannot get any other way: a
milestone gives a DISTANCE, a town sign gives what the town keeps and
what it does not, a wayside gives a rule. Count them and the island had
44 signs that said something and 142 that were a name. These twenty were
the ones provably redundant, so these twenty went.

What is lost: the moment of walking up to a post and reading where you
are. What is kept: not quite knowing, which is the older and better
version of the same moment. The country does not label itself. The map
and the hour and the ground under you say where you are, and a traveller
who wants certainty asks somebody.
---- the Brandline stones ----

## 7ec-iii. Which Named Place You Are Standing In

> **DERIVED, NOT YET RATIFIED.** Drafted from `terrain-mirror.mjs:95` by `spec-stubs.mjs`.

§7ec-iii: WHICH NAMED PLACE YOU ARE STANDING IN.

The strip under the minimap named the town you were in, or failing that the
COUNTRY, which is thirty thousand tiles wide. So between the towns a citizen
was told "the Heartlands" over and over, and the island's twenty named
places went unnamed in the one readout that could have said them.

The world's own test, which is why it is point-in-ellipse and why the
SMALLEST wins: locales overlap, and the smaller of two is the more precise
thing to call where you are standing.

This is where a place name belongs rather than on a plaque in a field. A
board you can read from across a furlong tells you where you are before you
get there; a strip that changes as you walk in tells you when you arrive,
which is the whole difference between a map and a journey. And a name you
can see is a name you can arrange to meet at, which is the only matchmaking
this world has.

## 7ed. Ones And Twos, Which Is What The Note Above Asked For

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:5429` by `spec-stubs.mjs`.

§7af: AND THE COUNTRIES THE FURNITURE USED TO FILL. The heartlands and
the fens had no landmark trees at all -- their texture was carts and
haystacks and hurdles, and that is exactly what came out looking
generated. Hedgerow oaks and fen willows instead: a farmed country is
full of trees nobody planted deliberately, in ones and twos along a
boundary, and it never reads as a machine's work.
§7ed: ONES AND TWOS, WHICH IS WHAT THE NOTE ABOVE ASKED FOR.

§7af wanted hedgerow oaks "in ones and twos along a boundary", and
what it wrote was a flat one-in-thirty-seven on EVERY heartlands tile:
the same chance everywhere, which is a uniform sprinkle and the one
thing that cannot read as somebody's work. Measured per 24-tile cell
against every other landmark on the island, the oaks were the most
evenly spread thing in the world: 304 of them touching 29% of all land
cells, where the pines touch 14%, the willows 15% and the wind-thorns
16%. A wood has thickets and clearings. A sprinkle has neither.

"Along a boundary" cannot be taken literally: §7u refuses a tree
within two tiles of anything a field is made of, and it is right to,
because these are laid after the sealed-enclosure sweep and a tree
blocks its tile. So the other half of the sentence does the work.
Seed points on a coarse grid, and two to four oaks around each, which
is a clump of hedgerow timber rather than one tree per acre.

Every placement still goes through `tree()`, so every refusal the
island already makes is unchanged.
TWO GATES, because one is a sprinkle however coarse it is. The
heartlands is a single large country, so seeding it anywhere at any
spacing still touches nearly every acre of it. The first gate asks
whether this PART of the country has hedgerow timber at all -- a third
of it does, which is what leaves open furlongs with none -- and the
second plants a clump where it does.

## 7ed-ii. And No Two Stones Within A League Say The Same Thing

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:6580` by `spec-stubs.mjs`.

Spacing is measured along the ROAD now, not along the straight line
between its ends, so a route that swings twenty tiles wide to get round
the Barrow earns milestones for the walking it actually costs.
§7ed-ii: AND NO TWO STONES WITHIN A LEAGUE SAY THE SAME THING.

`saidLast` below stops a stone repeating the one before it ON THE SAME
ROAD, and that is all it stops. Roads converge, and every road that
arrives near a town lays its own stones out of its own walk, so the
country around a junction fills with stones agreeing with each other:
measured, 37 pairs of identical stones standing within a league, and
"Anchor 1, Millbrook 1" cut five times in one small stretch between the
two towns it names.

A stone that says what another stone within sight already said is not a
milestone, it is a repeated asset, and that is exactly what makes a
countryside read as generated. And not only within sight: two stones
with the same words anywhere on the island cannot tell you which of the
two you are standing at (test/signs.test.mjs asks exactly that).

## 7ed-iii. A Post Names What Is In Front Of It, Not The Country It Is In

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-places-v7.mjs:52` by `spec-stubs.mjs`.

§7ed-iii: A POST NAMES WHAT IS IN FRONT OF IT, NOT THE COUNTRY IT IS IN.

Five of these had a `sign` that threw away the place's own name and printed
the locale instead: the ruin at Deadman's Reach has a post reading
"Deadman's Reach", the buried watchtower one reading "Cragfoot Scar". The
window now names the locale you stand in continuously, from the pillar's
answer, so those posts said the strip's word twice and the authored name
nowhere. They say the thing now: the Buried Watchtower, the Ruined Tower,
the Chase Kennels, the Chalk Barrow.

The three where the place's name IS the locale's -- the Boneyard, the
Sheepfolds, the High Delving -- keep theirs, because there is no other name
to say.

AND ONE OF THEM WAS MISSPELLED. `barrow` read "the garrow Crown", name and
sign both, with the comment directly above it saying "The Barrow Crown".
It had been founded that way and shown on a post on the crest. Nothing
checks a proper noun, so the only thing that finds this is reading the
island's words with your eyes.

## 7ek. And No Board At All

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:6111` by `spec-stubs.mjs`.

§7ek: AND NO BOARD AT ALL. It said "the bridge is kept, a log to
cross", four tiles from a bar that says "the Millbrook Bridge, one
log" and from a keeper who says "The keeper wants a log for the
deck" the moment you walk up to it. Three sentences for one rule,
and the gate's own two are the ones a citizen cannot miss: they are
in the way. A sign that repeats the thing it is standing next to is
the duplicate-milestone fault wearing a different hat.

## 7f. One Trade To A House, And Never In The Doorway

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:9184` by `spec-stubs.mjs`.

§7f: ONE TRADE TO A HOUSE, AND NEVER IN THE DOORWAY.

Two faults, both visible the moment every room on the island was
drawn on one sheet. Millbrook's bowyer and delver were seated THREE
TILES APART -- the same 4x3 market house -- so one house held two
trades and the house next door held none, and the chart read as
though the bowyer had gone missing. And Eastmere's fishmonger stood
in the gap in its own wall: a stall blocks its tile, so the trade
was corking the only way into the building it trades from.

A doorway is a gap in a run of wall, so it has wall on two OPPOSITE
sides. `freeSides >= 2` cannot see that -- a doorway has exactly two
free sides, in and out, which is why it passed.

## 7g. The Altar

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:870` by `spec-stubs.mjs`.

§7g: THE ALTAR. Three quick-stones become a sigil here and nowhere else.

## 7h. Who Lives Here

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:4974` by `spec-stubs.mjs`.

---- WHO LIVES HERE ----
§7h. Thirty-nine rooms held a bed, a hearth and nobody. The answer is
not another verb -- three rooms with the only place in the world where
something can be done is the right number of those -- it is that
somebody lives here. See worldgen-residents-v7.mjs.

A resident blocks their tile like any keeper, so each seat was chosen
off the room census: interior floor, never the doorway, never the cell
whose removal seals the room. The founding checks all three anyway,
because a person standing in a door is how this island has corked a
building three separate times.

## 7i. A Gonne Is Not A Magic Item

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5395` by `spec-stubs.mjs`.

§6av: quickmetal, because that is where the scarcity already lives -- a
quick-stone is mined in the WILDS, so every one has survived a trip
somebody could have died on. Against citizens who automate, effort is not
a limit and risk is: a level gate is paid overnight and a failed roll is
only a throughput multiplier, but a pack dropped in the Wilds is gone.
§7i: A GONNE IS NOT A MAGIC ITEM. This asked for four quick-stones, which
is the Wilds' ore, because the handgonne was designed before this world
had coal or brimstone and the only "gambit" material to hand was magic.
A firearm made of magic is a wand with extra steps.

Iron for the barrel, ironbark for the stock, brimstone for the proofing:
the Crags and the Greenwood, and no errand into the Wilds. The comment
below already complained that asking the Wilds for the powder as well was
two bottlenecks for one weapon; it is now zero.

## 7j. Flour Becomes Bread

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17964` by `spec-stubs.mjs`.

§7i/§7j: FLOUR BECOMES BREAD, on the same tally as every other cook.
Grain goes to the mill first (see `grind`); a loaf is two steps and a
destination, which is what earns it seven points and beats a fish.
§7bw: SALTING IS COOKING WITHOUT A FIRE.

The saltern needed no new verb: `cook` already means "turn this raw
thing into food where you are standing", and where you are standing is
the whole difference. At a fire a fish is cooked; at the pans on
Whiting Isle it is SALTED -- worth two less to eat and stackable, so a
citizen crosses with an empty pack and comes home with a column.

It never burns. Salt does not overcook, and a trade that cannot fail is
the compensation for a trade that must be done on an island.
...and ANY raw fish, not just the common one. The first cut asked for
'raw-fish' by name, so a deep fish or an eel carried to the pans could
not be salted at all -- an arbitrary line through three things the rest
of this function treats alike, and exactly the fault the note at the
top of the rule describes about cooking deep fish.

A salted deep fish is worth more, as a cooked one is. An eel salts to
the common bite: it is a poor fish however you keep it.

## 7j-ii. Bread Is The Hearth's, Not The Shore's

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17996` by `spec-stubs.mjs`.

§7j-ii: BREAD IS THE HEARTH'S, NOT THE SHORE'S.

When fishing and cooking became `shorecraft`, one thing came with
them that never had anything to do with the shore: a loaf. Grain is
farmed, the mill grinds it for hearthcraft (see `grind` below), and
then the bake -- the last step of the same chain -- paid a different
skill and asked the shore for its odds. A farmer who milled their own
grain had to be a fisher to finish the loaf.

Both halves move: the roll reads hearthcraft, and so does the lesson.
It costs no new skill and no new calling. A citizen who only ever
bakes is a hearthkeeper, which is true, and they may call themselves
the baker of Anchor without the engine's help.

## 7k. And The Square Itself Is Plaza

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:3132` by `spec-stubs.mjs`.

§6cz: MILLBROOK IS A MARKET, AND A MARKET IS PAVED. The market's
drawing is spacious -- shops with a plaza between them -- and
townPaved only pays the tiles beside a building, so the open market
came out as grass with shops standing in a field. A market square is
cobbled end to end; pave the whole of its rect.
§7k: AND THE SQUARE ITSELF IS PLAZA. `plaza` is a ground kind this
constitution has always declared and NEVER LAID -- not one tile of
it existed anywhere on the island, while 5,334 tiles of flagstone
did. The market town's market square was flagstone like its side
streets, which is why it read as a wide street rather than a place.

The middle of Millbrook's rect, clear of its buildings, is plaza
now: the ground a citizen may raise a stall on (§7k in engine.js),
and the only such ground on Tallyholm.

## 7l. The Bare-blade

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3615` by `spec-stubs.mjs`.

§7l: THE BARE-BLADE. Its damage is what you are NOT wearing.

`bare` adds floor((40 - armourOf(you)) / 4) to maxHit -- ten when you
stand in nothing, nothing when you stand in a full quick suit. Naked it
strikes like a mell without the mell's poor accuracy; clad it is worse
than an iron dagger. It is not an upgrade. It is the flail's argument
pointed the other way: an ANSWER, and only to one thing, and the thing it
answers is your own plate.

The price is already in the engine and it is severe. Since 6x-ii armour
does not soak damage, it lowers an attacker's CHANCE -- so standing in
nothing does not merely forgo protection, it hands every enemy in the
world a far better roll against you. This weapon doubles what you deal
and roughly doubles what you take. Nothing new had to be invented to pay
for it.

6aq repealed the armour tax on the grounds that "armour which only helps
is a checklist rather than a choice -- everybody wears the best they own
and going without is a handicap". The repeal answered whether armour
DOMINATES; it never made going without a decision. This does.

(The name is the old one. A berserkr was a bear-shirt, and the reading
that has always fitted the fighting is ber-serkr: BARE of shirt.)

## 7m. The Fall-stone

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:8880` by `spec-stubs.mjs`.

§7m: THE FALL-STONE. Rubble is what the mountain gives everybody; a
fall-stone is what it gives the citizen who finished a boulder. Same rock,
same swing, and the only difference is that it was the last one.

Built on the hood exactly: head slot, absent from ARMOUR so it is worth
nothing in a fight, tradeable, and the id stores the KEY rather than the
name -- so a citizen who takes a name in year three is retroactively legible
on every stone they broke, including the ones they sold. Every one is
therefore DIFFERENT: whose it was and which day of the world. The first ever
broken, and the one that opened the way, will be worth more than the
fortieth, and that value is history rather than a rarity table.

There are at most forty-one, and the real number is not mine to set: the
pass opens on a five-stone tunnel, so if the island digs the minimum then
FIVE exist for all time. Every stone past that is trophy-mining -- a
thousand rate-limited strikes for a thing that does nothing. Whatever the
count turns out to be, it is a fossil of one collective decision made in the
first week, and the seam is deleted afterwards. Nothing issues another.

## 7n. A Field Is Not A Wall

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:13438` by `spec-stubs.mjs`.

§7n: A FIELD IS NOT A WALL. A plot blocked its tile, so a block of them
was a solid mass and only the outer ring could be stood beside -- and
`harvest` wants ADJACENCY. Measured on the seventh founding: 1,269 of the
island's 1,370 field plots could not be reached by anybody. Seventy per
cent of the ploughed land was scenery, and no drawing could fix it: any
shape two tiles thick has an unreachable middle.

Ploughed ground is walked over. You stand in one furrow to work the next,
exactly as nothing in this engine strikes the tile it stands on, and the
hedge round the furlong still says where the field ends.
§14d: a FINISHED span is decking, and decking is water you can walk on. The
spanwork it grew from is deliberately NOT here -- an unfinished bridge bars
its tile exactly as the beck under it does, which is the entire reason the
crossing is worth fighting over before it is done.

## 7o. And The Country Speaks Its Own Vocabulary

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:6861` by `spec-stubs.mjs`.

§6ao (v6): a waymark is TEXTURE at a road bend, not a gatherable node.
It used to drop a tree or a rock at every bend -- eighty scattered
little gathering spots along the roads, exactly the scatter that keeps
citizens apart. Now it is a landmark (a standing stone or a stump): the
same silhouette to steer by, but you gather at the Schelling points.
§7o: AND THE COUNTRY SPEAKS ITS OWN VOCABULARY.

One hundred and thirty-five waymarks drawn from TWO kinds -- a stump or
a standing stone -- is why the roadsides read as generated. It is the
wallpaper fault again (see the note in worldgen-places-v7 about eight
rotating kinds), and the cure is not fewer marks, it is more words: a
node kind costs nothing, and a country that repeats itself twice a mile
has no landmarks at all, only furniture.

So each country marks its roads with what that country has. The Crags
put up stones and cairns; the Greenwood leaves stumps and log-piles;
the Moor has cairns and lone thorns; the Fens have hurdles and eel
racks; the Downs have sheep hurdles and dew-marks; the Wilds have
whatever was left standing. Same silhouette to steer by, twelve words
instead of two.

## 7p. The Seam Gives Ore, Not A Finished Bar

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:989` by `spec-stubs.mjs`.

§6ao (v6): the clean mining chain -- iron (baseline) -> coal (mid) -> steel.
v6 mines IRON where v5 mined generic 'ore'; the baseline gear is iron
worked simply, and STEEL is iron quenched with coal. v6 places iron-rock,
never the old rock, so v5's ore is untouched.
§7p: THE SEAM GIVES ORE, NOT A FINISHED BAR. It gave `iron` -- metal,
ready for the anvil -- so the deepest supply chain in the world was also
the shortest: strike the rock, walk to the forge, done. Ore now, and the
furnace at Cragfoot turns two of it and a coal into the bar.
§7p: THE SEAM GIVES IRON ORE. It gave `iron` -- a finished bar, ready for
the anvil -- so the deepest chain in the world was also the shortest.

The first cut of this pointed it at `ore`, which was WRONG and worth
recording: `ore` is the generic of the first founding, what the plain
`rock` gives, from when there was one tier and it was iron. Iron ore is
not that, and a seam that gave the retired generic would have made iron
stock and iron stock the same substance.

## 7p-ii. Count The Units, Not The Slots, And Spend Only What Is Asked

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:16641` by `spec-stubs.mjs`.

§7p-ii: COUNT THE UNITS, NOT THE SLOTS, AND SPEND ONLY WHAT IS ASKED.

This counted SLOTS holding the item and then nulled whole slots to pay
the cost. For a bar that is the same thing -- bars do not stack -- but
several earthcraft inputs DO: shot, flour, arrows, javelins. A recipe
asking for one unit of a stacked good was told the citizen had one
(one slot), then took the entire stack for it. A hundred shot bought a
single forging.

## 7p-iii. What A Recipe Costs, Paid In One Place

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:11174` by `spec-stubs.mjs`.

Removes qty units from a slot; clears the slot when it empties.
Returns true if the slot held at least qty units.
§7p-iii: WHAT A RECIPE COSTS, PAID IN ONE PLACE.

The anvil and the furnace each carried their own copy of this: count what is
held, then spend it. Two copies of one rule is how they drifted -- BOTH
counted SLOTS rather than units and paid by nulling whole slots, so a recipe
asking for one unit of a stacked good (shot, flour, arrows, javelins) was
told the citizen had one, then took the entire stack. It was invisible for
bars and ore, which do not stack, and a hole for everything that does.

`fills` is passed in because only the caller knows what substitutes for what
-- charcoal for coal at both fires (§6bo). The spend runs twice on purpose:
the exact good first, the substitute after, so what was cheaper to come by
is spent before what was dearer, exactly as `consumeLogs` spends ordinary
logs before heartwood.

## 7p-iv. And Nothing Drops A Word This Founding Does Not Mine

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4268` by `spec-stubs.mjs`.

§7p-iv: AND NOTHING DROPS A WORD THIS FOUNDING DOES NOT MINE.

Four creatures paid out plain `ore`. The node that yields it is `rock`, and
the margin over `rock` says plainly that this founding has iron-rock,
coal-rock, gold-rock, quick-rock and mother-lode and NO PLAIN ROCK AT ALL:
the entry only survives so an old saved world still validates. No recipe
consumes `ore` either. So a citizen killed a troll, picked up something
that looks exactly like a smelting material, carried it to the furnace at
Cragfoot and found that it is worth five gold and nothing else. A word that
looks like a material and is not one is worse than no drop.

The three that gave it are rare and far out -- a troll, the dragon, and the
skeleton knight whose own margin already called this "scavenged metal" --
so they give IRON ORE, which is what scavenged metal is here.

THE GOBLIN GIVES NOTHING IN ITS PLACE. It is the commonest creature on the
island and it stands on roads, so iron at one in four from a goblin is a
mine nobody has to walk to, and the walk is the whole of what mining costs.
Scarcity is the design (§7aa): the common creature pays bones, seed and
forage, and no material at all.

## 7q. A Round Log Is Not A Plank

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:11834` by `spec-stubs.mjs`.

§7q: A ROUND LOG IS NOT A PLANK.

Woodcraft went tree straight to use, like earthcraft before the furnace,
and the difference is that a plank already had THREE buyers waiting: a
citizen's stall, a citizen's brewpot, and the deck of the Millbrook
Bridge -- whose keeper is mending it, and you cannot plank a bridge
with a round log. That last one was always slightly wrong and nobody
noticed until the sawpit existed to make it right.

One sawpit, at the Sawyer's Camp in the Deepwood: a place that has had
a sawyer standing in it and nothing to saw since the day it was drawn.

## 7r. The Furnace Burns Too, And Somebody Has To Keep It Lit

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:12577` by `spec-stubs.mjs`.

§7r: THE FURNACE BURNS TOO, AND SOMEBODY HAS TO KEEP IT LIT.

Coal was an ingredient of the iron bar and of nothing else that
mattered -- while steel gear took iron AND coal at the anvil, and
steel itself was never smelted at all. Three different answers to one
question, which is how you can tell nobody had asked it.

One answer: THE FIRE IS THE FUEL. A bar costs only its ore; the coal
goes into the furnace, by anybody, at any time, and while it burns
anyone standing there may smelt. That is the watchfire's design
exactly -- the one public work in the world -- and it makes a JOB out
of a vending machine: somebody feeds the fire while the crowd smelts,
and is paid in earthcraft for doing it.

## 7s. And A Lit Public Fire Cooks As Well As A Hearth

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:18046` by `spec-stubs.mjs`.

6bf: a proper hearth forgives a cook what a field fire does not
§7s: AND A LIT PUBLIC FIRE COOKS AS WELL AS A HEARTH.

Cooking's bonus lived at a hearth, and every hearth in the world is
indoors in a town -- so the best place to cook was always a kitchen,
and the fisherman on the quay carried their catch home. Anyone who
has fished in a game like this remembers the other thing: somebody
calls for a fire, somebody else lays one, and a crowd cooks together
at the water's edge.

A watchfire that is BURNING now cooks like a hearth. Not a rule about
quays -- a rule about fires, which makes the quay the best cooking
spot on the island only because somebody chose to keep a fire there.
The same bargain as the furnace: one citizen feeds it, everybody
works at it, and the feeder is paid for the feeding.
there is no adjacentNode() helper -- hasAdjacentNode answers yes or
no, and the keeper's fee needs the node itself

## 7t. The Yard

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:4378` by `spec-stubs.mjs`.

THE SHEEP (spec 6ag). The Downs is downland: twenty-two thousand tiles
of it, twenty-eight living things on it, and a locale in the middle
called the Sheepfolds. The map has been promising sheep since the fourth
founding and the world never delivered any.

NO `aggro` AT ALL, which is the difference between this and the crab. A
crab keeps its aggro on purpose -- it walks at you so you can gather
three at once. A sheep that walked at you would not be a sheep. With no
aggro it never starts anything, and `harmless` means that if you start
it, it swings and never lands.

The health is the whole balance and it is not decoration. Safe country
plus a quick kill is a training dummy, and this world's position is that
standing is paid for in time: a sheep with five health in the safest
country on the island would be the cheapest prowess in the world. Forty,
at defence eight, makes a sheep about a minute's work
-- livestock, not a dummy -- which is the same reason the crab is ninety.
§7t: THE YARD. A dummy and a butt are MOBS, not furniture, and that is the
whole trick: `attack`, `attackp`'s gambits, a drawn bow and the damage
readout all work on them already, unchanged. A new verb would have had to
reimplement combat badly beside the real one.

Enormous health so they are never actually felled, no aggro, harmless,
and def 1 so they are hit nearly every swing -- you came to read a number,
not to roll for it.

## 7u. The Trees That Are Not Timber

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:9590` by `spec-stubs.mjs`.

---- and the nouns the world was short of ----

Seventy per cent of everything a citizen walked past was a wall, a tree
or a rock: the island was DENSE and MONOTONOUS, four to six different
things within twenty tiles anywhere you stood. The answer is not more
trees; it is more KINDS.

A landmark is the right vehicle and the safe one. No verb in the
constitution reaches it -- it cannot be worked, fought, lit or consumed
-- so a new kind can add texture to the world without adding a rule to
the world. That is why these are kinds and not node types: the verb set
is complete, the vocabulary was not.
§7o (v0.88): AND THE NOUNS THE ROADSIDES WERE SHORT OF.

The same argument one more time, measured. 135 waymarks along every road
on the island were drawn from TWO kinds -- a stump or a standing stone --
and an orchard was eight identical old-oaks in a five-tile square, which
put sixteen of one thing inside two tiles where two orchards met. 317 of
the island's 1,023 landmarks stood in a clump of three or more of exactly
themselves. That is what makes a hand-drawn country read as generated.

A kind is free -- no verb reaches a landmark -- so the roadsides now speak
their own country: cairns and cut faces in the Crags, withy and eel racks
in the Fens, thorn and peat on the Moor, hurdles and dew-marks on the
Downs. Twelve words instead of two.
§7u: THE TREES THAT ARE NOT TIMBER. Every tree on this island was a thing
you could chop, so the countryside could only be wooded where the world
wanted woodcraft. These are landmarks -- no verb reaches them -- so a
country can have trees the way a country does: willows where the water is,
dead ones where the land turned, pines on the high ground, and an AVENUE,
which is the only one of them that says a person did it on purpose.

## 7v. A Deck Is A Rectangle

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:1292` by `spec-stubs.mjs`.

§7v: A DECK IS A RECTANGLE.

Each row used to span exactly as far as the water ran ON THAT ROW,
which is right for a straight channel and wrong where two waters meet.
At the Watersmeet the march joins the river, the water runs diagonally
across the crossing, and the deck came out ragged: continuous on one
row and leaving open water beside it on the next two. You could cross,
on one row of three, and it read as a blob rather than a bridge --
which is verbatim the fault this function's own note describes from an
earlier version, fixed for straight channels and never checked at the
one crossing where two waters meet.

So the span is measured across ALL the deck's rows and the widest run
wins. A bridge is one shape.

## 7w. A Shed Round The Fire, And The Approaches Left Clear

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:5802` by `spec-stubs.mjs`.

§7w: A SHED ROUND THE FIRE, AND THE APPROACHES LEFT CLEAR.

Two faults in the first cut and the second is the bad one. The
furnace was ONE TILE in an open grey waste -- smaller than a
barrel, for the only furnace on the island, when the mill was given
a five-tile round-house precisely so it would not read as a
trinket. And its spoil heap, log pile and cut face went at x+1,
x-1 and y+1: THREE OF THE FOUR WAYS IN, leaving a single approach
tile to a place a crowd is meant to gather at.

A bloomery shed now, with a wide door, and the yard goods set well
outside it. Nothing that blocks stands beside the furnace.
§7w: THE BLOOMERY SHED. Walls, a wide south door, the fire in the
middle where the crowd can reach it from three sides at once.

## 7x. And Steel Is A Bar

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:5569` by `spec-stubs.mjs`.

§7x: AND STEEL IS A BAR. It was the last incoherent corner: every other
metal in the world is smelted, and steel gear was forged straight out of
iron AND COAL at the anvil -- which is to say the anvil was doing the
furnace's job, in nine recipes, for the one metal that is actually MADE
rather than merely shaped. Iron carburised in the fire is a bar like any
other, and the coal is the furnace's fire, per §7r.

## 7y. A Place Outranks A Field It Was Drawn Through

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:6211` by `spec-stubs.mjs`.

§7y: A PLACE OUTRANKS A FIELD IT WAS DRAWN THROUGH.

The towns' furlongs are laid earlier and sprawl a long way -- Oxenford's
reach from x315 to x380 -- and the hand-drawn places are set down
afterwards, so the apiary's fence came down INTERLEAVED with ploughed
rows: `..p.p.###` on one line, a pen and a field sharing tiles. It is
the ordering fault of §19e once more, and the answer is the one that
rule already gives: the later pass corrects what it finds.

A place is eighteen hand-drawn buildings; a furlong is a pattern
stamped over half a shire. The plough gives way.

## 7z. A Place May Not Seed A Tier

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-expanse7.mjs:6366` by `spec-stubs.mjs`.

§7z: A PLACE MAY NOT SEED A TIER.

The Sawyer's Camp asked for two oaks and a heartwood, Deadreach for a
gallows-oak, the Kingswood for a heartwood -- five gatherable trees
standing outside the seam table, in clusters of two and three. The
seam table's own tree clusters are THREE, FOUR and TWO nodes, so
these were not decoration beside a tier, they were extra tiers: a
fourth and fifth place a woodcutter could stand that nothing
sanctioned.

This island already carries two or three clusters per tier rather
than the one a Schelling point wants. It cannot afford five. A
forester walks to the seam and carries the logs to the sawpit, which
is what a sawpit is for.

## 7aa. One Schelling Point Per Tier

> **DERIVED, NOT YET RATIFIED.** Drafted from `worldgen-seams-v7.mjs:17` by `spec-stubs.mjs`.

---- SOURCE: worldgen-seams-v7.mjs ----
THE SEAMS OF TALLYHOLM.

Ninety-two gatherable nodes on an island of 458,752 tiles, and that ratio is
the design rather than an oversight. A seam here is a SCHELLING POINT: a few
remembered places a crowd converges on, so that "I am going to Cragfoot to
mine" is a sentence with a destination in it. A wood with a tree on every
third tile has no Greenhollow in it, and a citizen who can gather anywhere
never goes anywhere.

These were already placed that way. What changes here is that they are
WRITTEN DOWN: six seeding routines that had to be re-derived to be
understood are now a list somebody can read, move a line in, and re-found.
The numbers are unchanged from the founding that produced them.

A place's own seam is NOT in this table -- the coal at the High Delving and
the heartwood at the King's Oak belong to those drawings and move with them.
§7aa: ONE SCHELLING POINT PER TIER.

The seams were made few and findable on purpose -- 94 nodes where the old
scatter had 653 -- and the reason was that scarcity only makes a MEETING
PLACE if there is one place. Three tiers had drifted into two and three
clusters apiece: iron in three, quick-rock in two, the plain tree in three.
That is not scarcity, it is the same scarcity divided, and it buys nothing.

Nineteen nodes moved into their tier's main cluster. The plain tree keeps
its Hollybarrow pair, which is not drift: a starter tier beside the first
town a newcomer reaches is a second point somebody chose.
A CLUSTER IS A CLUMP, NOT A BLOCK. The consolidation packed the
moved seams onto the tiles round each centre, so the iron came out as a
solid three by four with five seams boxed in on every side (one could not be
reached at all), and the quick-rock the same. Iron, quick-rock, the ironbark
stand and the Greenhollow trees were spread again round the same centres,
in the same country and the same count: none side by side, now and then two
at a corner, each with open ground on three sides. Still one place to go.

AND A SHOAL HAS TO TOUCH THE SHORE. A line is cast square, not across a
corner, and three of the four gibbet shoals and two of the four deep-fish
spots lay a tile out from any land, with one ironbark shut in by the sea and
its own stand. They are drawn in to the nearest water or ground a citizen
can stand beside. test/spots.test.mjs asks it of every spot on the island.

## 8a. Smoking, And The Window

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:3087` by `spec-stubs.mjs`.

§7dg: SMOKING, AND THE WINDOW.

Longer than a ferment (genesis.brew.ferment is 3000) because smoking is
slower than fermenting and because the rack is the scarcer vessel: there
are four in the world and eight brewpots to a citizen.

Module constants and NOT genesis, deliberately. validateGenesis pins
genesis.brew by an exact key list -- Object.keys(bw).sort().join(',') --
so a `smoke` block there is a constitutional change to a table that has
nothing to do with eels. These are the same shape as ROT_TICKS above.

THE WINDOW IS THE LOAD-BEARING NUMBER. §8a made the inn's pot hold nothing
so that no citizen could sit on it, and four racks world-wide is exactly
the case that rule feared. The answer is not the public-pot trick -- the
scarcity here IS the design -- it is a clock on BOTH ends: a rack finishes,
stays collectable for a window, and then the catch is over-smoked and the
rack clears itself. The longest anyone can hold a rack is bounded, it
costs them the eel, and it resolves with nobody intervening.

It also turns a rack into an APPOINTMENT. You have to come back, and being
late is a real loss -- which is the one thing a world with no clock of its
own has been short of.

## 8e. The Clamp

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:8745` by `spec-stubs.mjs`.

§6bo: THE CLAMP. Ten ironbark charred at a burning
watchfire make one charcoal. The constants live here
because §8e says a shape is constitutional and a number
is a founding's: a world that finds ten too dear founds
itself with eight and forks nothing.

## 9b-ii. And The Record Of What Happened

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:9331` by `spec-stubs.mjs`. Amends §9b.

Imported citizens are FOUNDING data: they enter the world before any
input is ever validated, so they get a dedicated, complete validator
(rev6 §2) IDs, names, skills, XP, HP, inventory, bank, equipment,
quantities, item vocabulary, and cross-entry uniqueness.
§5k: `calling` is in this list because `xpCeiling` reads it. A crossing
that drops the swearing does not lose a title, it makes every hour the
citizen spent past level 50 illegal, and the founding then refuses the
state it has just built. See the note in validateImports.
§9b-ii: AND THE RECORD OF WHAT HAPPENED, which a crossing used not to carry.
Every one of these is a tally or a list that only ever grew, so carrying it
is continuing a life rather than editing one. Position, health and the ground
are the new world's business and are deliberately absent.

## 9b-iii. Or From The World Before This One

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:15924` by `spec-stubs.mjs`. Amends §9b.

---------- §9b-iii: OR FROM THE WORLD BEFORE THIS ONE ----------

The same deed, the same shape, a different tree. A citizen whose
world lost its quorum holds their own record and a path against the
root that world ended on, and this founding's genesis named that root
(`genesis.from`). So they walk back in on their own, months later,
without the founder having read them out of a checkpoint and without
anybody holding anybody else's data.

NOT SEATED RAW. The record above came out of THIS world's own
archive, so it is already a citizen of here. This one is not: it
holds a position on another clock, an action half finished, a deed
from an interval that no longer exists. It goes through the same door
a founder's import does -- `carriedFrom`, then `validateImports`,
then `seatImport` -- because what crosses must not depend on which
way a citizen came.

AND THE LEAF IS SPENT, in the state's copy of the tree. The genesis
keeps the claim and cannot be edited; the state keeps the record of
who has used it. Without this, a citizen could come home, go absent
long enough to be archived, and come home again on the same file.

## 9b-iv. And The Mark Goes On The Citizen

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:19320` by `spec-stubs.mjs`. Amends §9b.

§9b-iv: AND THE MARK GOES ON THE CITIZEN, not only in the index.

`s.firsts` is the world's honours roll and dies with the world.
A refounding is not a new world: it is this one continuing on new
ground, which `genesis.from` says in the successor's own identity.
With the mark only in the index, the person who actually ran the
race lost their name at every refounding, and the next citizen to
cross in the new world was announced as the first ever to do a
thing somebody standing beside them had already done.

So it is written where a crossing can carry it. The index stays,
because it is what answers "who holds this" in one lookup and what
`claimFirst` tests; the citizen's copy is what travels.

## 21d-ii. Has To Be Re-read, Because It Is No Longer The Same

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:16757` by `spec-stubs.mjs`. Amends §21d.

§21d-ii: AND `q` HAS TO BE RE-READ, BECAUSE IT IS NO LONGER THE SAME
OBJECT.

`ownPlayer` is copy-on-write: the first write to a citizen in a tick
REPLACES s.players[pid] with a fresh copy. `strikeConsequences` is
that first write for the victim -- it sets their answer --
so every line after it held a pointer to a discarded object. Each
blow of the gambit was rolled, computed and applied to a ghost: the
damage was right, the health went down, and the state that got hashed
never saw it. EVERY gambit in the world dealt exactly nothing,
melee and drawn alike, while still spending the arm and the arrows.

The ordinary path never hit this because it resolves in the action
phase, where the target is already owned.

Asked for and not merely read: somebody already fighting is given no
answer, so nothing has copied them yet. The blows then landed on the
interval before, and a gambit that killed left a body whose bytes
were remembered from when it was alive, so a node that had been
running and a node that had just loaded hashed one world two ways.

## 2287. Interval To Stop Them Equivocating -- Signing Two Different Futures

> **DERIVED, NOT YET RATIFIED.** Drafted from `engine.js:17772` by `spec-stubs.mjs`.

§7.3a: and the pack, in one deed. §2287 gives a citizen one INPUT an
interval to stop them equivocating -- signing two different futures
for the same tick. It says nothing about how much one deed may move,
and every other resolver here moves as much as its rule describes.

<!-- END GENERATED: stubs -->
