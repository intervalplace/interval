// THE SIPHON EATS, WHOEVER IT IS POINTED AT. It burned nothing on a beast and
// a gambit on a citizen was free, so a siphon never needed filling. And a
// recipe is counted in units, or a heap of sigils is one sigil.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const _w = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('siphon', 'a'.repeat(64), 0), W = WG.buildWorld(g)
console.warn = _w
const WID = E.worldId(g)
const held = (p, item) => p.inventory.reduce((a, sl) => a + (sl?.item === item ? sl.qty ?? 1 : 0), 0)

function stand(foe, measures) {
  const s = structuredClone(W), who = E.generateIdentity(), other = E.generateIdentity()
  const [id, m] = Object.entries(s.mobs).find(([, b]) => b.type === 'dragon')
  const at = foe === 'beast' ? m : { x: 6, y: 6 }   // the Wilds, where a citizen may be struck
  E.addPlayer(s, who.playerId, at.x, at.y)
  E.addPlayer(s, other.playerId, at.x + 1, at.y)
  for (const p of [s.players[who.playerId], s.players[other.playerId]]) {
    for (const k of ['prowess', 'earthcraft', 'sorcery']) p.skills[k] = E.XP_TABLE[40]
    p.inventory.fill(null)
  }
  const p = s.players[who.playerId]
  p.equipment.weapon = { item: 'fire-siphon', qty: 1 }
  for (let i = 0; i < measures; i++) p.inventory[i] = { item: 'brimstone', qty: 1 }
  return { s, who, targetId: foe === 'beast' ? id : other.playerId }
}
const sign = (c, s, type) => E.signInput({ worldId: WID, playerId: c.who.playerId, tick: s.tick, type,
  ...(type === 'attack' ? { mobId: c.targetId } : { targetId: c.targetId }) }, c.who.privateKey)

// strikes so many times, whole each time, and says what was left after each
function strikes(foe, verb, measures, n) {
  const c = stand(foe, measures), left = []
  let s = c.s, last
  for (let i = 0; i < n * 8 && left.length < n; i++) {
    for (const p of Object.values(s.players)) { p.health = 90; p.burnUntil = 0 }
    if (s.mobs[c.targetId]) s.mobs[c.targetId].health = 300
    const inp = sign(c, s, verb)
    last = s.players[c.who.playerId].lastSwing
    s = E.nextState(s, [inp])
    if (s.players[c.who.playerId].lastSwing !== last) left.push(held(s.players[c.who.playerId], 'brimstone'))
  }
  assert.equal(E.validateState(s) ?? null, null)
  return left
}

for (const foe of ['beast', 'citizen']) for (const verb of [foe === 'beast' ? 'attack' : 'attackp', 'gambit'])
  test(`${verb} on a ${foe} burns a measure every eight blows, and a dry siphon does not light`, () => {
    const per = E.WEAPONS['fire-siphon'].per
    const left = strikes(foe, verb, 2, 20)
    assert.equal(left.length, per * 2, 'two measures are sixteen blows and no more')
    assert.deepEqual(left, [...Array(per - 1).fill(2), ...Array(per).fill(1), 0])
    assert.deepEqual(strikes(foe, verb, 0, 4), [], 'a dry one swung')
  })

test('a recipe counts what is in a heap', () => {
  const s = structuredClone(W), who = E.generateIdentity()
  const an = Object.values(s.nodes).find((n) => n.type === 'anvil')
  E.addPlayer(s, who.playerId, an.x + 1, an.y)
  const p = s.players[who.playerId]
  for (const k of ['prowess', 'earthcraft', 'sorcery']) p.skills[k] = E.XP_TABLE[40]
  const forge = (n) => {
    p.inventory.fill(null)
    p.inventory[0] = { item: 'horn-bow', qty: 1 }; p.inventory[1] = { item: 'sigil', qty: n }
    return E.signInput({ worldId: WID, playerId: who.playerId, tick: s.tick, type: 'smith', recipe: 'sigil-bow' }, who.privateKey)
  }
  assert.equal(held(E.nextState(s, [forge(2)]).players[who.playerId], 'sigil-bow'), 0, 'two sigils are not three')
  const made = E.nextState(s, [forge(5)]).players[who.playerId]
  assert.equal(held(made, 'sigil-bow'), 1)
  assert.equal(held(made, 'sigil'), 2, 'it takes three and leaves the rest')
})
