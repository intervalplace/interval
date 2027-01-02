// WHAT A STEP COSTS WHOEVER FIGHTS FROM A DISTANCE, and what an input may not do
// by landing second. The barrow book is spoken standing, an archer who stepped
// does not also answer, a drawn bow keeps half its hit up close; and a table, a
// truce and two beasts are each asked again at the moment the deed lands.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const _w = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('standing', 'a'.repeat(64), 0), WID = E.worldId(g), W = E.newWorld(g)
console.warn = _w
// low and high, because inputs are applied in the order of their ids
const ids = Array.from({ length: 3 }, () => E.generateIdentity()).sort((a, b) => a.playerId < b.playerId ? -1 : 1)
const AT = [[6, 6], [7, 6], [6, 7]]                       // the Wilds, where a citizen may be struck

function world(...bodies) {
  const s = { ...structuredClone({ ...W, nodes: {}, mobs: {} }) }
  s.tick = 1000
  bodies.forEach((b, i) => {
    E.addPlayer(s, ids[i].playerId, ...(b.at ?? AT[i]))
    const p = s.players[ids[i].playerId]
    for (const k of E.SKILLS) p.skills[k] = E.XP_TABLE[b.calling === 'sorcerer' && k !== 'sorcery' ? 40 : 99]
    p.health = b.health ?? 60; if (b.calling) p.calling = b.calling
    if (b.book) p.book = b.book
    p.inventory.fill(null); (b.pack ?? []).forEach((it, k) => { p.inventory[k] = it })
    if (b.weapon) p.equipment.weapon = { item: b.weapon, qty: 1 }
  })
  return s
}
const go = (s, ...deeds) => E.nextState(s, deeds.map(([i, d]) =>
  E.signInput({ worldId: WID, playerId: ids[i].playerId, tick: s.tick, ...d }, ids[i].privateKey)))
const of = (s, i) => s.players[ids[i].playerId]
const id = (i) => ids[i].playerId
const sorcerer = { calling: 'sorcerer', book: 'barrow', weapon: 'bone-staff', pack: [{ item: 'sigil', qty: 50 }] }
const sigils = (s, i) => E.countItem(of(s, i).inventory, 'sigil')
const step = { type: 'move', dx: 0, dy: -1 }

test('the barrow book is spoken standing, two intervals after a step', () => {
  for (const spell of ['rot', 'taking', 'withering', 'waking']) {
    const cast = (s) => { const t = go(s, [0, { type: spell, targetId: id(1) }]); return sigils(t, 0) < sigils(s, 0) }
    let s = world({ ...sorcerer, health: 30, at: [6, 20] }, { at: [7, 20] })
    assert.ok(cast(s), spell + ' from standing')
    s = go(s, [0, step])
    assert.ok(of(s, 0).lastStep === s.tick, 'the step is written down')
    assert.ok(!cast(s), spell + ' straight after a step')
    s = go(s); assert.ok(!cast(s), spell + ' one interval after')
    s = go(s); assert.ok(cast(s), spell + ' two after')
  }
})

test('the rot does not bite while its caster is walking, and what it missed is not owed', () => {
  const run = (walk) => {
    let s = go(world({ ...sorcerer, at: [6, 20] }, { at: [7, 20] }), [0, { type: 'rot', targetId: id(1) }]), lost = 0
    for (let i = 0; i < 30; i++) {
      const was = of(s, 1).health
      s = walk(i) ? go(s, [0, { type: 'move', dx: 0, dy: i % 2 ? 1 : -1 }]) : go(s)
      lost += Math.max(0, was - of(s, 1).health)
    }
    return lost
  }
  const whole = run(() => false)
  assert.ok(whole > 0)
  assert.equal(run(() => true), 0, 'walking the whole of it')
  const half = run((i) => i < 12)
  assert.ok(half > 0 && half < whole, 'half of it: ' + half + ' of ' + whole)
})

test('a rot that cannot bite gives way to somebody else\'s, and to nobody\'s own', () => {
  for (const [first, second] of [[0, 2], [2, 0]]) {
    const body = { ...sorcerer }, two = []
    two[first] = { ...body, at: [6, 20] }; two[1] = { at: [7, 20] }; two[second] = { ...body, at: [8, 20] }
    const rot = (i) => [i, { type: 'rot', targetId: id(1) }]
    let s = go(world(...two), rot(first)); const until = of(s, 1).rottingUntil
    assert.equal(of(go(s, rot(second)), 1).rotBy, id(first), 'it stands while its caster does')
    s = go(s, [first, step])
    for (const t of [s, go(s)]) {                          // the two intervals a step counts for
      assert.equal(of(go(t, rot(first)), 1).rottingUntil, until, 'not their own')
      const took = of(go(t, rot(second)), 1)
      assert.equal(took.rotBy, id(second)); assert.ok(took.rottingUntil > until)
      // and while they go on walking
      assert.equal(of(go(t, rot(second), [first, { type: 'move', dx: 0, dy: 1 }]), 1).rotBy, id(second))
    }
    assert.equal(of(go(go(go(s)), rot(second)), 1).rotBy, id(first), 'standing again, it holds')
  }
})

test('the step is a lawful thing to have written down, and a nonsense one is refused', () => {
  const s = world(sorcerer)
  of(s, 0).lastStep = -1
  assert.ok(E.validateState(s))
  of(s, 0).lastStep = 3
  assert.equal(E.validateState(s) ?? null, null)
})

test('an archer who stepped looses nothing that interval, whoever sorts first', () => {
  const arrows = { item: 'arrows', qty: 100 }
  const shot = (a) => {
    const foe = 1 - a, two = []
    two[a] = { weapon: 'horn-bow', pack: [arrows], at: [6, 20] }; two[foe] = { weapon: 'iron-sword', at: [7, 20] }
    let s = world(...two), loosed = 0
    for (let i = 0; i < 12; i++) {
      const was = E.countItem(of(s, a).inventory, 'arrows')
      const deeds = [[a, { type: 'move', dx: 0, dy: i % 2 ? 1 : -1 }]]
      if (!of(s, foe).action) deeds.push([foe, { type: 'attackp', targetId: id(a) }])
      s = go(s, ...deeds); loosed += was - E.countItem(of(s, a).inventory, 'arrows')
    }
    return loosed
  }
  assert.equal(shot(0), 0); assert.equal(shot(1), 0)
})

test('a bow up close is worth half, and never the best arm in the room', () => {
  const dealt = (weapon) => {
    let sum = 0
    const pack = weapon === 'handgonne' ? [{ item: 'shot', qty: 900 }, { item: 'gunpowder', qty: 900 }] : [{ item: 'arrows', qty: 900 }]
    let s = world({ weapon, pack }, { weapon: 'bone-staff' })
    for (let i = 0; i < 250; i++) {
      const q = of(s, 1); sum += 60 - q.health; q.health = 60; q.action = null; of(s, 0).health = 60
      s = go(s, ...(of(s, 0).action ? [] : [[0, { type: 'attackp', targetId: id(1) }]]))
    }
    return sum / 250
  }
  const best = Math.max(...['quick-sword', 'quick-spear', 'quick-mell'].map(dealt))
  for (const bow of ['wooden-bow', 'horn-bow', 'dragonbow', 'crossbow', 'great-crossbow']) {
    const d = dealt(bow); assert.ok(d > 0 && d < best, bow + ' ' + d.toFixed(2) + ' against ' + best.toFixed(2))
  }
})

// ---- what lands second
test('the goods cannot be changed in the interval the other side settles', () => {
  for (const seller of [0, 1]) {
    const buyer = 1 - seller, two = []
    two[seller] = { pack: [{ item: 'steel-sword', qty: 1 }, { item: 'bones', qty: 1 }] }; two[buyer] = {}
    let s = world(...two); of(s, buyer).gold = 50
    const put = (slot) => [seller, { type: 'trade', with: id(buyer), slots: [slot], gold: 0 }]
    s = go(s, put(0)); s = go(s, [buyer, { type: 'trade', with: id(seller), slots: [], gold: 50 }])
    s = go(s, [buyer, { type: 'settle', items: [{ item: 'steel-sword', qty: 1 }], gold: 0 }], put(1))
    assert.equal(of(s, buyer).trade.settled, false, 'a yes to a sword is not a yes to a bone')
    s = go(s, [seller, { type: 'settle', items: [], gold: 50 }])
    assert.equal(of(s, buyer).gold, 50)
  }
})

test('settling says what it accepts, to the thing and the coin', () => {
  let s = world({ pack: [{ item: 'logs', qty: 1 }] }, {}); of(s, 0).gold = 5
  s = go(s, [0, { type: 'trade', with: id(1), slots: [0], gold: 5 }]); s = go(s, [1, { type: 'trade', with: id(0), slots: [], gold: 0 }])
  const said = (items, gold) => of(go(s, [1, { type: 'settle', items, gold }]), 1).trade.settled
  assert.equal(said([{ item: 'logs', qty: 1 }], 5), true)
  for (const [items, gold] of [[[], 5], [[{ item: 'logs', qty: 1 }], 4], [[{ item: 'logs', qty: 2 }], 5], [[{ item: 'bones', qty: 1 }], 5]])
    assert.equal(said(items, gold), false, JSON.stringify([items, gold]))
  const shape = (o) => E.validateInputShape({ playerId: id(0), worldId: WID, tick: 1, sig: 'a'.repeat(128), type: 'settle', ...o })
  assert.equal(shape({ items: [], gold: 0 }) ?? null, null)
  for (const o of [{}, { items: [] , gold: -1 }, { items: [{ item: 'logs' }], gold: 0 }, { items: [{ item: 'logs', qty: 0 }], gold: 0 },
    { items: [{ item: 'logs', qty: 1, x: 1 }], gold: 0 }, { items: Array(99).fill({ item: 'logs', qty: 1 }), gold: 0 }, { items: {}, gold: 0 }])
    assert.ok(shape(o), JSON.stringify(o).slice(0, 80))
})

test('no spell goes through a truce laid in the same interval', () => {
  for (const spell of ['rot', 'taking', 'withering', 'waking']) for (const caster of [0, 1]) {
    const friend = 1 - caster, three = []
    three[caster] = { ...sorcerer, health: 30 }; three[friend] = { calling: 'sorcerer', pack: [{ item: 'sigil', qty: 50 }] }; three[2] = { at: [6, 7] }
    three[0].at = [6, 6]; three[1].at = [7, 7]
    const s = world(...three), was = sigils(s, caster)
    const t = go(s, [friend, { type: 'still', target: id(2) }], [caster, { type: spell, targetId: id(2) }])
    assert.ok(of(t, 2).stilledUntil > t.tick, 'the truce was laid')
    if (friend !== 0) continue                             // the spell came first, and that is fair
    assert.equal(of(t, 2).health, 60, spell); assert.equal(of(t, 2).rottingUntil, undefined); assert.equal(of(t, 2).witheredUntil, undefined)
    assert.equal(sigils(t, caster), was, 'and nothing was spent on it')
  }
})

test('a gambit keeps the rules of the two beasts that have their own', () => {
  const beast = (type, over, weapon, far) => {
    const s = world({ weapon, pack: [{ item: 'arrows', qty: 50 }], at: [20, 20] })
    const full = E.MOB_STATS[type].maxHealth
    s.mobs.m = { type, x: 20 + far, y: 20, spawnX: 20 + far, spawnY: 20, health: full, respawnAt: 0, ...over }
    const idle = JSON.stringify(of(go(s), 0).action)          // a beast that strikes first is answered
    const took = (d) => { const t = go(s, [0, d]); return JSON.stringify(of(t, 0).action) !== idle || of(t, 0).lastSwing !== of(s, 0).lastSwing || t.mobs.m.health < full }
    return [took({ type: 'attack', mobId: 'm' }), took({ type: 'gambit', targetId: 'm' })]
  }
  const kinds = (k) => Object.keys(E.MOB_STATS).filter((t) => E.MOB_STATS[t][k])
  assert.ok(kinds('mirrors').length && kinds('meleeOnly').length)
  for (const t of kinds('mirrors')) {
    assert.deepEqual(beast(t, { bound: id(1) }, 'iron-dagger', 1), [false, false], t + ' bound to another')
    assert.deepEqual(beast(t, { bound: id(0) }, 'iron-dagger', 1), [true, true], t + ' bound to you')
    // and two who set on her in one interval are not both let in
    for (const type of ['attack', 'gambit']) {
      let s = world({ weapon: 'iron-dagger', at: [20, 20] }, { weapon: 'iron-dagger', at: [20, 22] })
      s.mobs.m = { type: t, x: 20, y: 21, spawnX: 20, spawnY: 21, health: E.MOB_STATS[t].maxHealth, respawnAt: 0 }
      const d = type === 'attack' ? { type, mobId: 'm' } : { type, targetId: 'm' }
      s = go(s, [0, d], [1, d])
      assert.equal(s.mobs.m.bound, id(0), type); assert.ok(of(s, 0).action, type); assert.equal(of(s, 1).action, null, type)
    }
  }
  for (const t of kinds('meleeOnly')) assert.deepEqual(beast(t, {}, 'horn-bow', 3), [false, false], t + ' from a distance')
  // a bow does nothing to the dragon even from beside it, and a javelin does
  for (const [w, r] of Object.entries(E.WEAPONS)) if (r.ranged) {
    const may = /javelin/.test(w)
    let s = world({ weapon: w, pack: [{ item: 'arrows', qty: 50 }, { item: 'shot', qty: 50 }, { item: 'gunpowder', qty: 50 }, ...(may ? [{ item: w, qty: 50 }] : [])], at: [20, 20] })
    s.mobs.m = { type: 'dragon', x: 21, y: 20, spawnX: 21, spawnY: 20, health: 420, respawnAt: 0 }
    for (const d of [{ type: 'attack', mobId: 'm' }, { type: 'gambit', targetId: 'm' }]) {
      let t = structuredClone(s)
      // a javelin can miss many times running, so it is thrown until one lands
      for (let i = 0; i < (may ? 400 : 20) && t.mobs.m.health >= 420; i++) { of(t, 0).health = 60; Object.assign(t.mobs.m, { x: 21, y: 20 }); t = go(t, [0, d]) }
      assert.equal(t.mobs.m.health < 420, may, w + ' ' + d.type)
    }
  }
  // and a dragon that breathed on an archer is not answered from across the floor
  for (const far of [3, 5]) {
    let s = world({ weapon: 'horn-bow', pack: [{ item: 'arrows', qty: 50 }], at: [20, 20] })
    s.mobs.m = { type: 'dragon', x: 20 + far, y: 20, spawnX: 20 + far, spawnY: 20, health: 420, respawnAt: 0 }
    s = go(s); assert.ok(of(s, 0).health < 60, 'it breathed')
    assert.equal(E.countItem(of(s, 0).inventory, 'arrows'), 50); assert.equal(s.mobs.m.health, 420)
  }
  assert.deepEqual(beast('goblin', {}, 'horn-bow', 3), [true, true])
})
