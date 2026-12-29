// §64: MIDWINTER. A fire in Anchor's square gives each citizen of standing one
// keepsake a winter, the first winter's first, and the list again from the
// eleventh.
// They never change hands and every death gives them back.
//
// A world anchored at the Unix epoch begins on the first of January 1970,
// which is inside its own first midwinter, so interval 0 is winter one.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const RULES = 'a'.repeat(64)
const GENESIS = E.makeGenesis('midwinter-seed', RULES, 0, 40, 30)
const WID = E.worldId(GENESIS)
const DAY = 86400
const alice = E.generateIdentity()
const bob = E.generateIdentity()
const sign = (fields, who = alice) => E.signInput({ worldId: WID, playerId: who.playerId, ...fields }, who.privateKey)

// alice, of standing, beside the fire; bob beside her
function world({ standing = true, tick = 0 } = {}) {
  const w = E.newWorld(GENESIS)
  w.tick = tick
  E.addNode(w, 'fire', 'midwinter-fire', 10, 10, {})
  E.addPlayer(w, alice.playerId, 11, 10)
  E.addPlayer(w, bob.playerId, 12, 10)
  if (standing) for (const k of Object.keys(w.players[alice.playerId].skills)) w.players[alice.playerId].skills[k] = E.XP_TABLE[10]
  return w
}
const take = (s) => E.nextState(s, [sign({ tick: s.tick, type: 'keepsake', nodeId: 'fire' })])
const items = (p) => p.inventory.filter(Boolean).map((x) => x.item)

test('the first winter gives the first keepsake, and writes the winter down', () => {
  const p = take(world()).players[alice.playerId]
  assert.deepEqual(items(p), ['red-wool-cap'])
  assert.deepEqual(p.keepsakes, [1])
})

test('once a winter', () => {
  let s = take(world())
  s = take(s)
  assert.deepEqual(items(s.players[alice.playerId]), ['red-wool-cap'], 'the second ask the same winter gives nothing')
})

test('a key made this morning is given nothing', () => {
  assert.deepEqual(items(take(world({ standing: false })).players[alice.playerId]), [])
})

test('from the eleventh of January to the end of November the fire gives nothing', () => {
  assert.equal(E.midwinterOf(GENESIS, 9 * DAY), 1, 'the tenth of January is midwinter')
  assert.equal(E.midwinterOf(GENESIS, 10 * DAY), 0, 'the eleventh is not')
  assert.equal(E.midwinterOf(GENESIS, 333 * DAY), 0, 'the thirtieth of November is not')
  assert.deepEqual(items(take(world({ tick: 40 * DAY })).players[alice.playerId]), [])
})

test('each winter its own, and the eleventh begins the list again', () => {
  // the first of December 1970 is day 334; 1978 is the tenth winter, 1979 the eleventh
  const dec1 = (year) => Math.floor(Date.UTC(year, 11, 1) / 1000)
  assert.equal(E.midwinterOf(GENESIS, dec1(1970)), 2)
  assert.deepEqual(items(take(world({ tick: dec1(1970) })).players[alice.playerId]), ['holly-crown'])
  assert.deepEqual(items(take(world({ tick: dec1(1978) })).players[alice.playerId]), ['singers-star'])
  assert.equal(E.midwinterOf(GENESIS, dec1(1979)), 11)
  const late = take(world({ tick: dec1(1979) })).players[alice.playerId]
  assert.deepEqual(items(late), ['red-wool-cap'], 'somebody who came late has the first one')
  assert.deepEqual(late.keepsakes, [11], 'and the winter it is from')
  // and somebody who was there for the first has a second, ten winters on
  const w = world({ tick: dec1(1979) })
  w.players[alice.playerId].keepsakes = [1]
  w.players[alice.playerId].inventory[0] = { item: 'red-wool-cap', qty: 1 }
  const old = take(w)
  assert.deepEqual(items(old.players[alice.playerId]), ['red-wool-cap', 'red-wool-cap'])
  assert.deepEqual(old.players[alice.playerId].keepsakes, [1, 11])
  assert.equal(E.validateState(old), null)
  old.players[alice.playerId].keepsakes = [1, 12]
  assert.equal(E.validateState(old), 'malformed keepsake winter', 'a winter that has not begun')
})

test('a world founded in spring has its first winter that December', () => {
  const g = E.makeGenesis('spring', RULES, Date.UTC(2027, 3, 1), 40, 30)
  const at = (y, m, d) => Math.floor((Date.UTC(y, m, d) - g.anchorMs) / 1000)
  assert.equal(E.midwinterOf(g, at(2027, 11, 1)), 1)
  assert.equal(E.midwinterOf(g, at(2028, 0, 10)), 1)
  assert.equal(E.midwinterOf(g, at(2028, 11, 24)), 2)
  assert.equal(E.midwinterOf(g, at(2036, 11, 31)), 10)
  assert.equal(E.midwinterOf(g, at(2037, 11, 1)), 11)
})

test('the calendar agrees with the one every computer has, for any day', () => {
  for (let i = 0; i < 2000; i++) {
    const ms = Math.floor(((i * 2654435761) % 4102444800) * 1000)   // 1970 to 2100
    const d = new Date(ms), mw = (d.getUTCMonth() === 11 || (d.getUTCMonth() === 0 && d.getUTCDate() <= 10))
    const k = E.midwinterOf({ anchorMs: 0 }, ms / 1000)
    if (!mw) assert.equal(k, 0, d.toISOString())
    else {
      const y = d.getUTCMonth() === 11 ? d.getUTCFullYear() : d.getUTCFullYear() - 1
      assert.equal(k, y - 1969 + 1, d.toISOString())
    }
  }
})

test('worn like the cinder-crown: in its slot, and defending nothing', () => {
  let s = take(world())
  s = E.nextState(s, [sign({ tick: s.tick, type: 'wield', slot: 0 })])
  const p = s.players[alice.playerId]
  assert.equal(p.equipment.head?.item, 'red-wool-cap')
  for (const [it, slot] of Object.entries(E.KEEPSAKE_SLOT)) assert.ok(['head', 'body', 'offhand', 'legs'].includes(slot), it)
})

test('it never changes hands: no dropping, no trading, no consigning', () => {
  const s = take(world())
  const dropped = E.nextState(s, [sign({ tick: s.tick, type: 'drop', slot: 0 })])
  assert.deepEqual(items(dropped.players[alice.playerId]), ['red-wool-cap'])
  assert.equal(Object.keys(dropped.ground ?? {}).length, 0, 'nothing lies on the ground')
  const vi = E._phase2Testing.validInput
  assert.equal(vi(s, sign({ tick: s.tick, type: 'trade', with: bob.playerId, slots: [0], gold: 0 })), false, 'a log at the same table would be allowed')
  assert.equal(vi(s, sign({ tick: s.tick, type: 'consign', slots: [0] })), false)
})

function killAlice(s) {
  s = E.nextState(s, [sign({ tick: s.tick, type: 'attackp', targetId: alice.playerId }, bob)])
  for (let i = 0; i < 400 && s.players[alice.playerId].deaths === undefined; i++) {
    s.players[alice.playerId].health = Math.min(s.players[alice.playerId].health, 2)
    s = E.nextState(s, [])
  }
  assert.equal(s.players[alice.playerId].deaths, 1, 'alice died at the engine path')
  return s
}

test('every death gives it back, worn or carried, even in the Wilds', () => {
  let s = take(world())
  s = E.nextState(s, [sign({ tick: s.tick, type: 'wield', slot: 0 })])
  s.players[alice.playerId].inventory[3] = { item: 'logs', qty: 1 }
  s = killAlice(s)
  assert.deepEqual(items(s.players[alice.playerId]), ['red-wool-cap'], 'the logs are lost and the cap comes home')
  assert.deepEqual(s.players[alice.playerId].keepsakes, [1], 'and the winter is still written down')
})

test('more than a pack comes home from a death, and the pack is still twelve', () => {
  let s = world({ tick: 40 * 366 * DAY })
  const p = s.players[alice.playerId]
  p.keepsakes = Array.from({ length: 16 }, (_, i) => i + 1)
  p.calling = 'mourner'; p.skills.mourning = E.XP_TABLE[100]
  p.inventory = p.inventory.map((_, i) => ({ item: E.keepsakeOf(i + 1), qty: 1 }))
  p.equipment.head = { item: 'holly-crown', qty: 1 }
  p.equipment.legs = { item: 'felt-boots', qty: 1 }
  p.equipment.weapon = { item: 'steel-sword', qty: 1 }
  const before = items(p)
  assert.equal(E.validateState(s), null, 'the citizen is lawful to begin with')
  s = killAlice(s)
  const q = s.players[alice.playerId]
  assert.deepEqual(items(q), before, 'every one carried is still carried')
  assert.equal(q.inventory.length, 12)
  assert.equal(q.equipment.head?.item, 'holly-crown', 'and the worn ones stay worn')
  assert.equal(q.equipment.legs?.item, 'felt-boots')
  assert.equal(q.equipment.weapon, null, 'the sword fell in the Wilds')
  assert.equal(E.validateState(s), null)
})

test('keepsakes fill the pack before a mourner\'s keeps, and the dearest keep goes in first', () => {
  const cap = { item: 'red-wool-cap', qty: 1 }, crown = { item: 'holly-crown', qty: 1 }
  const sword = { item: 'steel-sword', qty: 1 }, hatchet = { item: 'hatchet', qty: 1 }
  const p = { equipment: { weapon: sword, head: crown, body: null, offhand: null, legs: null } }
  // a mourner's two keeps, eleven caps carried, a crown worn
  E._phase2Testing.comeHome(p, [sword, hatchet, ...Array(11).fill(cap), crown])
  assert.equal(p.inventory.length, 12)
  assert.deepEqual(items(p), [...Array(11).fill('red-wool-cap'), 'steel-sword'])
  assert.deepEqual(p.equipment, { weapon: null, head: crown, body: null, offhand: null, legs: null })
  // and when it all fits, all of it is in the pack and nothing is worn
  p.equipment.head = crown
  E._phase2Testing.comeHome(p, [sword, cap, crown])
  assert.deepEqual(items(p), ['steel-sword', 'red-wool-cap', 'holly-crown'])
  assert.equal(p.equipment.head, null)
})

test('the island has one midwinter fire, in Anchor\'s square', () => {
  const _q = console.warn; console.warn = () => {}
  const g = WG.makeExpanse7Genesis('midwinter-island', RULES, 0)
  const w = WG.buildWorld(g)
  console.warn = _q
  const fires = Object.values(w.nodes).filter((n) => n.type === 'midwinter-fire')
  assert.equal(fires.length, 1)
  const a = WG.settlementsOf(g).find((t) => t.tag === 'anchor')
  assert.ok(Math.max(Math.abs(fires[0].x - a.x), Math.abs(fires[0].y - a.y)) <= 8, 'beside where everybody arrives')
})
