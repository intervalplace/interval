// A CITIZEN'S OWN STALL (SPEC §6al): what a buyer agrees to, what a new stall
// asks, and where the takings go when it falls.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'

const G = E.makeGenesis('market-seed', 'a'.repeat(64), 0, 40, 30)
const WID = E.worldId(G)
const sign = (who, fields) => E.signInput({ worldId: WID, playerId: who.playerId, ...fields }, who.privateKey)
const MOST = 1e12

// a buyer at (5,5), and stalls where they are asked for
function square (stalls, { gold = 5000, pack = [] } = {}) {
  const s = E.newWorld(G), me = E.generateIdentity(), them = E.generateIdentity()
  E.addPlayer(s, me.playerId, 5, 5); E.addPlayer(s, them.playerId, 12, 12)
  s.players[me.playerId].gold = gold; s.players[them.playerId].gold = 0
  pack.forEach((sl, i) => { s.players[me.playerId].inventory[i] = sl })
  for (const [id, o] of Object.entries(stalls)) {
    const { mine, ...n } = o
    s.nodes[id] = { type: 'market', lastUsed: 0, by: (mine ? me : them).playerId, ...n }
  }
  const step = (f, who = me) => { const t = E.nextState(s2.s, [sign(who, { ...f, tick: s2.s.tick })]); s2.s = t; return t }
  const s2 = { s }
  return { me, them, step, get s () { return s2.s }, set s (v) { s2.s = v },
    p: () => s2.s.players[me.playerId], q: () => s2.s.players[them.playerId],
    has: (it) => s2.s.players[me.playerId].inventory.reduce((n, sl) => n + (sl?.item === it ? sl.qty ?? 1 : 0), 0) }
}

test('a purchase is from the stall it names, whoever else is beside you', () => {
  const w = square({ a: { x: 4, y: 5, shelf: { logs: 3 }, ask: 900 }, b: { x: 6, y: 5, shelf: { logs: 3 }, ask: 4 } })
  w.step({ type: 'buy', item: 'logs', from: 'b', most: 4 })
  assert.equal(w.p().gold, 4996); assert.equal(w.s.nodes.b.coin, 4)
  assert.equal(w.s.nodes.a.shelf.logs, 3); assert.equal(w.has('logs'), 1)
  // a neighbour with something else, and your own, stand in nobody's way
  for (const a of [{ x: 4, y: 5, shelf: { coal: 3 }, ask: 1 }, { x: 4, y: 5, shelf: { logs: 3 }, ask: 1, mine: true }]) {
    const v = square({ a, b: { x: 6, y: 5, shelf: { logs: 3 }, ask: 4 } })
    v.step({ type: 'buy', item: 'logs', from: 'b', most: 4 })
    assert.equal(v.has('logs'), 1)
  }
})

test('nobody pays more than they said they would', () => {
  const stall = (ask) => ({ b: { x: 6, y: 5, shelf: { logs: 3 }, ask } })
  const up = square(stall(900)); up.step({ type: 'buy', item: 'logs', from: 'b', most: 4 })
  assert.equal(up.p().gold, 5000); assert.equal(up.has('logs'), 0); assert.equal(up.p().aided, undefined)
  const down = square(stall(3)); down.step({ type: 'buy', item: 'logs', from: 'b', most: 4 })
  assert.equal(down.p().gold, 4997, 'and a price that came down is the price paid')
})

test('a purchase that names no such stall, or one out of reach, is nothing', () => {
  for (const [stalls, from] of [
    [{ b: { x: 7, y: 5, shelf: { logs: 3 }, ask: 4 } }, 'b'], [{ b: { x: 6, y: 5, shelf: { coal: 3 }, ask: 4 } }, 'b'],
    [{ b: { x: 6, y: 5, shelf: { logs: 3 } } }, 'b'], [{ b: { x: 6, y: 5, shelf: { logs: 3 }, ask: 4, mine: true } }, 'b'],
    [{ b: { x: 6, y: 5, shelf: { logs: 3 }, ask: 4 } }, 'gone'], [{ b: { x: 6, y: 5, shelf: { logs: 3 }, ask: 4 } }, '']]) {
    const w = square(stalls); w.step({ type: 'buy', item: 'logs', from, most: MOST })
    assert.equal(w.p().gold, 5000); assert.equal(w.has('logs'), 0)
  }
})

test('a trade stall is bought from beside a citizen\'s, and the other way about', () => {
  const w = square({ b: { x: 6, y: 5, shelf: { logs: 3 }, ask: 4 } })
  w.s.nodes.t = { type: 'stall', kind: 'lumber', x: 4, y: 5 }
  const [item, price] = Object.entries(E.STALL_SELLS.lumber)[0]
  w.step({ type: 'buy', item, from: '', most: price - 1 }); assert.equal(w.has(item), 0)
  w.step({ type: 'buy', item, from: '', most: price }); assert.equal(w.has(item), 1)
  assert.equal(w.p().aided, undefined, 'the world is not another citizen')
})

test('a new stall asks nothing until its owner says', () => {
  const planks = Array.from({ length: E.MARKET_PLANKS }, () => ({ item: 'planks', qty: 1 }))
  const ore = Array.from({ length: E.MARKET_ORE }, () => ({ item: 'iron-ore', qty: 1 }))
  const w = square({}, { pack: [...planks, ...ore] })
  w.step({ type: 'raise_market' })
  for (let i = 0; i <= E.MARKET_RAISE; i++) w.s = E.nextState(w.s, [])
  const mk = Object.values(w.s.nodes).find((n) => n.type === 'market')
  assert.ok(mk, 'no stall stands'); assert.equal(mk.ask, undefined)
  assert.equal(E.validateState(w.s), null)
})

test('a stall that falls gives its takings to its owner and its goods to the ground', () => {
  const w = square({ a: { x: 4, y: 5, shelf: { logs: 3 }, ask: 9, coin: 4000, lastUsed: 0 },
    b: { x: 6, y: 5, shelf: { coal: 2 }, ask: 9, coin: 7, lastUsed: 0, mine: true } }, { gold: 0 })
  w.s.tick = E.MARKET_DECAY
  w.s = E.nextState(w.s, [])
  assert.equal(w.s.nodes.a, undefined); assert.equal(w.q().gold, 4000); assert.equal(w.p().gold, 7)
  const lies = (it) => Object.values(w.s.ground).filter((q) => q.item === it).length
  assert.equal(lies('logs'), 3, 'two that fall together both spill'); assert.equal(lies('coal'), 2)
})

test('whatever a shelf will take, the state will hold', () => {
  for (const item of ['chart:quarry', 'hood:' + 'a'.repeat(64) + ':12', 'fallstone:' + 'a'.repeat(64) + ':12', 'chart', 'old-chain', 'sigil']) {
    const w = square({ b: { x: 6, y: 5, mine: true } }, { pack: [{ item, qty: 1 }] })
    w.step({ type: 'stock_market', slot: 0 })
    assert.equal(E.validateState(w.s), null, item)
    assert.ok(w.p().inventory[0] || w.s.nodes.b.shelf?.[item], item + ' is gone')
  }
})

test('nobody is forgotten while a stall of theirs stands', () => {
  const w = square({ b: { x: 6, y: 5, mine: true, lastUsed: 0 } }, { gold: 0 })
  w.s.tick = 30000; w.s = E.nextState(w.s, [])
  assert.ok(w.p()); assert.equal(w.q(), undefined, 'and somebody with none is')
  assert.equal(E.validateState(w.s), null)
  w.s.tick = E.MARKET_DECAY; w.s = E.nextState(w.s, [])
  assert.equal(w.p(), undefined, 'and they go when it does')
  assert.equal(E.validateState(w.s), null)
})

test('a stall may stand in a market square of the practice world', async () => {
  const mod = await import('../engine-browser.mjs')
  const n = 12, square5 = 2 * 4 + 1, bin = new Uint8Array(n * 3 + 64)
  const meta = { generator: 'x', w: 4, h: 3, spawn: { x: 0, y: 0 }, biomes: ['a'] }
  const reg = (m) => { const F = { TERRAINS: {}, registerTerrain: (id, t) => { F.TERRAINS[id] = t } }
    mod.registerTerrainTable(F, mod.parseTerrainTable(bin.buffer, m)); return Object.values(F.TERRAINS)[0] }
  const t = reg({ ...meta, plaza: [square5] })
  assert.equal(t.ground({}, 1, 2), 'plaza'); assert.equal(t.ground({}, 2, 2), '')
  assert.equal(reg(meta).ground({}, 1, 2), '', 'an older node lists none')
})
