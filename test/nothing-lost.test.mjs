// EVERY DEED THE WORLD ALLOWS LEAVES A WORLD THAT CAN BE STARTED AGAIN, AND
// NOTHING A CITIZEN HAS IS LOST IN IT.
//
// Found by going through every verb in turn. Each of these either stopped the
// world, left a state `validateState` refuses (so a node that restarted could
// not load it), or took goods and gave nothing back.
import test from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'
import { Tree } from './smt-helper.mjs'

E.initCrypto()
const g = WG.makeExpanse7Genesis('nothing-lost', 'a'.repeat(64), 0)
const W = WG.buildWorld(g)
delete W._composition
const WORLD = E.worldId(g), TICK = 1000000
const gateOf = E._phase2Testing.validInput
const ids = [0, 1, 2, 3, 4].map(() => E.generateIdentity()).sort((a, b) => a.playerId < b.playerId ? -1 : 1)
const [A, B, C, D, F] = ids.map((i) => i.playerId)
const taken = new Set(Object.values(W.nodes).map((n) => n.x + ',' + n.y))
const free = (x, y) => x > 1 && y > 1 && x < g.worldW - 2 && y < g.worldH - 2
  && !WG.blockedAt(g, x, y) && !WG.isWater(g, x, y) && !taken.has(x + ',' + y)
const SIDES = [[0, 1], [1, 0], [-1, 0], [0, -1]]
function beside (type, pred = () => true) {
  for (const [id, n] of Object.entries(W.nodes)) {
    if (n.type !== type || !pred(n)) continue
    for (const [dx, dy] of SIDES) if (free(n.x + dx, n.y + dy)) return { id, n, x: n.x + dx, y: n.y + dy }
  }
  assert.fail('no ' + type)
}
// a patch of open ground four by four, away from everything
const open = (() => {
  for (let y = 120; y < g.worldH - 20; y++) for (let x = 120; x < g.worldW - 20; x++) {
    let ok = true
    for (let j = -1; j < 5 && ok; j++) for (let i = -1; i < 5 && ok; i++) ok = free(x + i, y + j)
    if (ok) return { x, y }
  }
})()
const slot = (it) => it === null ? null : typeof it === 'string' ? { item: it, qty: 1 } : { item: it[0], qty: it[1] }
const full = (...first) => [...first, ...Array(E.INV_SLOTS - first.length).fill('iron-ore')]
function world (people, { nodes = {}, tick = TICK } = {}) {
  const s = structuredClone({ ...W, players: {}, mobs: {}, ground: {} })
  s.tick = tick
  Object.assign(s.nodes, structuredClone(nodes))
  people.forEach((o, i) => {
    E.addPlayer(s, ids[i].playerId, o.x, o.y)
    const p = s.players[ids[i].playerId]
    for (const k of Object.keys(p.skills)) p.skills[k] = E.XP_TABLE[o.lvl ?? 40]
    p.health = E.maxHealth(p); p.lastInput = tick - 50
    ;(o.pack ?? []).forEach((it, j) => { p.inventory[j] = slot(it) })
    if (o.weapon) p.equipment.weapon = { item: o.weapon, qty: 1 }
    Object.assign(p, o.me ?? {})
  })
  assert.equal(E.validateState(s), null, 'the stand itself is sound')
  return s
}
const sign = (s, i, deed) => E.signInput({ worldId: WORLD, playerId: ids[i].playerId, tick: s.tick, ...deed }, ids[i].privateKey)
const may = (s, i, deed) => gateOf(s, sign(s, i, deed))
// play one interval; whatever happens, the world after it has to load
function go (s, ...deeds) {
  const out = E.nextState(s, deeds.map(([i, d]) => sign(s, i, d)))
  assert.equal(E.validateState(out), null)
  return out
}
const count = (s, item) => {
  let n = 0
  const add = (sl) => { if (sl?.item === item) n += sl.qty ?? 1 }
  for (const p of Object.values(s.players)) { p.inventory.forEach(add); (p.consignment?.items ?? []).forEach(add) }
  for (const g2 of Object.values(s.ground)) add(g2)
  return n
}
const archive = (subject, tree = new Tree()) => ({ type: 'archive', subject, path: tree.path(subject) })
const AWAY = { lastInput: TICK - 604801 }

test('a stall or a stone may hold as much coin as a citizen may', () => {
  const s = world([{ ...open }], { nodes: { 'market-x': { type: 'market', x: open.x + 1, y: open.y, by: A, lastUsed: TICK, coin: 5000000 } } })
  assert.equal(E.validateState(s), null)
})

test('a bargain struck as one side changes it does not stop the world', () => {
  for (const [p, q] of [[0, 1], [1, 0]]) {
    const s = world([{ ...open }, { x: open.x + 1, y: open.y }])
    const P = ids[p].playerId, Q = ids[q].playerId
    s.players[P].gold = 9; s.players[Q].inventory[0] = slot('logs')
    s.players[P].trade = { with: Q, slots: [], items: [], gold: 5, settled: false }
    s.players[Q].trade = { with: P, slots: [0], items: [slot('logs')], gold: 0, settled: true }
    const out = go(s, [p, { type: 'settle', items: [slot('logs')], gold: 0 }], [q, { type: 'trade', with: P, slots: [0], gold: 0 }])
    assert.equal(count(out, 'logs'), 1)
    assert.equal(out.players[P].gold + out.players[Q].gold, s.players[P].gold + s.players[Q].gold)
  }
})

test('somebody archived takes nothing else down with them', () => {
  const four = [{ ...open }, { x: open.x + 1, y: open.y, me: AWAY }, { x: open.x, y: open.y + 1 }, { x: open.x + 1, y: open.y + 1 }]
  for (const deed of [[1, { type: 'stop' }], [1, { type: 'move', dx: 1, dy: 0 }],
    [3, { type: 'trade', with: B, slots: [], gold: 0 }], [2, { type: 'follow', targetId: B }]])
    assert.ok(!go(world(four), [0, archive(B)], deed).players[B], deed[1].type)
  // sat at a table with them, and then they are gone
  const s = world(four)
  s.players[D].trade = { with: B, slots: [], items: [], gold: 0, settled: false }
  assert.ok(!go(s, [0, archive(B)]).players[D].trade)
})

test('nobody is archived while something of theirs still stands', () => {
  for (const n of [{ type: 'market', lastUsed: TICK - 10 }, { type: 'watchfire', fuelUntil: TICK + 100 }]) {
    const s = world([{ ...open }, { x: open.x + 1, y: open.y, me: AWAY }], { nodes: { theirs: { ...n, x: open.x + 3, y: open.y + 3, by: B } } })
    assert.ok(!may(s, 0, archive(B)), n.type)
    delete s.nodes.theirs
    assert.ok(may(s, 0, archive(B)))
  }
})

test('a key whose name is still on the roll comes back by restoring, not by being born', () => {
  let s = world([{ ...open }, { x: open.x + 1, y: open.y, me: AWAY }])
  s.players[B].name = 'bede'; s.names.bede = B
  s = go(s, [0, archive(B)])
  s = go(s, [1, { type: 'attend' }])
  s.tick += 700
  assert.ok(!may(s, 1, { type: 'spawn' }))
})

test('a master may take a fourth pupil when three have lapsed', () => {
  const [calling, { skill }] = Object.entries(E.SWORN)[0]
  const s = world([{ ...open }, { x: open.x + 1, y: open.y }, { x: open.x, y: open.y + 1 }, { x: open.x, y: open.y + 2 }, { x: open.x, y: open.y + 3 }])
  const m = s.players[A]
  m.calling = calling; m.skills[skill] = E.XP_TABLE[110]
  m.apprentices = { [C]: TICK - 50000, [D]: TICK - 49000, [F]: TICK - 48000 }
  assert.deepEqual(Object.keys(go(s, [0, { type: 'teach', to: B }]).players[A].apprentices), [B])
})

test('two things taken down in one interval give back both their timber', () => {
  const pot = (dx, by) => ({ type: 'brewpot', x: open.x + dx, y: open.y, by, depletedUntil: 0, lastUsed: TICK })
  const s = world([{ ...open, pack: full() }, { x: open.x + 1, y: open.y, pack: full() }], { nodes: { p0: pot(0, A), p1: pot(1, B) } })
  assert.ok(may(s, 0, { type: 'dismantle', nodeId: 'p0' }))
  const one = go(s, [0, { type: 'dismantle', nodeId: 'p0' }]), both = go(s, [0, { type: 'dismantle', nodeId: 'p0' }], [1, { type: 'dismantle', nodeId: 'p1' }])
  const got = (o, item) => count(o, item) - count(s, item)
  assert.equal(got(one, 'planks'), Math.floor(g.brew.buildPlanks / 2))
  assert.equal(got(both, 'planks'), 2 * got(one, 'planks'))
  assert.equal(got(both, 'iron-ore'), 2 * got(one, 'iron-ore'))
})

test('a full pack is refused before anything is spent', () => {
  const mill = beside('landmark', (n) => n.kind === 'mill'), fire = beside('hearth'), plot = beside('plot')
  assert.ok(!may(world([{ x: mill.x, y: mill.y, pack: full(['grain', 5]) }]), 0, { type: 'grind', slot: 0 }))
  assert.ok(may(world([{ x: mill.x, y: mill.y, pack: full('grain') }]), 0, { type: 'grind', slot: 0 }), 'the last grain leaves its slot')
  assert.ok(!may(world([{ x: fire.x, y: fire.y, pack: full(['flour', 5]) }]), 0, { type: 'cook', slot: 0 }))
  assert.ok(may(world([{ x: fire.x, y: fire.y, pack: full('flour') }]), 0, { type: 'cook', slot: 0 }))
  const sown = (...pack) => world([{ x: plot.x, y: plot.y, pack: full(...pack), me: { crops: { [plot.id]: TICK - 2000 } } }])
  assert.ok(!may(sown(), 0, { type: 'harvest', nodeId: plot.id }))
  assert.ok(may(sown(['grain', 5]), 0, { type: 'harvest', nodeId: plot.id }), 'grain lies on grain')
})

test('a fish salted with a full pack is a salted fish', () => {
  const pan = beside('salt-pan')
  const s = world([{ x: pan.x, y: pan.y, pack: full('raw-fish') }])
  if (!may(s, 0, { type: 'cook', slot: 0 })) return
  const out = go(s, [0, { type: 'cook', slot: 0 }])
  assert.equal(out.players[A].inventory.filter(Boolean).length, E.INV_SLOTS)
})

test('a buck is lifted when the whole catch fits, and its log is never lost', () => {
  const buck = (freeSlots) => world([{ ...open, pack: full().map((x, i) => i < freeSlots ? null : x) }],
    { nodes: { b: { type: 'eel-buck', x: open.x + 1, y: open.y, setAt: TICK - 5000, setBy: A } } })
  assert.ok(!may(buck(1), 0, { type: 'lift', nodeId: 'b' }))
  const s = buck(2), out = go(s, [0, { type: 'lift', nodeId: 'b' }])
  assert.equal(count(out, 'eel'), 2)
  assert.equal(count(out, 'logs'), 1)
})

test('a planted tree that is felled does not stop the world', () => {
  const at = { x: open.x + 1, y: open.y }
  for (let k = 0; k < 600; k++) {   // felling is a roll, and sixty of these once went by without one
    let s = world([{ ...open, weapon: 'iron-hatchet' }],
      { tick: TICK + k * 7, nodes: { gr: { type: 'oak-tree', ...at, grove: true, depletedUntil: 0 } } })
    s = go(s, [0, { type: 'gather', nodeId: 'gr' }])
    for (let i = 0; i < 25 && s.nodes.gr.type === 'oak-tree'; i++) s = go(s)
    if (s.nodes.gr.type === 'grove-plot') { go(go(s)); return }
  }
  assert.fail('it was never felled')
})

test('the dragonbow cannot be sealed away from the dragon', () => {
  const store = beside('store')
  const s = world([{ x: store.x, y: store.y, pack: ['dragonbow', 'raw-fish'] }])
  assert.ok(!may(s, 0, { type: 'consign', slots: [0] }))
  assert.ok(may(s, 0, { type: 'consign', slots: [1] }))
})

test('anything that can be sealed can stand on a cart', () => {
  for (const shelf of [{ ['hood:' + A + ':5']: 1 }, { arrows: 8001 }, { 'raw-fish': 2 }])
    world([{ ...open }], { nodes: { 'cart-1-x': { type: 'cart', x: open.x + 1, y: open.y, by: A, shelf, expiresAt: TICK + 500 } } })
})

test('a well does nothing for the withered', () => {
  const well = beside('well')
  const at = (until) => world([{ x: well.x, y: well.y, me: { health: 10, witheredUntil: until } }])
  assert.ok(!may(at(TICK + 100), 0, { type: 'drink' }))
  assert.ok(may(at(0), 0, { type: 'drink' }))
})

test('marl spread in a young world still sows the row', () => {
  const plot = beside('plot')
  for (const tick of [100, 239]) {
    const s = world([{ x: plot.x, y: plot.y, pack: ['seeds', 'rubble', 'rubble'], me: { lastInput: 0 } }], { tick })
    assert.ok(go(s, [0, { type: 'plant', slot: 0 }]).players[A].crops[plot.id] > 0)
  }
})

test('putting the tool away ends the work', () => {
  const rock = beside('iron-rock')
  let s = world([{ x: rock.x, y: rock.y, weapon: 'iron-pickaxe' }])
  s = go(s, [0, { type: 'gather', nodeId: rock.id }])
  assert.equal(s.players[A].action?.type, 'gather')
  s = structuredClone(s); s.players[A].equipment.weapon = { item: 'iron-dagger', qty: 1 }
  assert.ok(!go(go(s)).players[A].action)
})

// ---- EVERY WAY ONE CITIZEN CAN FELL ANOTHER IS THE SAME DEATH ----
const wild = (() => {
  for (let y = 4; y < g.worldH - 6; y++) for (let x = 4; x < g.worldW - 6; x++)
    if (E.inWilds(g, x, y) && [0, 1, 2, 3].every((i) => free(x + i, y) && free(x + i, y + 1))) return { x, y }
})()
const CASTER = { ...wild, lvl: 50, weapon: 'bone-staff', pack: [...Array(8).fill('sigil')], me: { book: 'barrow', calling: 'sorcerer' } }
const duel = (spell, theirs = {}) => {
  const s = world([CASTER, { x: wild.x + 1, y: wild.y, lvl: 40, pack: [['logs', 1]], ...theirs, me: { health: 1, ...theirs.me } }])
  s.players[A].skills.sorcery = E.XP_TABLE[99]; s.players[A].health = 20
  return s
}
const SPELLS = ['rot', 'taking', 'waking']
// cast until they are down; a spell may roll nought
function fell (s, spell) {
  for (let i = 0; i < 80 && s.players[B].health > 0; i++)
    s = may(s, 0, { type: spell, targetId: B }) ? go(s, [0, { type: spell, targetId: B }]) : go(s)
  assert.equal(s.players[B].health, 0, spell)
  return s
}

test('killed by the barrow book is killed like any other, and wakes again', () => {
  for (const spell of SPELLS) {
    const s0 = duel(spell)
    let s = fell(s0, spell)
    assert.ok(s.players[B].deadUntil > s.tick, spell)
    assert.equal(s.players[B].deaths, 1); assert.equal(s.players[B].wounds, 1)
    assert.equal(s.players[B].inventory.filter(Boolean).length, 0)
    assert.equal(count(s, 'logs'), 1, 'it lies where they fell')
    for (let i = 0; i < 6; i++) s = go(s)
    assert.equal(s.players[B].health, E.maxHealth(s.players[B]), spell)
  }
})

test('great plate says no to a spell, once', () => {
  for (const spell of ['taking', 'waking', 'rot']) {
    let s = duel(spell)
    s.players[B].equipment.body = { item: 'great-plate', qty: 1 }
    for (let i = 0; i < 40 && s.players[B].equipment.body; i++)
      s = may(s, 0, { type: spell, targetId: B }) ? go(s, [0, { type: spell, targetId: B }]) : go(s)
    assert.equal(s.players[B].health, 1, spell)
    assert.equal(s.players[B].equipment.body, null)
  }
})

test('nothing in the barrow book reaches through a truce', () => {
  for (const spell of [...SPELLS, 'withering']) {
    const s = duel(spell, { me: { health: 30 } })
    assert.ok(may(s, 0, { type: spell, targetId: B }), spell)
    s.players[B].stilledUntil = TICK + 5
    assert.ok(!may(s, 0, { type: spell, targetId: B }), spell)
  }
  // nor by standing beside whoever the waking was meant for
  const s = world([CASTER, { x: wild.x + 1, y: wild.y }, { x: wild.x + 2, y: wild.y, me: { stilledUntil: TICK + 5 } }])
  s.players[A].skills.sorcery = E.XP_TABLE[99]
  assert.equal(go(s, [0, { type: 'waking', targetId: B }]).players[C].health, s.players[C].health)
})

test('a hood worn into the Wilds falls once', () => {
  const hood = 'hood:' + B + ':5'
  for (const worn of [false, true]) {
    const s = duel('taking', worn ? {} : { pack: [hood] })
    if (worn) s.players[B].equipment.head = { item: hood, qty: 1 }
    assert.equal(count(fell(s, 'taking'), hood), 1)
  }
})

test('what is dropped and then spilled in one interval is all still there', () => {
  const s = duel('taking', { pack: [['arrows', 5]] })
  const out = go(s, [0, { type: 'taking', targetId: B }], [1, { type: 'drop', slot: 0, qty: 1 }])
  assert.equal(count(out, 'arrows'), 5)
})

test('somebody felled this interval does nothing more in it', () => {
  const s = duel('taking', { pack: ['cooked-fish', 'logs'] })
  const out = go(s, [0, { type: 'taking', targetId: B }], [1, { type: 'eat', slot: 0 }])
  assert.equal(out.players[B].health, 0)
  assert.equal(count(out, 'cooked-fish'), 1)
})

test('the dragonbow goes home from every death that burns a pack', () => {
  // two haulers may strike each other on any road, and nothing spills there
  const s = world([{ ...open }, { x: open.x + 1, y: open.y, pack: ['dragonbow'], me: { health: 1 } }])
  const st = Object.entries(W.nodes).filter(([, n]) => n.type === 'store').map(([id]) => id)
  for (const p of [A, B]) s.players[p].consignment = { from: st[0], route: [st[1]], leg: 0, items: [slot('iron-ore'), ...Array(E.INV_SLOTS - 1).fill(null)] }
  s.bowOut = true
  if (E.validateState(s) !== null) assert.fail(E.validateState(s))
  let out = go(s, [0, { type: 'attackp', targetId: B }])
  for (let i = 0; i < 40 && out.players[B].health > 0; i++) { out = structuredClone(out); out.players[B].health = 1; out = go(out) }
  assert.equal(out.players[B].health, 0)
  assert.equal(count(out, 'dragonbow'), 0)
  assert.equal(out.bowOut, false)
})

test('an archer aiming at somebody who is forgotten does not stop the world', () => {
  const s = world([{ ...wild, weapon: 'wooden-bow', pack: [['arrows', 50]] }, { x: wild.x + 3, y: wild.y }])
  E.addPlayer(s, B, wild.x + 3, wild.y)          // as they woke: no level, no name, nothing carried
  const q = s.players[B]
  q.inventory = q.inventory.map(() => null); q.lastInput = TICK - 21601
  s.players[A].action = { type: 'attackp', targetId: B, since: TICK }
  s.players[A].lastSwing = TICK
  assert.equal(E.validateState(s), null)
  const out = go(go(s))
  assert.ok(!out.players[B], "the stand forgets them"); assert.ok(!out.players[A].action)
})
