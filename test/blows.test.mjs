// A GAMBIT SAYS WHAT EACH OF ITS BLOWS DID, WHOEVER TOOK THEM, and a bow that
// strings nothing goes on shooting. A beast's gambit was one number, a miss was
// left out of a citizen's, and a hollow bow loosed once at a beast and stopped.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const _w = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('blows', 'a'.repeat(64), 0), W = WG.buildWorld(g)
console.warn = _w
const WID = E.worldId(g)

function stand(foe, weapon) {
  const s = structuredClone(W), who = E.generateIdentity(), other = E.generateIdentity()
  const [id, m] = Object.entries(s.mobs).find(([, b]) => b.type === 'dragon')
  const at = foe === 'beast' ? m : { x: 6, y: 6 }   // the Wilds, where a citizen may be struck
  E.addPlayer(s, who.playerId, at.x, at.y)
  E.addPlayer(s, other.playerId, at.x + 1, at.y)
  for (const p of [s.players[who.playerId], s.players[other.playerId]]) {
    for (const k of ['prowess', 'marksmanship']) p.skills[k] = E.XP_TABLE[40]
    p.inventory.fill(null)
  }
  const p = s.players[who.playerId]
  p.equipment.weapon = { item: weapon, qty: 1 }
  if (!E.WEAPONS[weapon].noAmmo) p.inventory[0] = { item: 'arrows', qty: 500 }
  return { s, who, id: foe === 'beast' ? id : other.playerId }
}
const press = (c, s, type) => E.signInput({ worldId: WID, playerId: c.who.playerId, tick: s.tick, type,
  ...(type === 'attack' ? { mobId: c.id } : { targetId: c.id }) }, c.who.privateKey)

for (const foe of ['beast', 'citizen']) for (const weapon of ['quick-dagger', 'horn-bow'])
  test(`a ${weapon} gambit on a ${foe} says what each blow did, misses too`, () => {
    const c = stand(foe, weapon), seen = []
    const of = (s) => foe === 'beast' ? s.mobs[c.id] : s.players[c.id]
    let s = c.s
    for (let i = 0; i < 300 && seen.length < 12; i++) {
      for (const p of Object.values(s.players)) p.health = 90
      of(s).health = foe === 'beast' ? 300 : 90
      const was = of(s).health, last = s.players[c.who.playerId].lastSwing
      s = E.nextState(s, [press(c, s, 'gambit')])
      assert.equal(E.validateState(s) ?? null, null)
      const p = s.players[c.who.playerId]
      if (p.lastSwing === last || !(p.lastSwing > s.tick)) {
        if (foe === 'beast') assert.equal(of(s).blows, undefined, 'last interval\'s blows were kept')
        continue
      }
      const b = of(s).blows
      assert.equal(b?.length, E.WEAPONS[weapon].blows)
      if (foe === 'beast') assert.equal(b.reduce((t, x) => t + x, 0), was - of(s).health)
      seen.push(b)
    }
    assert.equal(seen.length, 12, 'the gambits never went')
    assert.ok(seen.flat().includes(0), 'no miss was ever written down')
    assert.ok(seen.flat().some((x) => x > 0))
  })

test('a state with a false list of blows on a beast is refused', () => {
  const s = structuredClone(W), m = Object.values(s.mobs)[0]
  for (const [blows, says] of [[[1, 0, 4], null], [[-1], 'malformed blow'], [Array(9).fill(1), 'malformed blow list'], ['4', 'malformed blow list']]) {
    m.blows = blows
    assert.equal(E.validateState(s) ?? null, says)
  }
})

for (const foe of ['beast', 'citizen'])
  test(`a hollow bow goes on shooting at a ${foe}`, () => {
    const c = stand(foe, 'hollow-bow')
    let s = c.s, shots = 0
    // three apart, and held there: beside its mark a bow is a club
    const hold = () => {
      const q = foe === 'beast' ? s.mobs[c.id] : s.players[c.id], p = s.players[c.who.playerId]
      Object.assign(q, { x: 9, y: 6, health: 90 }); Object.assign(p, { x: 6, y: 6, health: 90 })
      if (foe === 'beast') { q.type = 'troll'; q.hx = 9; q.hy = 6 }
    }
    hold()
    s = E.nextState(s, [press(c, s, foe === 'beast' ? 'attack' : 'attackp')])
    for (let i = 0; i < 12; i++) {
      hold()
      const last = s.players[c.who.playerId].lastSwing
      s = E.nextState(s, [])
      if (s.players[c.who.playerId].lastSwing !== last) shots++
    }
    assert.equal(shots, 6, 'one press is a fight, not a shot')
  })

const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
test('the window knows which weapons shoot themselves and which shoot nothing', () => {
  const told = (name) => [...new RegExp(`const ${name} = new Set\\((\\[[^\\]]*\\])\\)`).exec(win)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]).sort()
  const arms = Object.entries(E.WEAPONS)
  assert.deepEqual(told('NO_AMMO'), arms.filter(([, w]) => w.noAmmo && w.ranged).map(([k]) => k).sort())
  assert.deepEqual(told('SELF_AMMO'), arms.filter(([, w]) => w.selfAmmo && !w.noAmmo).map(([k]) => k).sort())
})

test('the window shows a burst blow by blow only when it adds up', () => {
  const at = win.indexOf('function burstOf(')
  const burstOf = new Function(win.slice(at, win.indexOf('\n}', at) + 2) + '; return burstOf')()
  assert.deepEqual(burstOf({ hp: 9, blows: [3, 0, 4] }, 7), [3, 0, 4])
  assert.equal(burstOf({ hp: 9, blows: [3, 0, 4] }, 9), null)
  assert.deepEqual(burstOf({ hp: 0, blows: [3, 9] }, 5), [3, 9])
  assert.deepEqual(burstOf({ hp: 9, blows: [0, 0, 0] }, 0), [0, 0, 0])
  assert.equal(burstOf({ hp: 9, blows: [7] }, 7), null)
  assert.equal(burstOf({ hp: 9 }, 7), null)
})

// the same two citizens under the same beacon, in a quick suit and out of it.
// A small bare field, because the island is slow and nothing on it is asked.
function shots(weapon, gap) {
  const fg = E.makeGenesis('shots', 'a'.repeat(64), 0, 60, 40), FID = E.worldId(fg), field = E.newWorld(fg)
  const who = E.generateIdentity(), other = E.generateIdentity()
  E.addPlayer(field, who.playerId, 20, 20)
  E.addPlayer(field, other.playerId, 20 + gap, 20)
  for (const p of Object.values(field.players)) {
    for (const k of ['prowess', 'marksmanship']) p.skills[k] = E.XP_TABLE[40]
    p.inventory.fill(null)
  }
  field.players[who.playerId].equipment.weapon = { item: weapon, qty: 1 }
  field.players[who.playerId].inventory[0] = { item: 'arrows', qty: 500 }
  const run = (suit) => {
    let s = structuredClone(field)
    const seen = []
    for (const item of suit) s.players[other.playerId].equipment[item === 'quick-helm' ? 'head' : 'body'] = { item, qty: 1 }
    for (let i = 0; i < 160; i++) {
      for (const p of Object.values(s.players)) p.health = 60
      s.players[other.playerId].action = null
      s = E.nextState(s, [E.signInput({ worldId: FID, playerId: who.playerId, tick: s.tick, type: 'attackp', targetId: other.playerId }, who.privateKey)])
      seen.push(s.players[other.playerId].health)
    }
    return { seen, left: s.players[who.playerId].inventory[0].qty }
  }
  return { suited: run(['quick-helm', 'quick-plate']), bare: run([]) }
}
test('a sigil bow shoots a quick suit as if it were not there, and spends every arrow', () => {
  const sig = shots('sigil-bow', 3), horn = shots('horn-bow', 3), club = shots('sigil-bow', 1)
  assert.ok(sig.bare.seen.some((h) => h < 60), 'nothing landed')
  assert.deepEqual(sig.suited, sig.bare)
  assert.notDeepEqual(horn.suited.seen, horn.bare.seen, 'a suit did nothing against a horn bow')
  assert.equal(sig.bare.left, 420, 'eighty shots are eighty arrows')
  assert.notDeepEqual(club.suited.seen, club.bare.seen, 'swung as a club it still went through the suit')
})

test('a blow that both begins the fight and ends it is still thrown at what it killed', () => {
  // neither state names the target then, and a gambit went off behind the
  // citizen's back: the body it fell on is the only thing that says
  const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
  const i = win.indexOf('function foughtNow('), body = win.slice(i, win.indexOf('\n}', i) + 2)
  const fought = new Function('inAFight', 'reachOfItem', body + '; return foughtNow')(
    (a) => a?.type === 'attack' || a?.type === 'attackp', () => 5)
  const me = { x: 10, y: 10, hp: 50, action: null, equipment: { weapon: { item: 'horn-bow' } } }
  const at = (x, hp) => ({ x, y: 10, hp })
  const prev = { players: { me, other: at(13, 40) }, mobs: { west: at(7, 9), east: at(11, 9), far: at(30, 9) } }
  const after = (mobs, other = 40, was = null) => fought('me', me,
    { ...prev, players: { ...prev.players, me: { ...me, action: was } } }, { players: { me, other: at(13, other) }, mobs })
  assert.deepEqual(after({ west: at(7, 0), east: at(11, 9), far: at(30, 0) }), { type: 'attack', mobId: 'west' })
  assert.deepEqual(after({ east: at(11, 9), far: at(30, 9) }), { type: 'attack', mobId: 'west' }, 'a body already cleared away')
  assert.deepEqual(after(prev.mobs, 0), { type: 'attackp', targetId: 'other' })
  assert.equal(after(prev.mobs), null, 'nobody was hurt')
  // the fight they were in is believed over a nearer body somebody else hurt
  const was = { type: 'attack', mobId: 'west' }
  assert.equal(after({ west: at(7, 0), east: at(11, 3), far: at(30, 9) }, 40, was), was)
})

test('a hand cannon that bursts is shown and said, and one put away is not', () => {
  const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
  const seen = new Function(/const burstSeen = [\s\S]*?\n(?=const BURST_AT)/.exec(win)[0] + 'return burstSeen')()
  const gun = (n, w, inv = []) => ({ equipment: { weapon: w && { item: w } }, shotsFired: n, inventory: inv })
  assert.equal(seen(gun(23, 'handgonne'), gun(24, null)), true)
  assert.equal(seen(gun(23, 'handgonne'), gun(24, 'handgonne')), false)
  assert.equal(seen(gun(23, 'handgonne', [null]), gun(23, null, [{ item: 'handgonne' }])), false)
  assert.match(win, /feed\('Your hand cannon bursts\./)
})
