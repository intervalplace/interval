// §21c: the leak detector, as a standing gate.
//
// `INTERVAL_CLONE=dirty` hands the interval the ORIGINAL citizens and copies
// only the ones written to. A write that misses `ownPlayer` does not throw and
// does not fail any ordinary test: it lands in the caller's state -- the state
// a replay reads and another node has already hashed.
//
// The whole suite passed under `detect` while FOUR such writes were still
// present, because nothing in it made one citizen hurt another. The suite has
// plenty of combat; it had no PvP damage, no beast choosing a victim, no
// retaliation. Coverage that is broad but not adversarial will miss exactly the
// writes that matter here, which are the ones aimed at somebody ELSE.
//
// So this file exercises the paths where one citizen reaches into another, and
// fails loudly if any of them writes through to the original. Add a case here
// whenever a new verb can touch a citizen who did not act.

import { test } from 'node:test'
import assert from 'node:assert'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const E = require('../engine.js')
E.initCrypto()

const g = E.makeGenesis('leakcheck', 'a'.repeat(64), 0, 64, 48)
const wid = E.worldId(g)

function world(n = 4) {
  const ids = Array.from({ length: n }, () => E.generateIdentity())
  const s = E.newWorld(g)
  ids.forEach((id, i) => E.addPlayer(s, id.playerId, 10 + i, 10))
  for (const id of ids) {
    const p = s.players[id.playerId]
    p.skills.prowess = E.XP_TABLE[60]
    p.inventory[0] = { item: 'logs', qty: 3 }
  }
  return { s, ids }
}

// Run a scenario with every citizen wrapped in a throw-on-write proxy. Any
// write that reaches an original raises CowLeak, naming the property.
function underDetector(build, ticks = 20) {
  E._phase2Testing.setClone('detect')
  try {
    let { s, ids } = build()
    const inputs = build.inputs ? build.inputs(s, ids) : []
    s = E.nextState(s, inputs)
    for (let i = 0; i < ticks; i++) s = E.nextState(s, [])
    return null
  } catch (e) {
    if (e && e.constructor && e.constructor.name === 'CowLeak') return e.message
    throw e
  } finally {
    E._phase2Testing.setClone(null)
  }
}

const sign = (id, fields, s) =>
  E.signInput({ ...fields, tick: s.tick, worldId: wid, playerId: id.playerId }, id.privateKey)

test('no write reaches the caller\'s state: one citizen striking another', () => {
  const leak = underDetector(Object.assign(() => {
    const w = world()
    return w
  }, {
    inputs: (s, ids) => [sign(ids[0], { type: 'attackp', targetId: ids[1].playerId }, s)],
  }))
  assert.equal(leak, null, leak ?? '')
})

test('no write reaches the caller\'s state: a beast choosing a victim', () => {
  const leak = underDetector(Object.assign(() => {
    const w = world()
    E.addMob(w.s, 'gob', 'goblin', 11, 10)
    return w
  }, {
    inputs: (s, ids) => [sign(ids[0], { type: 'attack', mobId: 'gob' }, s)],
  }))
  assert.equal(leak, null, leak ?? '')
})

test('no write reaches the caller\'s state: sitting down at a table', () => {
  const leak = underDetector(Object.assign(() => world(), {
    inputs: (s, ids) => [sign(ids[0], {
      type: 'trade', with: ids[1].playerId, slots: [0], gold: 0,
    }, s)],
  }))
  assert.equal(leak, null, leak ?? '')
})

// §5c-ii: AND THE ONE THAT REACHES ACROSS THE TABLE ON PURPOSE.
//
// Settling writes to the other citizen: their goods leave their pack, their
// coin changes, and a `trade` from either side clears the acceptance on the
// other. Those writes are the deed. What must not happen is a write that
// escapes the owned copy, which is exactly what this detector watches for.
test('no write reaches the caller\'s state: settling a table', () => {
  const leak = underDetector(Object.assign(() => world(), {
    inputs: (s, ids) => [
      sign(ids[0], { type: 'trade', with: ids[1].playerId, slots: [0], gold: 0 }, s),
      sign(ids[1], { type: 'trade', with: ids[0].playerId, slots: [], gold: 1 }, s),
      sign(ids[0], { type: 'settle', items: [], gold: 1 }, s),
      sign(ids[1], { type: 'settle', items: s.players[ids[0].playerId].inventory.slice(0, 1).map(({ item, qty }) => ({ item, qty })), gold: 0 }, s),
    ],
  }))
  assert.equal(leak, null, leak ?? '')
})

test('no write reaches the caller\'s state: following somebody', () => {
  const leak = underDetector(Object.assign(() => world(), {
    inputs: (s, ids) => [sign(ids[0], { type: 'follow', targetId: ids[1].playerId }, s)],
  }))
  assert.equal(leak, null, leak ?? '')
})

test('dirty and fast clones agree byte for byte through a fight', () => {
  const ids = Array.from({ length: 2 }, () => E.generateIdentity())
  const run = (mode) => {
    E._phase2Testing.setClone(mode)
    try {
      let s = E.newWorld(g)
      ids.forEach((id, i) => E.addPlayer(s, id.playerId, 10 + i, 10))
      for (const id of ids) s.players[id.playerId].skills.prowess = E.XP_TABLE[60]
      E.addMob(s, 'gob', 'goblin', 12, 10)
      s = E.nextState(s, [sign(ids[0], { type: 'attackp', targetId: ids[1].playerId }, s)])
      for (let i = 0; i < 30; i++) s = E.nextState(s, [])
      return E.stateHash(s)
    } finally { E._phase2Testing.setClone(null) }
  }
  assert.equal(run('dirty'), run('fast'), 'clone mode must never change a hash')
})

// §21c: AND THE CLOCKS NOBODY PRESSES.
//
// Every case above has a citizen DOING something, and the writes that were
// still leaking were the ones the world does by itself: the second step of a
// long walk, a meal mending, a burn, a torch, a grave giving its owner back.
// A walker stood in two intervals at once, and the last step of every walk was
// hashed one tile short of where the walker stood.
//
// So this holds the interval to the whole promise rather than to a list of
// verbs: the state handed in reads the same afterwards, and the state handed
// back hashes as the bytes it would be saved as.
function holds(s, inputsAt, ticks) {
  E._phase2Testing.setClone('dirty')
  try {
    E.stateHash(s)
    for (let i = 0; i < ticks; i++) {
      const before = JSON.stringify(s)
      const next = E.nextState(s, inputsAt[i] ? inputsAt[i](s) : [])
      assert.equal(JSON.stringify(s), before, 'interval ' + s.tick + ' was written into after it closed')
      assert.equal(E.stateHash(next), E.stateHash(JSON.parse(JSON.stringify(next))),
        'interval ' + next.tick + ' does not hash as it would be saved')
      s = next
    }
    return s
  } finally { E._phase2Testing.setClone(null) }
}

test('a long walk is one step an interval, in one interval at a time', () => {
  const { s, ids } = world(1)
  const x = s.players[ids[0].playerId].x
  const end = holds(s, { 1: (w) => [sign(ids[0], { type: 'walk', dx: 1, dy: 0, steps: 9 }, w)] }, 13)
  assert.equal(end.players[ids[0].playerId].x, x + 9)
})

test('what wears off, wears off in one interval at a time', () => {
  const { s, ids } = world(8)
  const at = (i) => s.players[ids[i].playerId]
  at(0).health = 5; at(0).fedLeft = 6; at(0).fedRate = 1
  at(1).burnUntil = s.tick + 8
  at(2).rottingUntil = s.tick + 12; at(2).rotBy = ids[3].playerId
  at(4).stillAt = s.tick + 3
  at(5).health = 0; at(5).deadUntil = s.tick + 4
  at(6).crops = { p1: s.tick - 1 }
  at(7).blows = undefined; delete at(7).blows
  const end = holds(s, {}, 20)
  assert.ok(end.players[ids[0].playerId].health > 5, 'the meal mended nobody')
  assert.ok(end.players[ids[5].playerId].health > 0, 'the grave gave nobody back')
})

test('a furnace that is fed is fed in one interval at a time', () => {
  const { s, ids } = world(1)
  const p = s.players[ids[0].playerId]
  p.skills.earthcraft = E.XP_TABLE[60]; p.skills.woodcraft = E.XP_TABLE[60]
  p.inventory[1] = { item: 'coal', qty: 5 }
  E.addNode(s, 'furn', 'furnace', p.x + 1, p.y)
  let fed = 0
  const end = holds(s, { 1: (w) => [sign(ids[0], { type: 'stoke', nodeId: 'furn', slot: 1 }, w)] }, 6)
  fed = end.nodes.furn.fuelUntil ?? 0
  assert.ok(fed > 0, 'the furnace was never fed, so this proved nothing')
})

// §21d: the snapshot is taken the first time a citizen is written to, and the
// first write of an interval is often the clearing of the last one's deed.
test('somebody who strikes every interval still crosses the floor', () => {
  const { s, ids } = world(1)
  const p = s.players[ids[0].playerId]
  p.skills.prowess = E.XP_TABLE[50] - 1
  p.blows = [1]   // last interval's, so this one opens by clearing them
  E.addMob(s, 'gob', 'goblin', p.x + 1, p.y)
  // swung at until something lands, with a fresh set of last blows each time,
  // which is what an interval in the middle of a fight looks like
  let w = s
  for (let i = 0; i < 40 && w.players[ids[0].playerId].skills.prowess < E.XP_TABLE[50]; i++) {
    w = JSON.parse(JSON.stringify(w))
    w.players[ids[0].playerId].blows = [1]
    w.mobs.gob.x = p.x + 1; w.mobs.gob.y = p.y   // and it does not wander out of reach
    w = holds(w, { 0: (v) => [sign(ids[0], { type: 'attack', mobId: 'gob' }, v)] }, 1)
  }
  const q = w.players[ids[0].playerId]
  assert.ok(q.skills.prowess >= E.XP_TABLE[50], 'never crossed, so this proved nothing')
  assert.ok(q.began?.prowess !== undefined, 'the crossing went unseen')
})
