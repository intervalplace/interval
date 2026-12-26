// Which landscape does this founding record describe?
//
// A world names its generator in its genesis, and a node that cannot build
// that generator's country must refuse rather than grow a different one and
// call it the same world. This is the one place that mapping lives, so adding
// a world to a node is adding a line here rather than editing every tool.
import * as classic from './worldgen.mjs'
import * as expanse from './worldgen-expanse.mjs'
import * as expanse2 from './worldgen-expanse2.mjs'
import * as expanse3 from './worldgen-expanse3.mjs'
import * as expanse4 from './worldgen-expanse4.mjs'
import * as expanse5 from './worldgen-expanse5.mjs'
import * as expanse6 from './worldgen-expanse6.mjs'
import * as expanse7 from './worldgen-expanse7.mjs'

const GENERATORS = {
  [classic.GENERATOR_ID]: classic,
  [expanse.GENERATOR_ID]: expanse,
  [expanse2.GENERATOR_ID]: expanse2,
  [expanse3.GENERATOR_ID]: expanse3,
  [expanse4.GENERATOR_ID]: expanse4,
  [expanse5.GENERATOR_ID]: expanse5,
  [expanse6.GENERATOR_ID]: expanse6,
  [expanse7.GENERATOR_ID]: expanse7,
}

// the founding, dispatched: each generator founds at its own calibrated
// scale unless the founder names one. The expanse's own founding also
// seals its geography, watchfire, and survey retunes into the genesis.
export function foundGenesis(genId, seed, rulesHash, anchorMs, W = 0, H = 0) {
  if (genId === expanse7.GENERATOR_ID)
    return expanse7.makeExpanse7Genesis(seed, rulesHash, anchorMs, W || expanse7.V7_W, H || expanse7.V7_H)
  if (genId === expanse6.GENERATOR_ID)
    return expanse6.makeExpanse6Genesis(seed, rulesHash, anchorMs, W || 896, H || 512)
  if (genId === expanse5.GENERATOR_ID)
    return expanse5.makeExpanse5Genesis(seed, rulesHash, anchorMs, W || 896, H || 512)
  if (genId === expanse4.GENERATOR_ID)
    return expanse4.makeExpanse4Genesis(seed, rulesHash, anchorMs, W || 896, H || 512)
  if (genId === expanse3.GENERATOR_ID)
    return expanse3.makeExpanse3Genesis(seed, rulesHash, anchorMs, W || 896, H || 512)
  if (genId === expanse2.GENERATOR_ID)
    return expanse2.makeExpanse2Genesis(seed, rulesHash, anchorMs, W || 640, H || 400)
  if (genId === expanse.GENERATOR_ID)
    return expanse.makeExpanseGenesis(seed, rulesHash, anchorMs, W || 640, H || 400)
  return classicE().makeGenesis(seed, rulesHash, anchorMs, W || 320, H || 200, genId)
}
import E from './engine.js'
const classicE = () => E

export function generatorFor(genesis) {
  const g = GENERATORS[genesis.worldGenerator]
  if (!g) throw new Error(
    `this genesis names generator ${JSON.stringify(genesis.worldGenerator)}, which this node does not implement `
    + `(it knows: ${Object.keys(GENERATORS).join(', ')}), refusing to guess at another world's landscape`)
  return g
}

// Build the world a founding record describes, whichever country that is.
export function buildWorld(genesis) {
  return generatorFor(genesis).buildWorld(genesis)
}

// CAN THIS COUNTRY SEAT THE PEOPLE WHO CROSS INTO IT?
//
// A refound carries citizens in `genesis.imported` and the generator is what
// actually stands them on the ground. The first two expanses predate
// `seatImport` and have no line that reads `imported` at all, so a world
// founded on either with citizens carried builds a country with nobody in it
// and says nothing: everyone who ever played would be silently lost at the one
// moment the world was trying to save them.
//
// They are not fixed, because they exist to rebuild worlds that already
// happened and a generator that builds a different state from the same genesis
// is no longer that generator. They are refused instead, at founding, before
// anything is written. Anything added here must seat imports.
const SEATS_IMPORTS = new Set([
  'interval-classic-v1',
  'interval-expanse-v3', 'interval-expanse-v4', 'interval-expanse-v5',
  'interval-expanse-v6', 'interval-expanse-v7',
])
export const seatsImports = (genId) => SEATS_IMPORTS.has(genId)
export const generatorIds = () => Object.keys(GENERATORS)

// THE ROADS, AS DATA. Every window used to re-derive the road network for
// itself, and a window that lacked a generator's road logic fell back to
// straight lines out of the capital -- the real network (the ring, the passes,
// the bridged crossings) drawn as a wheel with no rim. So the node that founded
// the world -- the one place that ran the real router -- ships the road tiles
// it actually laid, and a window draws exactly those. The chart and the world
// cannot disagree because they are no longer two computations.
//
// Returned: { tiles: ["x,y", ...] all road tiles; bridges: ["x,y", ...] the
// subset that crosses water; bends: [{x,y}] where a road turns (for waymarks) }.
// §7ec: THE GROUND ACCESSOR, so the pillar can tell a window what the world
// says the surface is rather than leaving every window to re-derive it. Every
// window that re-derived it got it wrong: fifteen thousand tiles in the flat
// one, and not one floor tile drawn anywhere on the island.
//
// Returns a function, not a table: the caller walks the island once and the
// generator keeps its own memos, which is how groundKindAt is written to be
// used. A generator with no opinion about surfaces answers null everywhere,
// and a window told nothing falls back to its own derivation, as it does now.
export function groundKindOf(genesis) {
  const gen = generatorFor(genesis)
  if (typeof gen.groundKindAt !== 'function') return () => null
  return (x, y) => gen.groundKindAt(genesis, x, y)
}

// §7ec-ii: AND WHICH COUNTRY A TILE IS IN, for the same reason and with more
// at stake. `groundKindAt` is what a tile is made of and is free to be
// retuned; `biomeAt` is in the GEOGRAPHY HASH, so it is the world's own answer
// and a window may only read it. The window's copy was wrong on 57.9% of land
// tiles: it named the wrong country under the minimap, changed the music to
// match, and `huntsMe` reads the country to decide whether a beast is the kind
// that will start something, so it was also wrong about what was about to
// attack.
export function biomeOf(genesis) {
  const gen = generatorFor(genesis)
  if (typeof gen.biomeAt !== 'function') return () => null
  const wet = typeof gen.inSea === 'function' ? gen.inSea : () => false
  return (x, y) => (wet(genesis, x, y) ? null : gen.biomeAt(genesis, x, y))
}

// §7ek: AND WHERE THE WATER IS, which no window knew at all.
//
// `groundKindAt` answers NULL on a water tile, deliberately: water is not a
// surface you walk on, so it has no named ground. The consequence was that
// after the ground was served, window-web had no way to tell water from
// ordinary country -- its `blockedAt` only knows nodes -- so it could not say
// whether a tile was wet. That is not a drawing problem: the engine asks for
// water BESIDE you before it will let a citizen set a willow buck, and a
// window that cannot see water cannot offer the deed without offering it
// everywhere and failing in silence.
//
// `isWater` is in the geography hash, so this is the world's own answer and a
// window may only read it.
export function waterOf(genesis) {
  const gen = generatorFor(genesis)
  if (typeof gen.isWater !== 'function') return () => false
  return (x, y) => !!gen.isWater(genesis, x, y)
}

// §7ek: AND WHAT CANNOT BE WALKED ON, which is the thing a window most needs
// and has never been told.
//
// `blockedAt` is in the GEOGRAPHY HASH, so it is the world's own answer and a
// window may only read it. window-web's own `blockedAt` knows about NODES and
// nothing else: it has no idea a ridge is a ridge. So every path it plans can
// run straight into one, the engine refuses each step in silence, and the
// citizen stands there pressing the ground. "I arrive at the Crags and then I
// just am unable to walk."
export function blockedOf(genesis) {
  const gen = generatorFor(genesis)
  if (typeof gen.blockedAt !== 'function') return () => false
  return (x, y) => !!gen.blockedAt(genesis, x, y)
}

// §7ec-iii: THE NAMED PLACES WITHIN A COUNTRY, so a window can say where you
// are rather than only which country you are in. Twenty records with a centre
// and two radii: small enough to send whole, so there is nothing to encode and
// nothing to drift.
export function localesOf(genesis) {
  const gen = generatorFor(genesis)
  if (typeof gen.localesOf !== 'function') return []
  return gen.localesOf(genesis)
    .filter((L) => L && L.name && Number.isFinite(L.x) && Number.isFinite(L.y))
    .map((L) => ({ name: L.name, x: L.x, y: L.y, rx: L.rx, ry: L.ry }))
}

// §7dq-iv: THE TILES A WINDOW SHOULD DRAW DARK. A generator that names none
// has no dark, which is every generator but the seventh.
export function darkTilesOf(genesis) {
  const gen = generatorFor(genesis)
  if (typeof gen.darkTilesOf !== 'function') return []
  return gen.darkTilesOf(genesis)
    .filter((t) => Array.isArray(t) && Number.isFinite(t[0]) && Number.isFinite(t[1]))
    .map((t) => [t[0], t[1]])
}

export function roadDataOf(genesis) {
  const gen = generatorFor(genesis)
  if (typeof gen.roadTilesOf !== 'function') return { tiles: [], bridges: [], bends: [] }
  const tiles = [...gen.roadTilesOf(genesis)]
  const isWater = gen.isWater
  const bridges = (typeof isWater === 'function')
    ? tiles.filter((k) => { const c = k.indexOf(','); return isWater(genesis, +k.slice(0, c), +k.slice(c + 1)) }):
    []
  const bends = (typeof gen.roadBendsOf === 'function') ? gen.roadBendsOf(genesis) : []
  return { tiles, bridges, bends }
}
