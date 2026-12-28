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

// a sorcerer of the barrow book, standing on a beast of this kind
function sorcerer(type) {
  const s = structuredClone(W), who = E.generateIdentity()
  const [id, m] = Object.entries(s.mobs).find(([, b]) => b.type === type)
  E.addPlayer(s, who.playerId, m.x, m.y)
  const p = s.players[who.playerId]
  p.skills.sorcery = E.XP_TABLE[90]
  p.calling = 'sorcerer'
  p.book = 'barrow'
  p.equipment.weapon = { item: 'bone-staff', qty: 1 }
  p.inventory.fill(null); p.inventory[0] = { item: 'sigil', qty: 20 }
  const cast = (t, spell) => E.nextState(t, [E.signInput({ worldId: WID, playerId: who.playerId,
    tick: t.tick, type: spell, targetId: id }, who.privateKey)])
  return { s, id, m, p, who, cast }
}
const lawful = (t, when) => assert.equal(E.validateState(t) ?? null, null, when)

for (const [spell, marks] of [['rot', ['rottingUntil', 'rotBy']], ['withering', ['witheredUntil']]]) {
  test(`the ${spell} on a beast leaves a lawful world, and does not outlive the body`, () => {
    const c = sorcerer('wolf'), { id } = c
    let s = c.s
    lawful(s, 'before')
    s = c.cast(s, spell)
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

// The three that take life. A beast they killed used to be whole again at the
// next look, with nothing on the ground where it fell.
for (const spell of ['rot', 'taking', 'waking']) {
  const kill = (type, gone = false) => {
    const c = sorcerer(type), { id } = c
    let s = c.s
    s.mobs[id].health = 1; c.p.health = 10
    const before = new Set(Object.keys(s.ground))
    for (let i = 0; i < 60 && s.mobs[id].health > 0; i++) {
      if (!(s.mobs[id].rottingUntil > s.tick) && s.players[c.who.playerId]) {
        const p = s.players[c.who.playerId]
        p.x = s.mobs[id].x; p.y = s.mobs[id].y; p.health = 10; p.action = null
        s = c.cast(s, spell)
        if (gone) delete s.players[c.who.playerId]
      } else s = E.nextState(s, [])
      lawful(s, spell)
    }
    const left = Object.entries(s.ground).filter(([k]) => !before.has(k) && k.includes('-' + id + '-')).map(([, v]) => v.item)
    return { s, id, left, by: c.who.playerId }
  }
  test(`a beast killed by the ${spell} stays down its time and leaves what it carried`, () => {
    for (const type of ['wolf', 'goblin']) {
      let { s, id, left } = kill(type)
      const stats = E.MOB_STATS[type]
      assert.ok(s.mobs[id].health <= 0, 'it is dead')
      assert.equal(s.mobs[id].respawnAt, s.tick + stats.respawn, 'and down for its own time')
      for (const d of stats.drops.filter((d) => d.chance === undefined)) assert.ok(left.includes(d.item), type + ' left ' + d.item)
      for (let i = 0; i < 5; i++) { s = E.nextState(s, []); assert.ok(s.mobs[id].health <= 0, 'still down') }
    }
  })
  test(`the ${spell} spends a life of a finite beast, and takes the dragon's bow`, () => {
    const l = kill('mere-lamprey')
    assert.equal(l.s.mobs[l.id].slain, 1)
    const d = kill('dragon')
    assert.ok(d.left.includes('dragonbow') || Object.values(d.s.ground).some((v) => v.item === 'dragonbow'))
    assert.equal(d.s.bowOut, true)
  })
  if (spell === 'rot') test('the rot outlives its caster, and the body still falls', () => {
    const r = kill('wolf', true)
    assert.equal(r.s.players[r.by], undefined)
    assert.ok(r.s.mobs[r.id].health <= 0 && r.left.length > 0)
  })
}
