// §2b-vi: THE PARTING BLOW. Leaving a fight at arm's length costs one swing.
//
// What is defended is as much what it does NOT do: it never makes a chase, it
// never catches somebody walking past, and it gives nobody an arm they had
// already spent.
import test from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'

E.initCrypto()
const g = E.makeGenesis('parting', 'a'.repeat(64), 0, 200, 60)
const WORLD = E.worldId(g)
const ids = [0, 1, 2].map(() => E.generateIdentity())
const [H, R, F] = ids.map((i) => i.playerId)      // the hunter, the runner, a friend
const deep = { x: 6, y: 12 }, edge = { x: 6, y: 21 }   // the Wilds end after row 22
assert.ok(E.inWilds(g, 20, 12) && E.inWilds(g, 6, 22) && !E.inWilds(g, 6, 23))

function stand (at, { weapon = 'quick-sword', tick = 1000000, friend = null } = {}) {
  const s = Object.assign(E.newWorld(g), { players: {}, mobs: {}, nodes: {}, ground: {}, tick })
  const put = (id, x, y, w) => {
    E.addPlayer(s, id, x, y)
    const p = s.players[id]
    p.skills.prowess = E.XP_TABLE[40]
    p.inventory.fill(null); p.health = E.maxHealth(p); p.lastInput = tick - 1
    if (w) p.equipment.weapon = { item: w, qty: 1 }
  }
  put(H, at.x, at.y, weapon)
  put(R, at.rx ?? at.x + 1, at.ry ?? at.y, null)
  if (friend) put(F, friend.x, friend.y, null)
  return s
}
const go = (s, deeds = {}) => {
  const out = E.nextState(s, Object.entries(deeds).map(([id, d]) => {
    const who = ids.find((i) => i.playerId === id)
    return E.signInput({ worldId: WORLD, playerId: id, tick: s.tick, ...d }, who.privateKey)
  }))
  assert.equal(E.validateState(out), null)
  return out
}
const attack = { type: 'attackp', targetId: R }
const east = { type: 'move', dx: 1, dy: 0 }
// what tick the state that came out was reckoned at is what a swing is stamped with
const swung = (before, after, id = H) => after.players[id].lastSwing === before.tick + 1 || after.players[id].lastSwing === before.tick
const struck = (before, after, id = H) => before.players[id].lastSwing !== after.players[id].lastSwing && swung(before, after, id)

for (const [name, leave] of [['a step', east], ['a walk', { type: 'walk', dx: 1, dy: 0, steps: 6 }]]) {
  test('leaving by ' + name + ' is answered once, on the off beat or on it', () => {
    for (const wait of [0, 1, 2]) {
      let s = go(stand(deep), { [H]: attack })
      for (let i = 0; i < wait; i++) s = go(s)
      let a = s; s = go(s, { [R]: leave })
      assert.ok(struck(a, s), 'the blow as they go, after ' + wait)
      assert.equal(s.players[H].action, null, 'and the fight is over')
      const at = s.players[R].x
      for (let i = 0; i < 5; i++) {
        a = s
        s = go(s, { [H]: east, ...(name === 'a step' ? { [R]: east } : {}) })
        assert.ok(!struck(a, s), 'and never again')
      }
      assert.equal(s.players[R].x, at + 5, 'nothing turned them round or held them')
      assert.equal(s.players[R].action, null)
    }
  })
}

test('falling in behind a friend is leaving too', () => {
  let s = stand(deep, { friend: { x: deep.x + 4, y: deep.y } })
  s = go(s, { [H]: attack, [R]: { type: 'follow', targetId: F } })
  const a = s; s = go(s)
  assert.equal(s.players[R].x, a.players[R].x + 1); assert.ok(struck(a, s))
})

test('somebody walking past is not caught by an order given as they pass', () => {
  const s = stand(deep), out = go(s, { [H]: attack, [R]: east })
  assert.ok(!struck(s, out)); assert.equal(out.players[H].action, null)
})

test('stepping round somebody but still in reach is not leaving', () => {
  let s = go(stand(deep, { weapon: 'quick-spear' }), { [H]: attack })
  const a = s; s = go(s, { [R]: { type: 'move', dx: 0, dy: 1 } })
  assert.ok(!struck(a, s), 'a spear still reaches, so its own rhythm holds')
})

test('a hunter who moved, ate, or promised the arm to a gambit gets nothing', () => {
  let s = go(stand(deep), { [H]: attack })
  let out = go(s, { [R]: east, [H]: { type: 'move', dx: 0, dy: 1 } })
  assert.ok(!struck(s, out), 'moved')
  const fed = structuredClone(s); fed.players[H].health -= 20; fed.players[H].inventory[0] = { item: 'cooked-fish', qty: 1 }
  const hurt = [...Array(12)].some((_, i) => {
    const f = structuredClone(fed); f.tick += i * 7
    const o = go(f, { [R]: east, [H]: { type: 'eat', slot: 0 } })
    assert.equal(o.players[H].inventory[0], null, 'they did eat')
    return o.players[R].health < f.players[R].health
  })
  assert.ok(!hurt, 'ate')
  const spent = structuredClone(s); spent.players[H].lastSwing = spent.tick + 6
  out = go(spent, { [R]: east })
  assert.equal(out.players[H].lastSwing, spent.tick + 6, 'the arm stays promised')
})

test('a bow is left as it was', () => {
  let s = stand(deep, { weapon: 'wooden-bow' }); s.players[H].inventory[0] = { item: 'arrows', qty: 9 }
  s = go(s, { [H]: attack })
  const a = s; s = go(s, { [R]: east })
  assert.ok(!struck(a, s))
})

test('it is a blow and nothing else: it teaches nothing, roots nobody, turns nobody round', () => {
  let landed = 0
  for (let k = 0; k < 60; k++) {
    let s = stand(deep, { weapon: 'quick-dagger', tick: 1000000 + k * 11 })
    s.players[H].action = { type: 'attackp', targetId: R, since: s.tick - 3 }
    const out = go(s, { [R]: { type: 'walk', dx: 1, dy: 0, steps: 5 } })
    if (out.players[R].health >= s.players[R].health) continue
    landed++
    assert.equal(out.players[R].rootedUntil ?? 0, 0)
    assert.equal(out.players[R].action.type, 'walk')
    assert.deepEqual(out.players[H].skills, s.players[H].skills)
  }
  assert.ok(landed > 5, 'some of them landed: ' + landed)
})

test('the border of the Wilds is no shelter, and whoever falls there falls in them', () => {
  let fell = 0
  for (let k = 0; k < 60; k++) {
    const s = stand({ ...edge, rx: edge.x, ry: edge.y + 1 }, { tick: 1000000 + k * 11 })
    s.players[H].action = { type: 'attackp', targetId: R, since: s.tick - 3 }
    s.players[R].health = 1; s.players[R].inventory[0] = { item: 'iron-ore', qty: 3 }
    const out = go(s, { [R]: { type: 'move', dx: 0, dy: 1 } }), r = out.players[R]
    assert.ok(struck(s, out))
    if (r.health > 0) { assert.equal(r.y, edge.y + 2); continue }
    fell++
    assert.deepEqual([r.x, r.y], [edge.x, edge.y + 1])
    assert.ok(Object.values(out.ground).some((d) => d.item === 'iron-ore' && d.y === edge.y + 1), 'and the pack is there')
  }
  assert.ok(fell > 5, 'some of them fell: ' + fell)
})

test('a robber who walks off owes the same to whoever they robbed', () => {
  let s = stand(deep); s.players[R].equipment.weapon = { item: 'quick-sword', qty: 1 }
  s.players[R].action = { type: 'attackp', targetId: H, since: s.tick - 2 }
  const out = go(s, { [H]: { type: 'move', dx: 0, dy: 1 } })
  assert.ok(struck(s, out, R))
})
