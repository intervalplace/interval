// nought-run.mjs -- the practice world, off the page's own thread.
//
// §0: Nought is the real engine on the real island, and one interval of it is
// some sixty milliseconds of arithmetic. That is nothing to a node. To a page
// it is four frames that are never drawn, once a second, for as long as anybody
// practises: the citizen hitches, the camera hitches, and the music, which is
// faded and fed from the same thread, tears. Tallyholm never had it because in
// Tallyholm the arithmetic is somebody else's.
//
// So the engine runs here, in a worker, and the page is told what changed. The
// state never leaves this file whole after the first time: ten thousand things
// stand on the island and in most intervals none of them has moved, so the page
// is sent the handful that did and keeps the rest as the objects it already has.
//
// The same file runs in the page where a worker will not start, which is slower
// and otherwise the same thing. There is one copy of the practice world, not a
// fast one and a safe one.

const MAPS = ['nodes', 'mobs', 'players']

/** what changed since the page was last told, by the bytes and not by identity */
function makeTeller () {
  const told = new Map()      // 'nodes/oak-3' -> its JSON
  const last = {}             // and the object that JSON was made from
  for (const m of MAPS) last[m] = {}
  return (s) => {
    const top = {}, maps = {}
    for (const k of Object.keys(s)) {
      if (MAPS.includes(k)) continue
      const j = JSON.stringify(s[k])
      if (told.get(k) !== j) { told.set(k, j); top[k] = s[k] }
    }
    const gone = [...told.keys()].filter((k) => !k.includes('/') && !(k in s))
    for (const k of gone) told.delete(k)
    for (const m of MAPS) {
      const set = {}, del = [], now = s[m] ?? {}
      for (const id of Object.keys(now)) {
        if (last[m][id] === now[id]) continue      // the engine never touched it
        const j = JSON.stringify(now[id])
        if (told.get(m + '/' + id) !== j) { told.set(m + '/' + id, j); set[id] = now[id] }
      }
      for (const id of Object.keys(last[m])) if (!(id in now)) { del.push(id); told.delete(m + '/' + id) }
      last[m] = { ...now }
      if (Object.keys(set).length || del.length) maps[m] = { set, del }
    }
    return { top, gone, maps }
  }
}

/** the page's half: the state it holds, with what it was just told laid over it */
export function hearNought (was, d) {
  const s = { ...was, ...d.top }
  for (const k of d.gone) delete s[k]
  for (const m of MAPS) {
    const c = d.maps[m]
    if (!c) { s[m] = was?.[m] ?? {}; continue }    // the very same object: nothing here moved
    s[m] = { ...was?.[m], ...c.set }
    for (const id of c.del) delete s[m][id]
  }
  return s
}

// WHAT canonical() IS CHOKING ON, named once.
//
// `canonical: unsupported object type` says only that SOMETHING in the state
// has a prototype that is neither Object.prototype nor null. That message has
// cost several rounds of guessing, so this walks the state it failed on and
// says exactly which key it was and what the thing is.
function badPath (o, path, out = [], seen = new Set(), d = 0) {
  if (o === null || typeof o !== 'object' || d > 10 || out.length > 3 || seen.has(o)) return out
  seen.add(o)
  if (!Array.isArray(o)) {
    const p = Object.getPrototypeOf(o)
    if (p !== Object.prototype && p !== null) {
      out.push(path + ' <' + ((o.constructor && o.constructor.name) || 'unknown') + '>')
      return out
    }
  }
  for (const k of Object.keys(o)) badPath(o[k], path + '.' + k, out, seen, d + 1)
  return out
}

// ---------------------------------------------------------------------------
// THE SANDBOX: the practice world with everything in reach, for trying every
// weapon, spell and beast before anybody has earned one.
//
// It is Nought and nothing else: the same private copy, the same engine, the
// same throwaway key. What it adds is a hand that sets the scene. The scene is
// set by writing on the state between intervals; what happens after that is the
// engine's own answer to a deed pressed in the window, so what is seen here is
// what a citizen will see. No rule is bent to make a thing work.
//
// EVERY BODY WRITTEN ON IS A FRESH COPY, for the reason given over `kit`.
// ---------------------------------------------------------------------------
const PEN_ID = '5a'.repeat(8)        // what this file stood up, by the front of its id
const RESTS = ['staffAt', 'lastMend', 'lastTaking', 'lastWaking', 'lastStep', 'lastTransmute', 'lastAte', 'stillCdUntil', 'rootCdUntil']
const ILLS = ['stilledUntil', 'stillImmuneUntil', 'rottingUntil', 'witheredUntil', 'rootedUntil', 'rootImmuneUntil', 'deadUntil']

// the five bodies an incursion comes in, each asked for by its own name
export const FACES = ['woodwraith', 'gargoyle', 'drownling', 'wilds-shade', 'haunt']

// EVERY DEED THAT IS NOT A BLOW OR A SPELL, as a scene the sandbox can set.
//
// `stand` puts one of a thing on the next tile; `go` walks to the one that is
// really there, for what belongs to its place. `pack` is what the work uses up,
// `need` the levels it asks for, and `age` how long ago it was begun. What is
// left after that is the press, and `then` says which.
const LOGS = { logs: 1, 'oak-logs': 1, ironbark: 1, heartwood: 1 }
const TOOL = { woodcraft: 'steel-hatchet', earthcraft: 'steel-pickaxe', shorecraft: 'oak-rod' }
const seam = (k, skill, lvl = 1) => ({ k, head: 'Gather', go: k, need: { [skill]: lvl }, hold: TOOL[skill], then: 'Press it to begin.' })
const shop = (kind) => ({ k: 'stall ' + kind, head: 'Trade', said: 'the ' + kind + ' stall', go: 'stall', kind, then: 'Press the stall.' })
const smelt = (r) => ({ k: 'smelt ' + r, head: 'Furnace', recipe: r, stand: 'furnace', lit: true, then: 'Press the furnace.' })
export const WORK = [
  seam('tree', 'woodcraft'), seam('oak-tree', 'woodcraft', 20), seam('ironbark-tree', 'woodcraft', 45),
  seam('heartwood-tree', 'woodcraft', 78), seam('gallows-oak', 'woodcraft', 92),
  seam('iron-rock', 'earthcraft'), seam('coal-rock', 'earthcraft', 20), seam('brimstone-vent', 'earthcraft', 70),
  seam('quick-rock', 'earthcraft', 78), seam('gold-rock', 'earthcraft', 85), seam('mother-lode', 'earthcraft', 92),
  seam('rockfall', 'earthcraft'), seam('muck-heap', 'hearthcraft', 25),
  seam('fishing-spot', 'shorecraft'), seam('eel-spot', 'shorecraft', 20), seam('deep-fish-spot', 'shorecraft', 78),
  seam('gibbet-shoal', 'shorecraft', 92),

  { k: 'sigil', head: 'Magic', said: 'press a sigil', stand: 'altar', pack: { 'quick-stone': 9 }, then: 'Press the altar.' },
  { k: 'stamp', head: 'Magic', said: 'crush quick stone', stand: 'stamp', pack: { 'quick-stone': 10 }, need: { earthcraft: 42, sorcery: 22 }, then: 'Press the stamp.' },
  { k: 'turn', head: 'Magic', said: 'turn to the other book', stand: 'ossuary', need: { sorcery: 50 }, then: 'Press the ossuary.' },

  smelt('iron'), smelt('steel'), smelt('gold-bar'), smelt('quick-ingot'), smelt('quick-alloy'),
  { k: 'stoke', head: 'Furnace', said: 'light a cold furnace', stand: 'furnace', pack: { coal: 3, charcoal: 1 }, then: 'Press the furnace.' },

  { k: 'saw', head: 'Wood', said: 'saw planks', stand: 'sawpit', pack: LOGS, then: 'Press the sawpit.' },
  { k: 'fletch', head: 'Wood', said: 'bows, staves, rods and a torch', pack: { logs: 2, 'oak-logs': 2, ironbark: 2, heartwood: 3, sigil: 2 }, need: { woodcraft: 90 }, then: 'Right-click any wood in your pack.' },
  { k: 'arrows', head: 'Wood', said: 'arrows and fire arrows', hold: 'horn-bow', pack: { bones: 2, logs: 1, arrows: 40, brimstone: 4 }, need: { woodcraft: 24 }, then: 'Right-click the bones, or the arrows.' },
  { k: 'nock', head: 'Wood', said: 'choose which arrows to shoot', hold: 'horn-bow', pack: { arrows: 40, 'fire-arrows': 40 }, then: 'Right-click the arrows in your pack.' },

  { k: 'light', head: 'Fires and food', said: 'light a fire', pack: LOGS, clear: true, then: 'Right-click a log in your pack.' },
  { k: 'kindle', head: 'Fires and food', said: 'kindle a watchfire', pack: { logs: 11 }, need: { woodcraft: 80 }, clear: true, then: 'Right-click the logs in your pack.' },
  { k: 'watch', head: 'Fires and food', said: 'feed a watchfire', stand: 'watchfire', lit: true, pack: { logs: 3, coal: 1, 'raw-fish': 1 }, then: 'Press the fire.' },
  { k: 'char', head: 'Fires and food', said: 'burn charcoal', stand: 'watchfire', lit: true, pack: { ironbark: 11 }, need: { woodcraft: 60 }, then: 'Press the fire.' },
  { k: 'cook', head: 'Fires and food', said: 'cook at a campfire', stand: 'campfire', pack: { 'raw-fish': 2, eel: 2, 'deep-fish': 2, flour: 2 }, need: { hearthcraft: 80 }, then: 'Press the fire.' },
  { k: 'hearth', head: 'Fires and food', said: 'cook at a hearth', stand: 'hearth', pack: { 'raw-fish': 2, eel: 2, 'deep-fish': 2, flour: 2 }, need: { hearthcraft: 80 }, then: 'Press the hearth.' },
  { k: 'salt', head: 'Fires and food', said: 'salt fish', stand: 'salt-pan', pack: { 'raw-fish': 2, eel: 2, 'deep-fish': 2 }, need: { hearthcraft: 80 }, then: 'Press the salt pan.' },
  { k: 'grind', head: 'Fires and food', said: 'grind flour', go: 'landmark', kind: 'mill', pack: { grain: 6 }, then: 'Press the mill.' },
  { k: 'pot', head: 'Fires and food', said: 'build a brewpot', stand: 'hearth', clear: true, pack: { planks: 8, 'iron-ore': 2 }, then: 'Press the hearth.' },
  { k: 'brew', head: 'Fires and food', said: 'brew, or make gunpowder', stand: 'brewpot', own: true, pack: { grain: 4, 'raw-fish': 1, 'deep-fish': 1, saltpetre: 3, charcoal: 1, brimstone: 1 }, need: { hearthcraft: 80 }, then: 'Press the pot. "Let time pass" on the World page finishes it.' },
  { k: 'collect', head: 'Fires and food', said: 'collect a finished brew', stand: 'brewpot', own: true, done: 'ale', then: 'Press the pot.' },
  { k: 'smoke', head: 'Fires and food', said: 'hang an eel to smoke', stand: 'smokerack', pack: { eel: 2 }, need: { shorecraft: 50 }, then: 'Press the rack.' },
  { k: 'smoked', head: 'Fires and food', said: 'take down a smoked eel', stand: 'smokerack', own: true, done: 'smoked-eel', then: 'Press the rack.' },

  { k: 'sow', head: 'Growing', said: 'sow a plot', stand: 'plot', pack: { seeds: 10 }, then: 'Press the plot.' },
  { k: 'reap', head: 'Growing', said: 'harvest a ripe plot', stand: 'plot', age: 720, then: 'Press the plot.' },
  { k: 'sapling', head: 'Growing', said: 'plant a sapling', stand: 'grove-plot', pack: { sapling: 2 }, need: { hearthcraft: 45 }, then: 'Press the grove plot.' },
  { k: 'setbuck', head: 'Growing', said: 'set an eel buck', shore: true, pack: { logs: 4 }, need: { shorecraft: 80 }, then: 'Right-click the logs in your pack.' },
  { k: 'lift', head: 'Growing', said: 'lift a full eel buck', stand: 'eel-buck', need: { shorecraft: 80 }, age: 1800, then: 'Press the buck.' },

  { k: 'bury', head: 'The dead', said: 'bury bones', stand: 'ossuary', pack: { bones: 2, 'dragon-bones': 1 }, then: 'Right-click the bones in your pack.' },
  { k: 'offer', head: 'The dead', said: 'leave an offering', stand: 'ossuary', pack: { 'gold-bar': 2, logs: 1 }, then: 'Press the ossuary.' },
  { k: 'hoard', head: 'The dead', said: 'take from the hoard', go: 'hoard', then: 'Press the hoard.' },
  { k: 'grave', head: 'The dead', said: "cut the companion's name on a stone", go: 'landmark', kind: 'grave', mate: true, pack: { graver: 1 }, then: 'Press the stone.' },

  shop('lumber'), shop('delve'), shop('arms'), shop('armour'), shop('bows'), shop('seed'), shop('fisher'),
  { k: 'vault', head: 'Trade', said: 'the bank', go: 'vault', pack: { logs: 3, iron: 2 }, then: 'Press the vault.' },
  { k: 'raise', head: 'Trade', said: 'raise a stall of your own', road: true, clear: true, pack: { planks: 10, 'iron-ore': 2 }, then: 'Right-click the planks in your pack.' },
  { k: 'market', head: 'Trade', said: 'keep a stall', road: true, stand: 'market', own: true, shelf: { logs: 5 }, coin: 40, pack: { logs: 3 }, then: 'Press the stall to stock it, price it or take the gold.' },
  { k: 'theirs', head: 'Trade', said: "buy at the companion's stall", road: true, stand: 'market', mate: true, shelf: { logs: 5 }, then: 'Press the stall.' },
  { k: 'consign', head: 'Trade', said: 'take goods on the road', go: 'store', pack: { logs: 3, iron: 2 }, then: 'Press the store.' },
  { k: 'deliver', head: 'Trade', said: 'deliver goods', go: 'store', sealed: true, then: 'Press the store.' },
  { k: 'cart', head: 'Trade', said: 'unload a fallen cart', wilds: true, stand: 'cart', shelf: { 'gold-bar': 2, logs: 3 }, then: 'Press the cart.' },
  { k: 'trade', head: 'Trade', said: 'trade with the companion', mate: true, pack: { logs: 3, iron: 2 }, then: 'Press the companion.' },

  { k: 'ferry', head: 'Travel', said: 'take the ferry', go: 'ferry', bare: true, pack: { charter: 1 }, then: 'Press the ferry.' },
  { k: 'toll', head: 'Travel', said: 'pay a toll', go: 'tollgate', pack: { planks: 6 }, then: 'Press the gate.' },
  { k: 'survey', head: 'Travel', said: 'survey a flag', flag: true, then: 'Walk onto the flag and press it.' },
  { k: 'charter', head: 'Travel', said: 'draw up a charter', pack: { chart: 1 }, need: { wayfaring: 90 }, then: 'Right-click the chart in your pack.' },
  { k: 'found', head: 'Travel', said: 'lay the first plank of a bridge', span: true, pack: { planks: 6 }, then: 'Press the ground you stand on.' },
  { k: 'lay', head: 'Travel', said: 'finish a bridge', span: true, stand: 'spanwork', pack: { planks: 6 }, then: 'Press the bridge.' },

  { k: 'well', head: 'The rest', said: 'drink at a well', go: 'well', hurt: true, then: 'Press the well.' },
  { k: 'spring', head: 'The rest', said: 'drink at the wellspring', go: 'landmark', kind: 'wellspring', hurt: true, then: 'Press the spring.' },
  { k: 'bell', head: 'The rest', said: 'haul on the bell rope', go: 'bellwork', then: 'Press the bell.' },
  { k: 'dedicate', head: 'The rest', said: 'put your name on a stone', go: 'dedication', named: true, gold: 1e6, then: 'Press the stone.' },
  { k: 'glass', head: 'The rest', said: 'change your look', go: 'looking-glass', then: 'Press the looking glass.' },
  { k: 'midwinter', head: 'The rest', said: 'take a midwinter keepsake', go: 'midwinter-fire', winter: true, need: { prowess: 50, woodcraft: 50 }, then: 'Press the fire.' },
  { k: 'horn', head: 'The rest', said: 'sound a horn', wear: 'horn', then: 'Right-click the horn you are wearing.' },
  { k: 'talk', head: 'The rest', said: 'talk to somebody', go: 'keeper', then: 'Press them.' },
  { k: 'swear', head: 'The rest', said: 'swear a calling', ready: true, then: 'Press a skill, then the calling you want.' },
  { k: 'teach', head: 'The rest', said: 'take the companion as an apprentice', mate: true, master: true, then: 'Right-click the companion.' },
]

function makeSandbox ({ E, me, wid, get, set, post, clearDeeds }) {
  const g = get().genesis
  const flags = { deathless: true, restless: false }
  const pins = {}                    // the levels asked for, which a ceiling must not take back
  let mate = null, mateDeeds = [], gait = null, foe = null, nth = 0
  const said = (text) => post({ t: 'said', text })
  const hex = () => (PEN_ID + (++nth).toString(16).padStart(8, '0')).padEnd(64, '0')
  const idOf = (who) => who === 'mate' ? mate?.playerId : me

  const put = (map, id, o) => { const m = { ...get()[map] }; if (o) m[id] = o; else delete m[id]; set({ ...get(), [map]: m }) }
  const body = (id, f) => {
    const was = get().players[id]; if (!was) return null
    const p = { ...was, equipment: { ...was.equipment }, inventory: [...was.inventory], skills: { ...was.skills } }
    f(p); put('players', id, p); return p
  }

  /** nobody goes on striking, following or trading with what has been taken away */
  const letGo = () => {
    const s = get()
    for (const id of [me, mate?.playerId]) {
      const p = s.players[id]; if (!p) continue
      const at = p.action?.targetId ?? p.action?.target ?? p.action?.mobId ?? p.action?.nodeId
      const lost = (at && !s.mobs[at] && !s.players[at] && !s.nodes[at])
      const alone = p.trade && !s.players[p.trade.with]
      if (lost || alone) body(id, (q) => { if (lost) q.action = null; if (alone) q.trade = null })
    }
  }

  // ---- ground: somewhere a body can stand
  const open = (wet = false) => {
    const s = get(), full = new Set()
    for (const m of ['nodes', 'players']) for (const o of Object.values(s[m])) full.add(o.x + ',' + o.y)
    for (const o of Object.values(s.mobs)) if (o.health > 0) full.add(o.x + ',' + o.y)
    return (x, y) => x > 0 && y > 0 && x < g.worldW - 1 && y < g.worldH - 1
      && !full.has(x + ',' + y) && !E.terrainBlocked(g, x, y) && (wet || !E.isWaterAt(s, x, y))
  }
  const near = (x, y, far, ok) => {
    for (let r = 0; r <= far; r++)
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++)
        if (Math.max(Math.abs(dx), Math.abs(dy)) === r && ok(x + dx, y + dy)) return { x: x + dx, y: y + dy }
    return null
  }
  const WAYS = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  /** a tile `d` away in a straight line with nothing between, or the best there is */
  const across = (at, d, ok) => {
    for (let k = d; k >= 1; k--) for (const [dx, dy] of WAYS) {
      let clear = true
      for (let i = 1; i <= k && clear; i++) clear = ok(at.x + dx * i, at.y + dy * i)
      if (clear) return { x: at.x + dx * k, y: at.y + dy * k }
    }
    return near(at.x, at.y, 6, ok)
  }
  const move = (id, to) => {
    body(id, (p) => { p.x = to.x; p.y = to.y; p.action = null; p.trade = null })
    if (id === me) clearDeeds()
  }
  // open country in the Wilds, wide enough for a fight: citizens may only
  // strike one another there, and the clearing is looked for once
  const clearings = {}
  const wildField = (widest = 4) => {
    if (clearings[widest]) return clearings[widest]
    const w = g.geo?.wilds ?? E.wildsRectOf(g), box = Array.isArray(w) ? w[0] : w, ok = open()
    const cx = (box.x0 + box.x1) >> 1, cy = (box.y0 + box.y1) >> 1
    for (const span of [widest, 4, 2, 1, 0]) {
      const wide = (x, y) => {
        for (let dy = -span; dy <= span; dy++) for (let dx = -span; dx <= span; dx++)
          if (!ok(x + dx, y + dy) || !E.inWilds(g, x + dx, y + dy)) return false
        return true
      }
      const at = near(cx, cy, Math.max(box.x1 - box.x0, box.y1 - box.y0) >> 1, wide)
      if (at) return (clearings[widest] = at)
    }
    return null
  }

  // ---- somewhere to work
  const WIDE = [-1, 0, 1].flatMap((dy) => [-1, 0, 1].map((dx) => [dx, dy]))
  /** the nearest tile a citizen can work from: free, with room beside it, and clear all round where there is such a place */
  const bench = (right = () => true) => {
    const s = get(), at = s.players[me], free = open()
    const held = new Set(Object.values(s.nodes).map((n) => n.x + ',' + n.y))
    const ok = (x, y) => (x === at.x && y === at.y) ? !held.has(x + ',' + y) : free(x, y)
    return near(at.x, at.y, 40, (x, y) => right(x, y) && WIDE.every(([dx, dy]) => ok(x + dx, y + dy)))
      ?? near(at.x, at.y, 200, (x, y) => right(x, y) && ok(x, y) && WAYS.some(([dx, dy]) => ok(x + dx, y + dy)))
  }
  const beside = (at, ok) => { const w = WAYS.find(([dx, dy]) => ok(at.x + dx, at.y + dy)); return w && { x: at.x + w[0], y: at.y + w[1] } }
  const hoards = structuredClone(Object.entries(get().nodes).filter(([, n]) => n.type === 'hoard'))
  /** the nearest one of a thing that somebody can stand beside, and its id */
  const nearest = (type, kind) => {
    const s = get(), at = s.players[me], ok = open(true), here = (x, y) => (x === at.x && y === at.y) || ok(x, y)
    const fits = (n) => n.type === type && (kind === 'grave' ? E.GRAVABLE.has(n.kind) && !n.name : !kind || n.kind === kind)
    const far = (n) => Math.max(Math.abs(n.x - at.x), Math.abs(n.y - at.y))
    for (const [id, n] of Object.entries(s.nodes).filter(([, n]) => fits(n)).sort((a, b) => far(a[1]) - far(b[1]))) {
      const to = beside(n, here); if (to) return { id, n, to }
    }
    return null
  }
  let stood = null                   // the one thing the last scene put up
  // and what you built with the last one, because a citizen may keep only so many
  const BUILT = new Set(['brewpot', 'market', 'watchfire', 'eel-buck'])
  const unstand = () => {
    for (const [id, n] of Object.entries(get().nodes))
      if (id === stood || (BUILT.has(n.type) && (n.by === me || n.setBy === me))) put('nodes', id, null)
    const id = stood; stood = null; letGo()
    if (id) body(me, (p) => { if (p.crops?.[id]) { p.crops = { ...p.crops }; delete p.crops[id] } })
  }
  const standUp = (w, at) => {
    const s = get(), like = Object.values(s.nodes).find((n) => n.type === w.stand) ?? {}
    const n = { type: w.stand, x: at.x, y: at.y, depletedUntil: 0 }
    for (const k of ['species', 'plantedAt']) if (like[k] !== undefined) n[k] = like[k]
    if (w.own) n.by = me
    if (w.lit) n.fuelUntil = s.tick + 5000
    if (w.done) { n.by = me; n.brewKind = w.done; n.readyAt = s.tick }
    if (w.shelf) n.shelf = { ...w.shelf }
    if (w.stand === 'market') Object.assign(n, { by: w.mate ? mate.playerId : me, ask: 5, coin: w.coin ?? 0, lastUsed: s.tick })
    if (w.stand === 'cart') n.expiresAt = s.tick + 3600
    if (w.stand === 'eel-buck') Object.assign(n, { setBy: me, setAt: s.tick })
    if (w.stand === 'spanwork') Object.assign(n, { name: at.name, need: g.span.pool, laid: g.span.pool - 5, foundBy: me, foundAt: s.tick, hands: [me] })
    stood = hex(); put('nodes', stood, n)
    if (w.stand === 'plot' && w.age) body(me, (p) => { p.crops = { ...p.crops, [stood]: Math.max(1, s.tick) } })
  }

  // ---- the pack
  const holds = (p, item) => E.countItem(p.inventory, item)
  /** as many of a thing as asked for, making room from the bottom of the pack */
  const lay = (p, item, qty) => {
    const stack = E.STACKABLE.has(item)
    if (stack) {
      const i = p.inventory.findIndex((sl) => sl?.item === item)
      if (i !== -1) { p.inventory[i] = { ...p.inventory[i], qty: (p.inventory[i].qty ?? 1) + qty }; return }
    }
    for (let k = stack ? 1 : qty; k > 0; k--) {
      let i = p.inventory.indexOf(null)
      if (i === -1) for (i = p.inventory.length - 1; i > 0 && p.inventory[i].item === item; i--);
      p.inventory[i] = { item, qty: stack ? qty : 1 }
    }
  }
  const want = (p, item, qty) => { const n = qty - holds(p, item); if (n > 0) lay(p, item, n) }
  const wear = (p, item) => {
    const slot = E.slotOf(item)
    p.equipment[slot] = { item, qty: 1 }
    if (slot === 'weapon' && E.TWO_HANDED.has(item)) p.equipment.offhand = null
    if (slot === 'offhand' && E.TWO_HANDED.has(p.equipment.weapon?.item)) p.equipment.weapon = null
  }
  const atLeast = (id, p, sk, lvl) => {
    if (E.levelForXp(p.skills[sk] ?? 0) >= lvl) return
    p.skills[sk] = E.XP_TABLE[lvl]; if (id === me) pins[sk] = p.skills[sk]
  }
  const whole = (p) => { p.health = E.maxHealth(p); for (const k of ILLS) delete p[k] }
  const rested = (p) => {
    for (const k of RESTS) delete p[k]
    delete p.lastSwing
  }

  // ---- somebody to try it on
  const beast = (type, at) => {
    const id = hex(), s = { ...get(), mobs: { ...get().mobs } }
    const face = FACES.includes(type)
    E.addMob(s, id, face ? 'incursion' : type, at.x, at.y)
    if (face) {
      // sized to you and come for you, as stepEvents does it in the world
      const m = s.mobs[id], ev = g.events ?? {}, n = E.levelForXp(s.players[me].skills.prowess ?? 0)
      m.maxHealth = m.health = Math.round(E.MOB_STATS.incursion.maxHealth + n * (ev.hpPerCombat ?? 3))
      m.def = Math.round(E.MOB_STATS.incursion.def + n * (ev.defPerCombat ?? 0.4))
      m.mad = me; m.leash = ev.leashTiles ?? 40; m.face = type
      m.goneBy = s.tick + Math.max(ev.lifetimeTicks ?? 900, m.maxHealth * 3)
    }
    set(s); return id
  }
  const calling = () => {
    if (mate && get().players[mate.playerId]) return
    mate = E.generateIdentity()
    const s = { ...get(), players: { ...get().players }, names: { ...get().names } }
    const at = across(s.players[me], 1, open()) ?? s.players[me]
    E.addPlayer(s, mate.playerId, at.x, at.y)
    const p = s.players[mate.playerId]
    p.name = 'companion'; s.names.companion = mate.playerId
    for (const k of E.SKILLS) p.skills[k] = E.XP_TABLE[100]
    p.health = E.maxHealth(p); p.gold = 10000; p.look = 5
    wear(p, 'steel-sword'); wear(p, 'steel-plate')
    set(s)
  }
  /** stand the one it is done to `d` tiles off the one who does it */
  const face = (who, on, d) => {
    const a = idOf(who)
    if (foe) { put('mobs', foe, null); foe = null; letGo() }
    if (on === 'mate' || who === 'mate') {
      calling()
      const at = get().players[a], f = E.inWilds(g, at.x, at.y) && across(at, d, open())
      if (!f || !E.inWilds(g, f.x, f.y)) {
        const c = wildField()
        if (!c) { said('There is no open ground in the Wilds to stand two people on.'); return null }
        move(idOf(who), c)
        said('You are both in the Wilds now, where one citizen may strike another.')
      }
      const b = who === 'mate' ? me : mate.playerId
      move(b, across(get().players[idOf(who)], d, open()))
      body(b, (p) => { whole(p); p.lastInput = get().tick })
      return b
    }
    const at = across(get().players[a], d, open())
    if (!at) { said('There is no room here to stand anything.'); return null }
    return (foe = beast(on, at))
  }
  const reachFor = (w) => w.ranged ? Math.max(2, (w.reach ?? 4) - 2) : 1

  const armed = (id, weapon) => body(id, (p) => {
    const w = E.WEAPONS[weapon] ?? {}
    wear(p, weapon)
    for (const [sk, n] of Object.entries(E.WIELD_REQS[weapon] ?? {})) atLeast(id, p, sk, n)
    if (w.powder) want(p, 'shot', 100)
    else if (w.selfAmmo && !w.noAmmo) want(p, weapon, 10)
    else if (w.ranged && !w.selfAmmo && !w.noAmmo) want(p, 'arrows', 100)
    if (w.fuel) want(p, w.fuel, 8)
    rested(p); if (p.health < E.maxHealth(p)) whole(p)
    p.action = null
  })

  // told to fight, follow or stand, the companion leaves off walking about
  const mateSays = (f) => { if (['attackp', 'stop', 'follow'].includes(f.type)) gait = null; mateDeeds.push(f) }

  // ---- somebody who will not stand still
  //
  // A citizen who is struck turns and fights, and one who is walking off is
  // pressing a step every interval. So that is what the companion does: a
  // signed step each interval, which the engine takes or refuses as it would
  // anybody's.
  const EIGHT = [...WAYS, [1, 1], [1, -1], [-1, 1], [-1, -1]]
  const PACES = 4                    // tiles each way, walking to and fro
  const RUN = 6, BREATH = 3          // running off, and the stop that lets a bow be tried again
  const walkOn = () => {
    const s = get(), c = s.players[mate.playerId], at = s.players[me], ok = open()
    const can = ([dx, dy]) => ok(c.x + dx, c.y + dy) && E.inWilds(g, c.x + dx, c.y + dy)
    if (gait.how === 'pace') {
      // stood somewhere new, the walk is measured from there
      const off = gait.home && Math.max(Math.abs(c.x - gait.home.x), Math.abs(c.y - gait.home.y))
      if (!gait.home || off > PACES) {
        gait.home = { x: c.x, y: c.y }
        gait.way = Math.abs(c.x - at.x) >= Math.abs(c.y - at.y) ? [0, 1] : [1, 0]    // across the line of fire
      }
      const [dx, dy] = gait.way
      const far = Math.max(Math.abs(c.x + dx - gait.home.x), Math.abs(c.y + dy - gait.home.y)) > PACES
      if (far || !can(gait.way)) gait.way = [-dx || 0, -dy || 0]
      return can(gait.way) ? gait.way : null
    }
    gait.n = (gait.n + 1) % (RUN + BREATH)
    if (gait.n >= RUN) return null
    const away = ([dx, dy]) => Math.hypot(c.x + dx - at.x, c.y + dy - at.y)
    return EIGHT.filter(can).sort((a, b) => away(b) - away(a))[0] ?? null
  }

  // ---- a fight to a finish
  //
  // The companion stands off, waits for the first deed pressed, and then fights
  // by the style asked for. Each interval they sign ONE deed, the first of what
  // they would like to do that the engine will have, so they can do nothing a
  // citizen could not. They eat nothing.
  const DUEL_FIELD = 10, DUEL_LOST = 25
  const CHASED = 6, AT_BAY = 4       // steps before they turn on whoever is at their heels, and how long they stay turned
  let duel = null
  const swearMate = (lvl) => body(mate.playerId, (p) => {
    for (const k of E.SKILLS) p.skills[k] = E.XP_TABLE[lvl]
  })
  const duelOver = () => {
    if (!duel) return
    duel = null
    if (mate && get().players[mate.playerId]) { swearMate(100); body(mate.playerId, (p) => { p.action = null }) }
  }
  const duelDeed = () => {
    const s = get(), c = s.players[mate.playerId], at = s.players[me], ok = open()
    const w = E.WEAPONS[c.equipment.weapon?.item] ?? {}, mine = E.WEAPONS[at.equipment.weapon?.item] ?? {}
    const far = (x, y) => Math.max(Math.abs(x - at.x), Math.abs(y - at.y)), d = far(c.x, c.y)
    if (d > DUEL_LOST) { said('You have left the fight.'); duelOver(); return null }
    const ready = s.tick + 1 - (c.lastSwing ?? -64) >= (w.every ?? 2)
    const steps = (way) => EIGHT.filter(([dx, dy]) => ok(c.x + dx, c.y + dy) && E.inWilds(g, c.x + dx, c.y + dy)
        && Math.sign(far(c.x + dx, c.y + dy) - d) === way)
      .map(([dx, dy]) => [way * Math.hypot(c.x + dx - at.x, c.y + dy - at.y), dx, dy])
      .sort((a, b) => b[0] - a[0]).map(([, dx, dy]) => ({ type: 'move', dx, dy }))
    const want = [], on = { targetId: me }
    // backing away: off between blows, and off again at once from anybody who
    // has come right up, until it is plain they cannot be shaken
    if (duel.ran >= CHASED) { duel.ran = 0; duel.turned = s.tick + AT_BAY }
    const shoots = w.ranged || duel.spells
    if (duel.how === 'away' && s.tick >= duel.turned && ((d <= 2 && !ready) || (shoots && d <= 1 && duel.ran < CHASED))) want.push(...steps(1))
    if (duel.spells) {
      const mark = (k) => (at[k] ?? 0) > s.tick
      if (c.health < E.maxHealth(c) * 0.7) want.push({ type: 'taking', ...on })
      if (!mark('rottingUntil')) want.push({ type: 'rot', ...on })
      if (!mark('witheredUntil')) want.push({ type: 'withering', ...on })
      want.push({ type: 'waking', ...on }, { type: 'taking', ...on })
    }
    // a spear is brought right up to a bow, where the bow is weak
    if (duel.how === 'close' && d > 1 && mine.ranged && !w.ranged && !duel.spells && s.tick - (at.lastStep ?? -9) > 1) want.push(...steps(-1))
    if (ready && duel.gambits && w.gambit && (!duel.opened || at.health * 3 <= E.maxHealth(at))) want.push({ type: 'gambit', ...on })
    if (c.action?.targetId !== me) want.push({ type: 'attackp', ...on })
    if (duel.how !== 'stand' && d > (duel.spells ? 3 : w.reach ?? 1)) want.push(...steps(-1))
    for (const f of want) {
      const signed = E.signInput({ worldId: wid, playerId: mate.playerId, tick: s.tick, ...f }, mate.privateKey)
      if (!E._phase2Testing.validInput(s, signed)) continue
      if (f.type !== 'move') duel.ran = 0
      else if (far(c.x + f.dx, c.y + f.dy) > d) duel.ran++
      if (f.type === 'gambit') duel.opened = true
      return signed
    }
    return null
  }

  const OPS = {
    duel: ({ weapon, spells = false, lvl = 100, wear: dress = 'same', how = 'close', gambits = true, apart = 5 }) => {
      calling()
      if (foe) { put('mobs', foe, null); foe = null }
      const c = wildField(DUEL_FIELD)
      if (!c) { said('There is no open ground in the Wilds to stand two people on.'); return }
      const id = mate.playerId, ok = open()
      const spot = (x) => near(x, c.y, 6, ok)
      gait = null; mateDeeds = []; duel = null
      move(me, spot(c.x - (apart >> 1))); OPS.clear()
      const p0 = get().players[me]
      move(id, near(p0.x + apart, p0.y, 6, open()))
      swearMate(lvl)
      body(id, (p) => {
        p.inventory = p.inventory.map(() => null)
        p.equipment.weapon = null
        if (dress !== 'own') for (const k of Object.keys(p.equipment)) p.equipment[k] = null
        if (dress === 'same') for (const [k, v] of Object.entries(p0.equipment)) if (k !== 'weapon' && v) p.equipment[k] = { ...v }
        if (spells) { p.book = 'barrow'; lay(p, 'sigil', 200) }
      })
      armed(id, spells ? 'bone-staff' : weapon)
      if (p0.equipment.weapon) armed(me, p0.equipment.weapon.item)
      for (const q of [me, id]) body(q, (p) => {
        whole(p); rested(p); p.action = null; p.trade = null; p.lastInput = get().tick
        if (q === me && ['bone-staff', 'wand', 'goo-staff'].includes(p.equipment.weapon?.item)) want(p, 'sigil', 50)
      })
      duel = { how, spells, gambits, lvl, ran: 0, turned: 0, opened: false, began: null, skills: get().players[id].skills }
    },
    undo: () => duelOver(),
    // ---- what you are
    empty: () => body(me, (p) => { p.inventory = p.inventory.map(() => null) }),
    give: ({ item, qty = 1 }) => body(me, (p) => lay(p, item, Math.max(1, Math.min(qty, E.STACKABLE.has(item) ? 1e5 : p.inventory.length)))),
    strip: () => body(me, (p) => { for (const k of Object.keys(p.equipment)) p.equipment[k] = null }),
    level: ({ skill, lvl, edge }) => body(me, (p) => {
      for (const sk of skill === 'all' ? E.SKILLS : [skill]) {
        if (!E.SKILLS.includes(sk)) continue
        // `edge` is one short of the next, so the next deed is a level gained
        const now = E.levelForXp(p.skills[sk] ?? 0)
        p.skills[sk] = edge ? E.XP_TABLE[Math.min(now + 1, E.XP_TABLE.length - 1)] - 1
          : lvl <= 1 ? 0 : E.XP_TABLE[lvl]
        pins[sk] = p.skills[sk]
      }
      // a calling wants its level: one put back down below it is unsworn
      if (p.calling && E.levelForXp(p.skills[E.SWORN[p.calling].skill] ?? 0) < E.SWEAR_LEVEL) unswear(p)
      p.health = Math.min(p.health, E.maxHealth(p))
    }),
    calling: ({ to }) => body(me, (p) => {
      unswear(p)
      if (to && E.SWORN[to]) { atLeast(me, p, E.SWORN[to].skill, E.SWEAR_LEVEL); p.calling = to }
      p.health = E.maxHealth(p)
    }),
    walked: ({ countries }) => body(me, (p) => { p.walked = [...new Set(countries)].sort().slice(0, 16) }),
    gold: ({ n }) => body(me, (p) => { p.gold = n }),
    book: ({ to }) => body(me, (p) => { p.book = to }),
    heal: () => body(me, (p) => { whole(p); rested(p) }),
    hurt: () => body(me, (p) => { p.health = Math.max(1, Math.floor(E.maxHealth(p) / 4)) }),
    flag: ({ name, on }) => { if (name in flags) flags[name] = !!on },

    // ---- a gambit or a blow, with everything it asks for already in hand
    gambit: ({ weapon, on = 'dummy', who = 'me' }) => {
      if (who === 'mate') calling()
      const w = E.WEAPONS[weapon]; if (!w) return
      armed(idOf(who), weapon)
      const it = face(who, who === 'mate' ? 'me' : on, reachFor(w)); if (!it) return
      if (who === 'mate') mateSays({ type: w.gambit ? 'gambit' : 'attackp', targetId: it })
    },
    // ---- a spell, the same
    spell: ({ sp, on = 'dummy', who = 'me' }) => {
      if (who === 'mate') calling()
      const id = idOf(who), staff = sp.wand ?? sp.hands?.[0]
      if (sp.on === 'item' && !E.inWilds(g, get().players[id].x, get().players[id].y)) {
        // the working is done in a town or in the Wilds, never at the spawn
        const c = wildField(); if (c) { move(id, c); said('You are in the Wilds now: this is not done at the spawn.') }
      }
      body(id, (p) => {
        if (staff && !(sp.hands ?? [staff]).includes(p.equipment.weapon?.item)) wear(p, staff)
        for (const [sk, n] of Object.entries(E.WIELD_REQS[p.equipment.weapon?.item] ?? {})) atLeast(id, p, sk, n)
        atLeast(id, p, 'sorcery', sp.lvl)
        want(p, 'sigil', Math.max(sp.sigils, 5))
        if (sp.on === 'item') want(p, 'iron-sword', 1)
        p.book = sp.book; rested(p); p.action = null
        for (const k of ILLS) delete p[k]
        p.health = sp.v === 'mend' || sp.v === 'taking' ? Math.max(1, E.maxHealth(p) >> 1) : E.maxHealth(p)
      })
      let target = id
      if (sp.on === 'pile') {
        const s = get(), at = across(s.players[id], 2, open()) ?? s.players[id]
        target = 'g' + s.tick + '-' + id + '-s' + (++nth)
        put('ground', target, { item: 'steel-sword', qty: 1, x: at.x, y: at.y, by: id, expiresAt: s.tick + 100 })
      } else if (sp.on === 'citizen' || sp.on === 'any') {
        target = face(who, sp.on === 'citizen' ? 'mate' : on, Math.max(1, (sp.reach ?? 2) - 1)); if (!target) return
        if (sp.v === 'mendp') body(target, (p) => { p.health = E.maxHealth(p) >> 1 })
      }
      if (who !== 'mate') return
      mateSays(sp.on === 'self' ? { type: 'cast', spell: sp.v }
        : sp.on === 'pile' ? { type: sp.v, groundId: target }
        : sp.on === 'item' ? { type: 'transmute', slot: get().players[id].inventory.findIndex((sl) => sl?.item === 'iron-sword') }
        : sp.v === 'still' || sp.v === 'mendp' ? { type: sp.v, target } : { type: sp.v, targetId: target })
    },

    // ---- work: the scene, the things and the levels, and the press left to you
    work: ({ k, recipe, sites, countries }) => {
      const w = k === 'smith' ? { k, stand: 'anvil', recipe } : WORK.find((q) => q.k === k); if (!w) return
      const make = w.recipe && E.RECIPES[w.recipe]; if (w.recipe && !make) return
      unstand()
      if (w.mate) calling()
      const land = E.TERRAINS[g.worldGenerator]
      let at = null, put1 = null
      if (w.span) {
        // the table of the ground does not carry the crossings, and the window knows them
        if (land && !land.spanSites && sites) land.spanSites = () => sites
        const site = land?.spanSites?.(g)[0]
        if (!site) { said('No bridge can be built on this island.'); return }
        for (const [id, n] of Object.entries(get().nodes)) if (n.x === site.x && n.y === site.y && /^span/.test(n.type)) put('nodes', id, null)
        put1 = site
        // the first plank is laid standing in the water, and the rest from the bank
        at = w.stand && site.from ? { x: site.x + site.from.dx, y: site.y + site.from.dy } : site
      } else if (w.go) {
        const f = nearest(w.go, w.kind); if (!f) { said('Nowhere to stand beside one of those.'); return }
        at = f.to; put('nodes', f.id, { ...f.n, depletedUntil: 0 })
        for (const [id, n] of hoards) if (id === f.id) put('nodes', id, structuredClone(n))
      } else if (w.flag) {
        const s = get(), p = s.players[me], far = (m) => Math.max(Math.abs(m.x - p.x), Math.abs(m.y - p.y))
        const m = [...(s.markers ?? [])].sort((a, b) => far(a) - far(b))[0]
        at = m && (near(m.x, m.y, 6, (x, y) => (x !== m.x || y !== m.y) && open()(x, y)))
        if (!at) { said('There is no flag standing. Try again in a moment.'); return }
      } else if (w.road) {
        const road = (x, y) => land.road(g, x, y)
        at = bench((x, y) => !road(x, y) && WAYS.some(([dx, dy]) => road(x + dx, y + dy)))
      } else if (w.shore) {
        at = bench((x, y) => WAYS.some(([dx, dy]) => E.isWaterAt(get(), x + dx, y + dy)))
      } else {
        if (w.wilds && !E.inWilds(g, get().players[me].x, get().players[me].y)) { const c = wildField(); if (c) move(me, c) }
        if (w.stand || w.clear || w.mate) at = bench(w.wilds ? (x, y) => E.inWilds(g, x, y) : undefined)
      }
      if (at) move(me, at)
      else if (w.stand || w.road || w.shore) { said('There is no room here to stand anything.'); return }
      if (w.stand) standUp(w, put1 ?? beside(at, open()))
      if (w.mate) {
        // a name is cut on a stone with both of them standing at it
        const st = w.kind === 'grave' && nearest('landmark', 'grave').n
        move(mate.playerId, (st && beside(st, open())) || across(get().players[me], 1, open()))
        body(mate.playerId, (p) => { whole(p); delete p.calling; p.lastInput = get().tick })
      }
      const called = get().players[me].name
      if (w.named && !called) put('names', 'tester', me)
      body(me, (p) => {
        p.action = null; whole(p); rested(p)
        if (w.named) p.name ??= 'tester'
        p.inventory = p.inventory.map(() => null)
        for (const [item, qty] of Object.entries(make ?? w.pack ?? {})) lay(p, item, qty)
        const levels = { ...w.need, ...(make ? g.gearReqs?.smith?.[w.recipe] ?? E.SMITH_REQS[w.recipe] : {}) }
        for (const it of [w.hold, w.wear]) if (it) {
          wear(p, it); Object.entries(E.WIELD_REQS[it] ?? {}).forEach(([sk, n]) => atLeast(me, p, sk, n))
        }
        for (const [sk, n] of Object.entries(levels)) atLeast(me, p, sk, n)
        if (w.bare) for (const sl of ['head', 'body', 'legs', 'offhand']) p.equipment[sl] = null
        if (w.hurt) p.health = Math.max(1, E.maxHealth(p) >> 2)
        p.gold = Math.max(p.gold ?? 0, w.gold ?? 10000)
        p.consignment = null; delete p.brewing
        if (w.go === 'hoard') delete p.barrowed
        if (w.winter) delete p.keepsakes
        if (w.ready) { unswear(p); for (const k of E.SKILLS) atLeast(me, p, k, E.SWEAR_LEVEL); p.walked = [...new Set(countries ?? p.walked ?? [])].sort().slice(0, 16) }
        if (w.master) { unswear(p); const [c, d] = Object.entries(E.SWORN)[0]; atLeast(me, p, d.skill, E.MASTERY); p.calling = c; delete p.apprentices }
        if (w.sealed) {
          const here = nearest('store').id, from = Object.keys(get().nodes).find((id) => get().nodes[id].type === 'store' && id !== here)
          p.consignment = { from, route: [here], leg: 1, items: p.inventory.map((_, i) => i < 3 ? { item: 'logs', qty: 1 } : null) }
        }
      })
      if (w.age) OPS.time({ n: w.age + 1 })
      if (w.winter) {
        let n = 0
        while (n < 400 && !E.midwinterOf(g, get().tick + n * 86400)) n++
        if (n) { OPS.time({ n: n * 86400 }); said('It is midwinter now.') }
      }
      if (w.then ?? (k === 'smith')) said(w.then ?? 'Press the anvil.')
    },
    unwork: () => unstand(),

    // ---- beasts
    beast: ({ type, d = 2 }) => {
      if (!E.MOB_STATS[type] && !FACES.includes(type)) return
      const at = across(get().players[me], d, open())
      if (!at) { said('There is no room here to stand anything.'); return }
      beast(type, at)
    },
    clear: () => {
      const s = get(), at = s.players[me], mobs = {}
      for (const [id, m] of Object.entries(s.mobs))
        if (!id.startsWith(PEN_ID) && Math.max(Math.abs(m.x - at.x), Math.abs(m.y - at.y)) > 20) mobs[id] = m
      foe = null; set({ ...s, mobs }); letGo()
    },

    // ---- the companion
    mate: ({ what, item }) => {
      if (what === 'away') {
        if (!mate) return
        const s = { ...get(), players: { ...get().players }, names: { ...get().names } }
        delete s.players[mate.playerId]; delete s.names.companion
        set(s); mate = null; mateDeeds = []; gait = null; letGo(); return
      }
      calling()
      const id = mate.playerId, at = get().players[me]
      if (what === 'come') { gait = null; const f = across(at, 1, open()); if (f) move(id, f) }
      else if (what === 'wear') body(id, (p) => wear(p, item))
      else if (what === 'strip') body(id, (p) => { for (const k of Object.keys(p.equipment)) p.equipment[k] = null })
      else if (what === 'hurt') body(id, (p) => { p.health = E.maxHealth(p) >> 2 })
      else if (what === 'heal') body(id, (p) => { whole(p); rested(p) })
      else if (what === 'strike') {
        const w = E.WEAPONS[get().players[id].equipment.weapon?.item] ?? {}
        const it = face('mate', 'me', reachFor(w)); if (it) mateSays({ type: 'attackp', targetId: it })
      } else if (what === 'pace' || what === 'run') {
        if (face('me', 'mate', 4)) gait = { how: what, n: -1 }
      } else if (what === 'stop') mateSays({ type: 'stop' })
      else if (what === 'follow') mateSays({ type: 'follow', targetId: me })
    },

    // ---- where you are
    go: ({ x, y }) => { const at = near(x, y, 30, open()); if (at) move(me, at) },
    wilds: () => { const c = wildField(); if (c) move(me, c) },
    kind: ({ type, kind }) => {
      const s = get(), at = s.players[me], ok = open()
      const all = Object.values(s.nodes).filter((n) => n.type === type && (!kind || n.kind === kind))
        .map((n) => [Math.max(Math.abs(n.x - at.x), Math.abs(n.y - at.y)), n]).sort((a, b) => a[0] - b[0])
      // the next one along when the nearest is the one already stood beside
      const order = [...all.filter((r) => r[0] > 1), ...all.filter((r) => r[0] <= 1)]
      for (const [, n] of order) for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]])
        if (ok(n.x + dx, n.y + dy)) { move(me, { x: n.x + dx, y: n.y + dy }); return }
      said('Nowhere to stand beside one of those.')
    },

    // ---- the clock. Fires, crops and brews are all aged by the interval they
    // began, so moving the count on is the same to them as waiting.
    time: ({ n }) => {
      const s = get(), tick = s.tick + n, players = { ...s.players }
      for (const id of [me, mate?.playerId]) if (players[id]) players[id] = { ...players[id], lastInput: tick }
      clearDeeds(); set({ ...s, tick, players })
    },
  }
  function unswear (p) { for (const k of ['calling', 'sworn', 'sworn_by']) delete p[k] }

  let before = null, mateWas = null, groundWas = {}
  return {
    get mate () { return mate?.playerId ?? null },
    op: (m) => {
      const f = Object.hasOwn(OPS, m.op) && OPS[m.op]; if (!f || !get().players[me]) return
      if (['mate', 'gambit', 'spell', 'go', 'wilds', 'kind', 'time', 'beast', 'work'].includes(m.op)) duelOver()   // another scene is being set
      f(m)
    },
    /** before an interval: what the companion does in it, and what need not be waited for */
    before (pressed) {
      const s = get(), kept = (p) => p && structuredClone(p)     // a death empties the very pack and slots it was handed
      before = kept(s.players[me]); mateWas = mate && kept(s.players[mate.playerId]); groundWas = s.ground
      if (flags.restless && !duel) body(me, (p) => {
        for (const k of RESTS) delete p[k]
        if ((p.lastSwing ?? 0) >= s.tick) delete p.lastSwing   // spent into the future by a gambit
      })
      const ins = [], c = mate && s.players[mate.playerId]
      if (!c) return ins
      if (duel) {
        if (duel.began === null && !pressed) return ins         // they begin when you do
        duel.began ??= s.tick
        const f = duelDeed()
        return f ? [f] : ins
      }
      // at a table the companion puts gold down and agrees to whatever is offered
      const mine = s.players[me]
      if (!mateDeeds.length && mine?.trade?.with === mate.playerId) {
        if (c.trade?.with !== me) mateDeeds.push({ type: 'trade', with: me, slots: [], gold: 100 })
        else if (mine.trade.settled && !c.trade.settled) mateDeeds.push({ type: 'settle', items: mine.trade.items, gold: mine.trade.gold })
      } else if (c.trade) mateDeeds.push({ type: 'untrade' })
      const step = gait && !mateDeeds.length && !c.trade && c.health > 0 ? walkOn() : null
      const f = mateDeeds.shift() ?? (step ? { type: 'move', dx: step[0], dy: step[1] } : null) ?? (gait && c.action ? { type: 'stop' } : null) ?? (s.tick - c.lastInput > 200 ? { type: 'stop' } : null)
      if (f) ins.push(E.signInput({ worldId: wid, playerId: mate.playerId, tick: s.tick, ...f }, mate.privateKey))
      return ins
    },
    /** and after it: nobody who may not die is dead, and no level asked for is taken back */
    after () {
      if (duel && duel.began !== null && before && mateWas) {
        const fell = (id, was) => { const p = get().players[id]; return !p || p.health <= 0 || p.deadUntil > get().tick || (p.deaths ?? 0) > (was.deaths ?? 0) }
        const mine = fell(me, before), theirs = fell(mate.playerId, mateWas)
        if (mine || theirs) {
          const left = (id) => Math.max(0, get().players[id]?.health ?? 0)
          post({ t: 'duel', won: mine && theirs ? 'both' : theirs ? 'me' : 'mate', left: mine && theirs ? 0 : left(theirs ? me : mate.playerId),
            took: get().tick - duel.began, at: get().tick })
          // whoever fell is stood up again where they were, with what they had
          for (const [id, was, down] of [[me, before, mine], [mate.playerId, mateWas, theirs]]) {
            const p = down ? { ...was } : { ...get().players[id] }
            whole(p); p.action = null; p.lastInput = get().tick; put('players', id, p)
          }
          const s = { ...get(), ground: { ...get().ground } }      // and it is not lying there as well
          for (const [k, h] of Object.entries(s.ground)) if (!groundWas[k] && (h.by === me || h.by === mate.playerId)) delete s.ground[k]
          set(s); clearDeeds(); duelOver()
        } else if (get().players[mate.playerId].skills !== duel.skills) body(mate.playerId, (p) => { p.skills = { ...duel.skills } })
      }
      const now = get().players[me]
      if (flags.deathless && before && now && (now.health <= 0 || now.deadUntil > get().tick)) {
        const p = { ...before }; whole(p); p.action = null
        put('players', me, p)
        said('That would have killed you. You are whole again, because dying is off.')
      }
      // one who is there to be shot at is stood up again where they fell
      const was = gait && mateWas, c = was && get().players[mate.playerId]
      if (c && (c.health <= 0 || c.deadUntil > get().tick)) {
        const q = { ...was }; whole(q); q.action = null; q.lastInput = get().tick
        put('players', mate.playerId, q)
        said('That would have killed the companion. They are whole again, and still moving.')
      }
      const p = get().players[me]
      if (p && Object.entries(pins).some(([k, xp]) => (p.skills[k] ?? 0) < xp))
        body(me, (q) => { for (const [k, xp] of Object.entries(pins)) q.skills[k] = Math.max(q.skills[k] ?? 0, xp) })
    },
  }
}

/** the practice world itself: a state, a queue, and somebody to tell */
export function makeNought ({ E, state, key, post, sandbox = false }) {
  const wid = E.worldId(state.genesis), me = key.playerId
  const tell = makeTeller()
  let inputs = [], held = null, stumbled = false
  const say = () => post({ t: 'state', d: tell(state) })

  const sand = sandbox ? makeSandbox({ E, me, wid, post, get: () => state, set: (s) => { state = s },
    clearDeeds: () => { inputs = []; held = null } }) : null

  // a resident's input: signed with the local body's key, queued for the next
  // local interval, and never sent anywhere.
  //
  // ONE DEED AN INTERVAL, HERE AS THERE. Two signed for the same interval are a
  // forked pair and the engine drops both, so a butt pressed and then the
  // ground inside one second did neither. In Tallyholm the allocator spaces
  // them out. A deed beats a step, a step never beats a deed, and the last of
  // two deeds waits for the next interval.
  function deed (f) {
    if (inputs.length) {
      const step = (t) => t === 'move' || t === 'walk'
      if (step(f.type)) return
      if (!step(inputs[0].type)) { held = f; return }
      inputs = []
    }
    try {
      inputs.push(E.signInput({ worldId: wid, playerId: me, tick: state.tick, ...f }, key.privateKey))
    } catch (e) { post({ t: 'err', text: 'Nought refused that: ' + e.message }) }
  }

  // one interval, privately
  function tick (quiet) {
    const ins = inputs
    try {
      // ONLY CLEAR THE QUEUE ON SUCCESS. This used to empty `inputs` before the
      // call, so a tick that threw swallowed whatever the person had just done
      // -- which is why a stumbling Nought also felt like a Nought you could
      // not move in, even though only one interval in ten was failing.
      const theirs = sand ? sand.before(ins.length > 0) : []
      state = E.nextState(state, theirs.length ? [...ins, ...theirs] : ins)
      inputs = []
      if (sand) sand.after()
      if (held) { const h = held; held = null; deed(h) }
    } catch (e) {
      if (!stumbled) {
        stumbled = true
        const bad = badPath(state, 'state')
        ins.forEach((i, n) => badPath(i, 'input[' + n + ']', bad))
        post({ t: 'err', text: 'Nought stumbled: ' + e.message + ' ('
          + (bad.length ? 'the offending value is at ' + bad.join(' and ') : 'nothing in the state looks wrong') + ')' })
      }
      inputs = []           // a poisoned input must not be retried forever
    }
    if (quiet !== true) say()
  }

  // §0h: THE HAND THAT GIVES. The window decides what may be given and says so;
  // this only lays it on the body. ON A FRESH COPY OF THE BODY, because the
  // engine remembers a citizen's bytes by the object they were, and one written
  // into afterwards is remembered as they were before.
  function kit ({ wear, take }) {
    const was = state.players[me]
    if (!was) return
    const p = { ...was, equipment: { ...was.equipment, ...wear }, inventory: [...was.inventory] }
    if (take) {
      const free = p.inventory.findIndex((sl) => !sl)
      if (free === -1) return
      p.inventory[free] = take
    }
    state = { ...state, players: { ...state.players, [me]: p } }
    say()
  }

  // the sandbox's hand, where there is a sandbox; anywhere else it is no hand
  function set (m) {
    if (!sand) return
    try { sand.op(m) } catch (e) { post({ t: 'err', text: 'the sandbox could not do that: ' + e.message }) }
    say()
  }

  // the table of the ground says nothing of water, and a buck wants water
  // beside it: the window knows every wet tile, so it says
  function wet (tiles) {
    const g = state.genesis, land = E.TERRAINS[g.worldGenerator]
    if (land && tiles?.length === g.worldW * g.worldH)
      land.water = (_, x, y) => x >= 0 && y >= 0 && x < g.worldW && y < g.worldH && tiles[y * g.worldW + x] === 1
  }
  return { me, tick, deed, kit, say, set, wet, get mate () { return sand?.mate ?? null }, get state () { return state }, get queue () { return inputs } }
}

// §63: WHAT THE PLACES ARE CALLED, so a keeper here says "at Millbrook" as one
// in Tallyholm does. The table carries the ground and not the names; the window
// was told the towns and the locales, and sends them along with a word to a
// keeper. Answered in the generator's order (placeOf): a town, then the
// smallest locale that holds the tile, then the country.
let names = { towns: [], locales: [], countries: {} }
function placeOf (T, g, x, y) {
  for (const t of names.towns)
    if (t.name && Math.abs(x - t.x) <= (t.w >> 1) + 3 && Math.abs(y - t.y) <= (t.h >> 1) + 3)
      return { name: t.name, country: false }
  let best = null
  for (const L of names.locales) {
    const dx = (x - L.x) / L.rx, dy = (y - L.y) / L.ry
    if (dx * dx + dy * dy <= 1 && (!best || L.rx * L.ry < best.rx * best.ry)) best = L
  }
  if (best) return { name: best.name, country: false }
  const r = names.countries[T.country(g, x, y)]
  return r ? { name: r, country: true } : null
}

/** fetch the founding, build it, and stand somebody in it */
async function openNought ({ at, gold, pack, worn, sandbox }, post) {
  const mod = await import('./engine-browser.mjs')
  const E = await mod.loadEngine('/engine.js')
  // THE GROUND FIRST. The engine fails closed on an unregistered generator --
  // every tile reads as blocked -- so a Nought without this is an island
  // nobody can take one step on.
  const [tRes, mRes, res] = await Promise.all(['terrain.bin', 'terrain.json', 'world.json']
    .map((f) => fetch(at + f, { cache: 'no-cache' })))
  if (!tRes.ok || !mRes.ok || !res.ok) throw new Error('the founding was not served')
  const tMeta = await mRes.json()
  mod.registerTerrainTable(E, mod.parseTerrainTable(await tRes.arrayBuffer(), tMeta))
  const T = E.TERRAINS?.[tMeta.generator]
  if (T) T.place = (g, x, y) => placeOf(T, g, x, y)
  const state = await res.json()
  // §0: CHECK WHAT WE WERE HANDED. A practice world is a different world by
  // id, and a pillar that served the REAL founding here would have this
  // window quietly running a private copy of Tallyholm and calling it
  // practice. Refuse it rather than render it.
  if (!E.isNought(state)) throw new Error('that pillar served the world itself, not a practice of it')
  // §0a: THIS WINDOW writes the notice into the world, not the pillar. A
  // pillar that served an unmarked founding cannot strip it, because it was
  // never the pillar's to strip: every signpost on the island and every
  // crier in every town will say where you are, in the same place a citizen
  // already looks to find out where they are.
  E.markNoughtWorld(state)
  const key = E.generateIdentity(), sp = E.spawnOf(state.genesis)
  E.addPlayer(state, key.playerId, sp.x, sp.y)
  const p = state.players[key.playerId]
  pack.forEach(([item, qty], i) => { if (i < p.inventory.length) p.inventory[i] = { item, qty } })
  p.gold = gold
  for (const [where, item] of Object.entries(worn)) if (where in p.equipment) p.equipment[where] = { item, qty: 1 }
  E.nameNoughtBody(state, key.playerId)   // §0a: the body says what it is, wherever a name is drawn
  return makeNought({ E, state, key, post, sandbox: sandbox === true })
}

/** one door for both homes: feed it what the page says, it posts what happened */
export function runNought (post) {
  let n = null, timer = null, pace = 1
  return async (m) => {
    if (m.t === 'open') {
      try { n = await openNought(m, post) }
      catch (e) { post({ t: 'failed', text: e.message }); return }
      post({ t: 'born', me: n.me })
      n.say()
      // §0: the SAME interval as the world. Nought running faster than
      // Tallyholm taught a newcomer a rhythm they would have to unlearn on
      // arrival, which is the one thing a practice world must never do.
      // Only the sandbox may hurry it, and only when asked.
      timer = setInterval(() => { for (let i = 0; i < pace; i++) n?.tick(i < pace - 1) }, 1000)
    } else if (m.t === 'close') { clearInterval(timer); n = null }
    else if (!n) return
    else if (m.t === 'deed') { if (m.names) names = m.names; n.deed(m.f) }
    else if (m.t === 'kit') n.kit(m)
    else if (m.t === 'wet') n.wet(m.tiles)
    else if (m.t === 'sandbox') { if (m.op === 'pace') pace = m.n === 10 ? 10 : 1; else n.set(m) }
  }
}

if (typeof WorkerGlobalScope !== 'undefined' && globalThis instanceof WorkerGlobalScope) {
  const hear = runNought((m) => postMessage(m))
  onmessage = (ev) => hear(ev.data)
  postMessage({ t: 'here' })
}
