// SIGILS STACK, AND A GAMBIT GOES OFF IN A RUNNING FIGHT.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const _w = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('sigils', 'a'.repeat(64), 0), W = WG.buildWorld(g)
console.warn = _w
const WID = E.worldId(g)

// one citizen, trained, standing at a place, with somebody hurt beside them
function scene(at, weapon) {
  const s = structuredClone(W), who = E.generateIdentity(), other = E.generateIdentity()
  E.addPlayer(s, who.playerId, at.x, at.y)
  E.addPlayer(s, other.playerId, at.x + 1, at.y)
  const p = s.players[who.playerId], o = s.players[other.playerId]
  for (const k of ['sorcery', 'prowess', 'marksmanship']) p.skills[k] = E.XP_TABLE[99]
  p.inventory.fill(null)
  if (weapon) p.equipment.weapon = { item: weapon, qty: 1 }
  p.health = 5; o.health = 5
  const run = (t, type, more) => E.nextState(t, type ? [E.signInput({ worldId: WID, playerId: who.playerId,
    tick: t.tick, type, ...more }, who.privateKey)] : [])
  return { s, p, o, me: who.playerId, them: other.playerId, run }
}
const beastAt = (type) => Object.entries(W.mobs).find(([, b]) => b.type === type)
const sigils = (s, id) => s.players[id].inventory.filter((sl) => sl?.item === 'sigil').map((sl) => sl.qty)
const [WOLF, wolf] = beastAt('wolf')

const SPENDS = [
  ['cast', null, 1, () => ({ spell: 'mend' })],
  ['mendp', 'wand', 1, (c) => ({ target: c.them })],
  ['still', null, 3, () => ({ target: WOLF })],
  ['seal', 'goo-staff', 1, () => ({ groundId: 'gg' })],
  ['unmake', 'goo-staff', 1, () => ({ groundId: 'gg' })],
]
for (const [type, weapon, cost, args] of SPENDS) {
  test(`${type} takes ${cost} from a heap of sigils and leaves the rest`, () => {
    const c = scene(wolf, weapon)
    c.p.inventory[4] = { item: 'sigil', qty: 9 }
    c.s.ground = { ...c.s.ground, gg: { item: 'planks', qty: 1, x: wolf.x, y: wolf.y, by: c.me, expiresAt: c.s.tick + 50 } }
    assert.deepEqual(sigils(c.run(c.s, type, args(c)), c.me), [9 - cost])
    // and the last of it empties the slot
    c.p.inventory[4].qty = cost
    assert.deepEqual(sigils(c.run(c.s, type, args(c)), c.me), [])
  })
}

test('a pressed sigil joins the heap, and a master presses two', () => {
  const altar = Object.values(W.nodes).find((n) => n.type === 'altar')
  const side = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => ({ x: altar.x + x, y: altar.y + y }))
    .find((q) => !Object.values(W.nodes).some((n) => n.x === q.x && n.y === q.y))
  for (const [calling, made] of [[null, 1], ['sorcerer', 2]]) {
    const c = scene(side)
    if (calling) { c.p.calling = calling; c.p.raised = 1; c.p.skills.sorcery = E.xpForLevel ? E.xpForLevel(100) : 1e9 }
    for (let i = 0; i < c.p.inventory.length; i++) c.p.inventory[i] = { item: 'bones', qty: 1 }
    for (const i of [2, 5, 7]) c.p.inventory[i] = { item: 'quick-stone', qty: 1 }
    c.p.inventory[9] = { item: 'sigil', qty: 4 }
    const t = c.run(c.s, 'invoke')
    assert.deepEqual(sigils(t, c.me), [4 + made], calling ?? 'nobody in particular')
    assert.equal(t.players[c.me].inventory.filter((sl) => !sl).length, 3)
  }
})

// one that waits for the arm, in the hand of somebody whose arm never rests
for (const [weapon, w9] of Object.entries(E.WEAPONS).filter(([, x]) => x.gambit && x.gambit !== 'now')) {
  test(`the ${weapon} gambit goes off in the middle of a fight, in the next swing's place`, () => {
    const [id, m] = beastAt('dummy')
    const c = scene({ x: m.x - 1, y: m.y }, weapon)
    c.p.health = E.maxHealth ? E.maxHealth(c.p) : 10
    c.p.inventory[0] = { item: 'arrows', qty: 90 }; c.p.inventory[1] = { item: 'shot', qty: 90 }
    c.p.inventory[2] = { item: 'fire-arrows', qty: 90 }; c.p.inventory[3] = { item: 'gunpowder', qty: 90 }
    let s = c.run(c.s, 'attack', { mobId: id })
    const last = () => s.players[c.me].lastSwing
    for (let i = 0; i < 12 && last() !== s.tick; i++) s = c.run(s)
    assert.equal(last(), s.tick, 'the fight is running')
    const swung = last(), every = w9.every ?? 2
    let asked = 0
    while (last() === swung && asked++ < 12) s = c.run(s, 'gambit', { targetId: id })
    assert.ok(last() > s.tick, 'an ordinary swing went instead')
    assert.equal(s.tick, swung + every, 'and no sooner than the arm is back')
  })
}

test('the two mendings share one rest, whichever body was mended', () => {
  const REST = 25
  for (const [first, second] of [['mendp', 'mendp'], ['mendp', 'cast'], ['cast', 'mendp']]) {
    const c = scene(wolf, 'wand'), more = { mendp: { target: c.them }, cast: { spell: 'mend' } }
    // sworn, or the first lesson brings an unsworn caster down under the level
    c.p.calling = 'sorcerer'; c.p.raised = 1; c.p.skills.sorcery = E.XP_TABLE[100] ?? E.XP_TABLE[99]
    c.p.inventory[4] = { item: 'sigil', qty: 9 }
    const t = c.run(c.s, first, more[first])
    assert.deepEqual(sigils(t, c.me), [8])
    const again = (at) => {
      const u = structuredClone(t); u.tick = at
      return sigils(c.run(u, second, more[second]), c.me)[0]
    }
    const from = t.players[c.me].lastMend
    assert.equal(again(from + REST - 1), 8, first + ' then ' + second + ' too soon')
    assert.equal(again(from + REST), 7, first + ' then ' + second + ' after the rest')
  }
})
