// THE ROT AND THE WITHERING, SPOKEN AT A BEAST. Both leave a mark on the body
// they land on. A citizen was allowed to carry it and a beast was not, so a
// node refused the next checkpoint of a world where somebody had cast one.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const _w = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('rot', 'a'.repeat(64), 0), W = WG.buildWorld(g)
console.warn = _w
const WID = E.worldId(g)

for (const [spell, marks] of [['rot', ['rottingUntil', 'rotBy']], ['withering', ['witheredUntil']]]) {
  test(`the ${spell} on a beast leaves a lawful world, and does not outlive the body`, () => {
    let s = structuredClone(W)
    const who = E.generateIdentity()
    const [id, m] = Object.entries(s.mobs).find(([, b]) => b.type === 'wolf')
    E.addPlayer(s, who.playerId, m.x, m.y)
    const p = s.players[who.playerId]
    p.skills.sorcery = E.XP_TABLE[90]
    p.calling = 'sorcerer'
    p.book = 'barrow'
    p.equipment.weapon = { item: 'bone-staff', qty: 1 }
    p.inventory.fill(null); p.inventory[0] = { item: 'sigil', qty: 20 }
    const lawful = (t, when) => assert.equal(E.validateState(t) ?? null, null, when)
    lawful(s, 'before')
    const cast = E.signInput({ worldId: WID, playerId: who.playerId, tick: s.tick, type: spell, targetId: id }, who.privateKey)
    s = E.nextState(s, [cast])
    for (const k of marks) assert.ok(s.mobs[id][k] !== undefined, 'it landed: ' + k)
    lawful(s, 'with it on')
    for (const k of marks) {
      const bad = structuredClone(s); bad.mobs[id][k] = -1
      assert.ok(E.validateState(bad), 'and a nonsense ' + k + ' is refused')
    }
    // struck down with the mark still on it, it rises without
    s.mobs[id].health = 0; s.mobs[id].respawnAt = s.tick + 2
    s = E.nextState(s, []); lawful(s, 'dead')
    for (let i = 0; i < 3; i++) s = E.nextState(s, [])
    assert.ok(s.mobs[id].health > 0, 'it rose')
    for (const k of marks) assert.equal(s.mobs[id][k], undefined, 'and rose clean of ' + k)
    lawful(s, 'risen')
  })
}
