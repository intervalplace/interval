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

function stand(foe, weapon, kind = 'dragon') {
  const s = structuredClone(W), who = E.generateIdentity(), other = E.generateIdentity()
  const [id, m] = Object.entries(s.mobs).find(([, b]) => b.type === kind)
  const at = foe === 'beast' ? m : { x: 6, y: 6 }   // the Wilds, where a citizen may be struck
  E.addPlayer(s, who.playerId, at.x, at.y)
  // far from a beast: burned beside it they strike back, and their blow is counted as ours
  E.addPlayer(s, other.playerId, foe === 'beast' ? 6 : at.x + 1, foe === 'beast' ? 6 : at.y)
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

for (const foe of ['beast', 'citizen']) for (const weapon of ['iron-dagger', 'steel-dagger', 'quick-dagger', 'horn-bow'])
  test(`a ${weapon} gambit on a ${foe} says what each blow did, misses too`, () => {
    const c = stand(foe, weapon, weapon === 'horn-bow' ? 'great-spider' : 'dragon'), seen = []
    const of = (s) => foe === 'beast' ? s.mobs[c.id] : s.players[c.id]
    let s = c.s
    for (let i = 0; i < 300 && seen.length < 12; i++) {
      for (const p of Object.values(s.players)) p.health = 90
      of(s).health = foe === 'beast' ? 300 : 90
      // a dagger reaches the tile beside, not the corner and not its own: go with the beast
      if (foe === 'beast') Object.assign(s.players[c.who.playerId], { x: of(s).x + 1, y: of(s).y })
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

// One heavy bolt that armour does not turn, and one load in three pieces.
for (const foe of ['beast', 'citizen']) for (const [weapon, load, blows, rests] of [['crossbow', 'arrows', 1, 9], ['handgonne', 'shot', 3, 5]])
  test(`a ${weapon} gambit on a ${foe} spends one round, and rests the arm ${rests}`, () => {
    let gone = 0
    for (let i = 0; i < 40 && !gone; i++) {
      const c = stand(foe, weapon, 'troll'), me = c.who.playerId
      const p = c.s.players[me]; p.inventory[0] = { item: load, qty: 1 }
      const at = foe === 'beast' ? c.s.mobs[c.id] : c.s.players[c.id]
      Object.assign(p, { x: at.x + 3, y: at.y })            // a troll may close a tile before the shot
      let s = c.s
      for (let k = 0; k < 3 && !gone; k++) {
        const t = s.tick; s = E.nextState(s, k ? [] : [press(c, s, 'gambit')])
        assert.equal(E.validateState(s) ?? null, null)
        const q = s.players[me]; if (!(q.lastSwing > t)) continue
        // a beast that stepped up beside them first was struck with the stock
        const b = s.mobs[c.id]; if (b && Math.max(Math.abs(q.x - b.x), Math.abs(q.y - b.y)) <= 1) break
        gone++
        assert.equal((foe === 'beast' ? s.mobs[c.id] : s.players[c.id]).blows?.length, blows)
        assert.equal(q.inventory.some((sl) => sl?.item === load), false, 'the only round it had')
        assert.equal(q.lastSwing + E.WEAPONS[weapon].every - s.tick, rests)
      }
    }
    assert.ok(gone, 'the gambit never went')
  })

test('armour does not turn an aimed bolt, and does turn a burning one', () => {
  // the same shot at the same moment, at somebody bare and at somebody in plate
  const c = stand('citizen', 'crossbow'), me = c.who.playerId
  c.s.nodes = {}; c.s.mobs = {}
  Object.assign(c.s.players[me], { x: c.s.players[c.id].x + 2, y: c.s.players[c.id].y })
  const lands = (load, plated, k) => {
    let s = structuredClone(c.s)
    s.beacon = k.toString(16).padStart(64, '0')
    s.players[me].inventory[0] = { item: load, qty: 5 }
    if (plated) for (const [slot, item] of [['head', 'quick-helm'], ['body', 'quick-plate']]) s.players[c.id].equipment[slot] = { item, qty: 1 }
    s = E.nextState(s, [press(c, s, 'gambit')])
    if (!s.players[c.id].blows) s = E.nextState(s, [])
    assert.equal(s.players[c.id].blows?.length, 1, 'the gambit never went')
    return s.players[c.id].blows[0]
  }
  const turned = { arrows: 0, 'fire-arrows': 0 }
  let hit = 0
  for (let k = 1; k <= 150; k++) for (const load of Object.keys(turned)) {
    const bare = lands(load, false, k), plate = lands(load, true, k)
    if (bare) hit++
    if (bare !== plate) turned[load]++
  }
  assert.ok(hit > 50)
  assert.equal(turned.arrows, 0, 'armour turned an aimed bolt')
  assert.ok(turned['fire-arrows'] > 3, 'a burning one went round it')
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

// THE LIVE WORLD WORKS A DEED AN INTERVAL OR TWO AFTER IT IS SENT, which the
// practice world never does, so the walk into reach is played here with that
// delay: the citizen's own functions, and a world that keeps the engine's rules
// for a step, a stride and a blow.
function hands (G) {
  const cut = (a, b) => { const i = win.indexOf(a), j = win.indexOf(b, i); assert.ok(i > 0 && j > i, a); return win.slice(i, j) }
  const code = [
    cut('const FIRE_ARROW_REACH', '// THE SAME RULE FOR AN ORDINARY BLOW'),
    cut('const ORDERS = new Set', 'function goOn'), cut('const foeOf =', '\n'), cut('const inAFight =', '\n'),
    cut('function standingAt', '// §feel: ACT ON THE CLICK'), cut('const DIRS8 =', '\n'), cut('function walledIn(', '// A CRAB IN THE DOORWAY'),
    cut('function allocTick()', 'function renderT('),
  ].join('\n')
  return new Function('G', `
    let world = null, inNought = false, nought = null, lastLive = null, ownKey = {}, moveLock = null, walkGoal = null, lastStamped = 0
    let intent = null, castFor = null, gambitArmed = false, _stuckN = 0, _stuckKey = '', _stuckTick = -9, _movesDropped = 0, travelMark = null
    let _fellOutTick = 0, _fellOutAt = 0
    const window = {}, facing = {}, myId = 'me', W = 100, H = 100, WALK_MAX_STEPS = 512, TALKERS = new Set(), MOB_STATS = {}
    const RANGED_ITEMS = new Set(['wooden-bow', 'dragonbow']), hasAmmoFor = () => true, ammoForItem = () => 'arrows', nockedIsFire = () => false
    const reachOfItem = () => G.reach, dryWeapon = () => null, mayStrikeC = () => true, whyStrike = () => '', callName = () => 'them', say1 = String
    const blockedAt = () => false, bareSite = () => null, standsInBeck = () => null, inTheWay = () => null, feed = (t) => G.said.push(t), send = (a) => { const t = a.do === 'wield' && !G.practice ? allocTick() : a._tick; if (t !== null) G.sent.push({ ...a, _tick: t }) }
    let pendingWield = null
    const spendGambit = () => {}, castWithin = () => false
    ${code}
    return {
      go () { intent = { kind: 'pvpattack', id: 'them', announced: true }; closeIn(world, world.players.me) },
      swap (kept) { const a = { do: 'wield', slot: 0 }; if (!kept || !holdSwap(a)) send(a) },
      walk (x, y) { intent = { kind: 'walk', x, y }; travel(world, world.players.me, intent, false) },
      see (s) { world = s; if (G.practice) { inNought = true; nought = { state: s } }; const me = s.players.me
        if (moveLock && ((me.x === moveLock.x && me.y === moveLock.y) || s.tick >= moveLock.until)) moveLock = null
        if (intent?.id && me.action?.targetId === intent.id) intent = null
        else if (intent?.kind === 'walk') { travel(s, me, intent, false)
          if (intent && me.x === intent.x && me.y === intent.y && !me.action) intent = null }
        else if (intent) closeIn(s, me)
        if (heldSwaps.length) loosenSwap(s, me) },
      hold (item) { wearSoon('weapon', item); holdSwap({ do: 'wield', slot: 0 }) },
      wears: (p) => dressed(p).equipment.weapon?.item ?? null,
    }`)(G)
}
function chase ({ weapon, reach, theirs = () => [0, 0], from = 14, intervals = 40 }) {
  const G = { reach, said: [], sent: [] }, W9 = hands(G)
  let s = { tick: 100, mobs: {}, nodes: {}, ground: {}, players: {
    me: { x: 20, y: 50, hp: 60, equipment: { weapon: { item: weapon } }, inventory: [], action: null },
    them: { x: 20 + from, y: 50, hp: 60, inventory: [], action: null } } }
  const gap = () => Math.max(Math.abs(s.players.me.x - s.players.them.x), Math.abs(s.players.me.y - s.players.them.y))
  const queue = [], stood = []
  const take = () => { for (const a of G.sent.splice(0)) queue.push(a) }
  W9.see(s); W9.go(); take()
  for (let i = 0; i < intervals; i++) {
    const n = structuredClone(s), me = n.players.me, q = n.players.them
    const now = queue.filter((a) => a._tick === s.tick); let stepped = false
    assert.ok(now.length < 2, 'two deeds on one interval annihilate')
    for (const a of now) {
      if (a.do === 'move' || a.do === 'walk') {
        me.x += a.dx; me.y += a.dy; stepped = true
        me.action = a.do === 'walk' && a.steps > 1 ? { type: 'walk', dx: a.dx, dy: a.dy, remaining: a.steps - 1 } : null
      } else {
        const c = Math.max(Math.abs(me.x - q.x), Math.abs(me.y - q.y))
        if (c >= 1 && (reach > 1 ? c <= reach : Math.abs(me.x - q.x) + Math.abs(me.y - q.y) === 1)) return { gap: c, at: i, said: G.said, stood, deeds: queue.length }
      }
    }
    if (!stepped && me.action?.type === 'walk') {
      const w = me.action; me.x += w.dx; me.y += w.dy
      me.action = w.remaining > 1 ? { ...w, remaining: w.remaining - 1 } : null
    }
    const [dx, dy] = theirs(i); q.x += dx; q.y += dy
    n.tick++; s = n; stood.push(gap())
    W9.see(structuredClone(s)); take()
  }
  return { gap: null, stood, said: G.said, deeds: queue.length }
}

test('a far attack is struck from the edge of the reach, with no interval lost', () => {
  for (const [weapon, reach] of [['wooden-bow', 4], ['dragonbow', 9], ['fire-siphon', 2], ['quick-sword', 1]]) {
    const r = chase({ weapon, reach })
    assert.equal(r.gap, reach, weapon + ' struck from ' + r.gap)
    // one interval for the press to land, one a tile, and the blow in the next
    assert.equal(r.at, 1 + (14 - reach), weapon + ' at ' + r.at + ' ' + r.stood)
    assert.equal(r.deeds, 2, 'one stride and one blow')
  }
})

test('somebody moving is walked to where they are, not where they were', () => {
  const across = chase({ weapon: 'wooden-bow', reach: 4, theirs: (i) => i < 12 ? [0, 1] : [0, 0] })
  assert.ok(across.gap >= 3, 'across: ' + across.gap + ' ' + across.stood)
  const towards = chase({ weapon: 'wooden-bow', reach: 4, theirs: (i) => i < 8 ? [-1, 0] : [0, 0] })
  assert.ok(towards.gap >= 2, 'towards: ' + towards.gap + ' ' + towards.stood)
  const away = chase({ weapon: 'wooden-bow', reach: 4, theirs: (i) => i < 9 ? [1, 0] : [0, 0] })
  assert.equal(away.gap, 4, 'away: ' + away.stood)
  const pacing = chase({ weapon: 'wooden-bow', reach: 4, theirs: (i) => i % 4 < 2 ? [1, 0] : [-1, 0] })
  assert.ok(pacing.gap >= 2, 'pacing: ' + pacing.gap + ' ' + pacing.stood)
})

// "I first walk the original spot I clicked and then walk to the second spot.
// And I can't even interrupt it."
function stroll (presses, { action = null, struckAt = -1, intervals = 14, swapAt = -1, swaps = 1, kept = true, practice = false } = {}) {
  const G = { practice, reach: 1, said: [], sent: [] }, W9 = hands(G), queue = [], path = []
  let s = { tick: 100, mobs: {}, nodes: {}, ground: {}, players: {
    me: { x: 20, y: 50, hp: 60, equipment: {}, inventory: [], action } } }
  let held = null
  const take = () => { for (const a of G.sent.splice(0)) {
    // the practice world keeps one deed: a deed beats a step, and a second deed waits
    const i = practice ? queue.findIndex((q) => q._tick === s.tick) : -1
    if (practice) a._tick = s.tick
    if (i === -1) queue.push(a)
    else if (a.dx !== undefined) continue
    else if (queue[i].dx === undefined) held = a
    else queue[i] = a
  } }
  W9.see(structuredClone(s))
  for (let i = 0; i < intervals; i++) {
    for (const [x, y] of presses[i] ?? []) { W9.walk(x, y); take() }
    if (i === swapAt) for (let n = 0; n < swaps; n++) { W9.swap(kept); take() }
    s = structuredClone(s)
    const me = s.players.me, now = queue.filter((a) => (a._tick ?? s.tick + 1) === s.tick)
    assert.ok(now.length < 2, 'two deeds on one interval annihilate')
    const w = now[0]?.dx !== undefined ? { ...now[0], remaining: now[0].steps ?? 1 } : now.length && now[0].do !== 'wield' ? null : me.action
    if (w?.dx !== undefined) { me.x += w.dx; me.y += w.dy
      me.action = w.remaining > 1 ? { type: 'walk', dx: w.dx, dy: w.dy, remaining: w.remaining - 1 } : null }
    if (i === struckAt) me.action = { type: 'attackp', targetId: 'them' }
    s.tick++; path.push([me.x, me.y])
    if (held) { queue.push({ ...held, _tick: s.tick }); held = null }
    W9.see(structuredClone(s)); take()
  }
  return { path, deeds: queue.length, swaps: queue.filter((a) => a.do === 'wield').length }
}

test('the picture leans to a foe past its edge, and keeps you both in it', () => {
  const i = win.indexOf('const LEAN_FAR'), code = win.slice(i, win.indexOf('function drawScene(', i))
  const L = new Function(`let VIEW_W = 1, VIEW_H = 1
    const myId = 'me', foeOf = (a) => a?.targetId ?? null, phoneQ = {}
    ${code}
    return (w, h, s) => { VIEW_W = w; VIEW_H = h; phoneQ.matches = w < 15; _lean = { x: 0, y: 0, at: 0 }
      for (let t = 0; t < 9000; t += 100) leanTo(s, s.players.me, t); return _lean }`)()
  const at = (dx, dy, mine, theirs) => ({ mobs: {}, players: {
    me: { x: 50, y: 50, action: mine }, them: { x: 50 + dx, y: 50 + dy, action: theirs } } })
  const hit = { targetId: 'them' }, struck = { targetId: 'me' }
  for (const [w, h] of [[17.95, 14.9], [13.46, 10.67]]) {
    for (const [dx, dy] of [[0, 9], [0, -9], [9, 0], [-9, -9]]) for (const who of [[hit, null], [null, struck]]) {
      const l = L(w, h, at(dx, dy, ...who))
      for (const [d, view, by] of [[dx, w, l.x], [dy, h, l.y]]) {
        assert.ok(Math.abs(d - by) < view / 2 - 0.5, 'the foe is in it')
        assert.ok(Math.abs(by) < view / 2 - 0.5, 'and so are you')
      }
    }
    // not for somebody close, nor somebody you are not fighting, nor one long gone
    for (const s of [at(0, 3, hit), at(0, 9), at(0, 30, hit)]) { const l = L(w, h, s); assert.ok(!l.x && !l.y) }
  }
})

test('a second press on the ground turns you at once', () => {
  // the first press lands an interval after it is made, in a fight or out of one
  for (const action of [null, { type: 'attackp', targetId: 'them' }]) {
    const one = stroll({ 0: [[30, 50]] }, { action })
    assert.deepEqual(one.path.slice(0, 3), [[20, 50], [21, 50], [22, 50]], 'the first step is not held up')
    assert.deepEqual(one.path.at(-1), [30, 50]); assert.equal(one.deeds, 1, 'and it is one walk')
    // turned in mid walk
    const two = stroll({ 0: [[30, 50]], 4: [[20, 40]] }, { action, intervals: 24 })
    assert.ok(Math.max(...two.path.map((p) => p[0])) <= 25, 'walked on to ' + JSON.stringify(two.path))
    assert.deepEqual(two.path.at(-1), [20, 40])
    // and pressed again before the first had even begun
    const quick = stroll({ 0: [[30, 50], [10, 50]] }, { action, intervals: 18 })
    assert.ok(Math.max(...quick.path.map((p) => p[0])) <= 21, 'walked to the first: ' + JSON.stringify(quick.path))
    assert.deepEqual(quick.path.at(-1), [10, 50])
  }
})

test('being struck does not end a walk', () => {
  const r = stroll({ 0: [[30, 50]] }, { struckAt: 4, intervals: 16 })
  assert.deepEqual(r.path.at(-1), [30, 50])
  assert.ok(r.path.findIndex((p) => p[0] === 30) <= 11, JSON.stringify(r.path))
})

// "If I switch weapon while walking I kind of stop walking." A two-handed one
// is two deeds, because what is in the other hand comes off first.
test('a change of weapon does not stop the feet, and neither does a bend', () => {
  for (const to of [[30, 44], [24, 44], [21, 44]]) for (const practice of [false, true]) for (const swaps of [1, 2]) {
    const arrives = (o) => { const r = stroll({ 0: [to] }, { intervals: 26, practice, ...o })
      return { at: r.path.findIndex(([x, y]) => x === to[0] && y === to[1]), swaps: r.swaps } }
    const plain = arrives({}).at
    assert.equal(plain, Math.max(to[0] - 20, 50 - to[1]) - (practice ? 1 : 0), 'an interval a tile, bends and all')
    let slowed = 0
    for (let swapAt = 0; swapAt < plain; swapAt++) {
      const r = arrives({ swapAt, swaps }), say = JSON.stringify({ to, practice, swaps, swapAt })
      assert.equal(r.at, plain, 'the walk stood still: ' + say)
      assert.equal(r.swaps, swaps, 'and the change is made: ' + say)
      if (arrives({ swapAt, swaps, kept: false }).at !== plain) slowed++
    }
    if (practice || swaps > 1) assert.ok(slowed > 0, 'nothing here to be slowed by: ' + JSON.stringify({ to, practice, swaps }))
  }
})

test('the hand answers the press: the figure is dressed before the world has answered', () => {
  const W9 = hands({ reach: 1, said: [], sent: [] })
  const at = (tick, item) => ({ tick, mobs: {}, nodes: {}, ground: {}, players: {
    me: { x: 20, y: 50, hp: 60, equipment: { weapon: { item } }, inventory: [], action: null } } })
  let s = at(100, 'iron-sword'); W9.see(s); W9.hold('wooden-bow')
  const p = s.players.me
  assert.equal(W9.wears(p), 'wooden-bow'); assert.equal(p.equipment.weapon.item, 'iron-sword', 'the truth is left alone')
  // refused, it goes back to what is truly worn
  for (let t = 101; t < 107; t++) W9.see(s = at(t, 'iron-sword'))
  assert.equal(W9.wears(s.players.me), 'iron-sword')
  // done, and then changed again by the world: nothing is left over from the press
  W9.hold('wooden-bow'); for (let t = 107; t < 113; t++) { W9.see(s = at(t, 'wooden-bow')); assert.equal(W9.wears(s.players.me), 'wooden-bow') }
  W9.see(s = at(113, 'steel-sword')); assert.equal(W9.wears(s.players.me), 'steel-sword')
})

// "It always leads me to not be as fast as I could be." The button waited for
// the world to answer the swap, and a gambit set before then was dropped.
test('a gambit set while its weapon is on the way waits for it and is not lost', () => {
  const cut = (a, b) => { const i = win.indexOf(a), j = win.indexOf(b, i); assert.ok(i > 0 && j > i, a); return win.slice(i, j) }
  const W9 = new Function('E', `
    let world = null, intent = null, castFor = null, gambitArmed = false, heldSwaps = [], pendingWield = null
    const myId = 'me', sent = [], GAMBIT_OF = { 'quick-dagger': 'flurry' }, GAMBIT_REC = { 'quick-dagger': { every: 2 } }
    const feed = () => {}, dryWeapon = () => null, gambitReaches = () => true, gambitFace = () => {}, afoot = (s, me) => me
    const mayStrikeC = () => true, send = (a) => sent.push(a)
    let wornSoon = {}
    ${cut('function wearSoon', 'function swapWaits')}
    ${cut('const inAFight =', '\n')}
    ${cut('let gambitFor = null', '// §7ep: THE SHAPE OF A BLOW')}
    ${cut('function pressGambit', "document.getElementById('equip')")}
    return { sent, wearSoon, press: pressGambit, armed: () => gambitArmed,
      see (s) { world = s; if (gambitFor) holdGambit(s, s.players.me) } }`)(E)
  const at = (tick, item) => ({ tick, mobs: {}, players: { them: { x: 1, y: 0, hp: 60 },
    me: { x: 0, y: 0, hp: 60, lastSwing: 99, equipment: { weapon: { item } }, action: { type: 'attackp', targetId: 'them' } } } })
  W9.see(at(100, 'old-chain')); W9.press()
  assert.equal(W9.armed(), false, 'a chain has no gambit to set')
  W9.wearSoon('weapon', 'quick-dagger'); W9.press()
  assert.equal(W9.armed(), true); assert.deepEqual(W9.sent, [], 'not with the chain still in the hand')
  W9.see(at(100, 'old-chain')); assert.equal(W9.armed(), true)
  W9.see(at(101, 'quick-dagger'))
  assert.deepEqual(W9.sent, [{ do: 'gambit', targetId: 'them' }], 'the moment it is there')
})

// Somebody already fighting is given no answer, so nothing had copied them when
// the blows landed, and the blows were written on the interval before. Killed,
// they kept the bytes remembered from when they were alive.
for (const weapon of Object.keys(E.WEAPONS).filter((w) => E.WEAPONS[w].gambit))
  test(`a ${weapon} gambit that kills a citizen who is fighting leaves the interval before alone`, () => {
    for (let i = 0; i < 40; i++) {
      const c = stand('citizen', weapon), q = c.s.players[c.id], p = c.s.players[c.who.playerId]
      c.s.tick += i
      for (const k of E.SKILLS) p.skills[k] = E.XP_TABLE[90]
      for (const [n, item] of ['arrows', 'shot', 'brimstone', weapon].entries()) p.inventory[n] = { item, qty: item === weapon ? 1 : 50 }
      q.health = 1; q.action = { type: 'attackp', targetId: c.who.playerId, since: c.s.tick }
      const was = structuredClone(c.s), hash = E.stateHash(c.s)
      const after = E.nextState(c.s, [press(c, c.s, 'gambit')])
      assert.equal(E.stateHash(structuredClone(c.s)), hash, 'the interval before was written on')
      assert.equal(E.stateHash(after), E.stateHash(structuredClone(after)), 'a node that has just loaded would disagree')
      if (after.players[c.id].health <= 0 || after.players[c.id].deaths) return
    }
    assert.fail('nobody was ever killed')
  })

test('a hand cannon is heard as a report everywhere it goes off', () => {
  const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
  assert.match(win, /if \(v === 'gonne'\) \{ report\(\); return \}/, 'the ordinary shot')
  const sizes = [...win.matchAll(/^ +report\(0(?:\.36)?, (1\.\d)\)/gm)].map((m) => +m[1])
  assert.deepEqual(sizes, [1.3, 1.3, 1.5], 'the gambit is bigger than a shot, and the burst bigger again')
  // what it is built from must go through its ceiling, or it clips
  const body = win.slice(win.indexOf('function tone(freq'), win.indexOf('function report('))
  assert.equal(body.match(/g\.connect\(_out \?\? AC\.destination\)/g)?.length, 4)
})
