// v8: THE FIVE RULES THE REVIEW OF BORROWINGS CHANGED, each asked of the engine
// the way a citizen asks it: signed inputs through nextState.
//
//   the Lists     anyone may strike anyone on the isle (it lay outside the Wilds)
//   stances       gone; an input carrying `style` is refused at the door
//   the brand     gone; striking first marks nobody, and nothing comes home
//                 from the Wilds instead
//   gambits       a beast may take one, and the arm always pays more than a swing
//   mourning      bones are laid to rest beside an ossuary and nowhere else
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const RULES = 'a'.repeat(64)
const G = E.makeGenesis('review-seed', RULES, 0, 40, 30)   // the Wilds end at 34, 22
const WID = E.worldId(G)
const sign = (who, fields, wid = WID) =>
  E.signInput({ worldId: wid, playerId: who.playerId, ...fields }, who.privateKey)

function pair(at, g = G) {
  const s = E.newWorld(g)
  const a = E.generateIdentity(), b = E.generateIdentity()
  E.addPlayer(s, a.playerId, at[0], at[1])
  E.addPlayer(s, b.playerId, at[0] + 1, at[1])
  return { s, a, b }
}

test('the Lists: a blow may be struck on the isle', () => {
  const _q = console.warn; console.warn = () => {}
  const g = WG.makeExpanse7Genesis('review-lists', RULES, 0)
  const w = WG.buildWorld(g)
  console.warn = _q
  const q = w.nodes['ferry-lists']
  assert.equal(g.newcomerGold, 34, 'and a purse of one tool and a staff')   // a genesis is slow to make, so it is asked here
  assert.ok(q, 'the founded island has a Lists quay')
  assert.ok(!E.inWilds(g, q.x, q.y), 'the isle is not Wilds ground, which is why this was broken')
  const s = structuredClone(w)
  const a = E.generateIdentity(), b = E.generateIdentity()
  E.addPlayer(s, a.playerId, q.x + 2, q.y + 2)
  E.addPlayer(s, b.playerId, q.x + 3, q.y + 2)
  const t = E.nextState(s, [sign(a, { tick: s.tick, type: 'attackp', targetId: b.playerId }, E.worldId(g))])
  assert.equal(t.players[a.playerId].action?.type, 'attackp', 'the strike is taken on the Lists')

  // and the isle is laid out for it
  const li = WG.islesOf(g).find((i) => i.tag === 'lists')
  const here = (n) => ((n.x - li.x) / li.rx) ** 2 + ((n.y - li.y) / li.ry) ** 2 <= 1.2
  const on = Object.values(w.nodes).filter(here)
  assert.deepEqual([...new Set(on.map((n) => n.kind ?? n.type))].sort(),
    ['banner', 'ferry', 'mark-stone', 'signpost', 'standing-stone'], 'and nothing else stands on it')
  assert.equal(on.filter((n) => n.kind === 'standing-stone').length, 8, 'the ring is whole')
  assert.equal(on.filter((n) => n.type === 'banner' && n.tag === 'lists').length, 2)
  assert.equal(Object.values(w.mobs).filter(here).length, 0, 'and no beast lives there')
  const [m1, m2] = on.filter((n) => n.type === 'mark-stone')
  assert.ok(m1.y === m2.y && Math.abs(m1.x - m2.x) === 4, 'the two marks face each other')
  assert.equal(WG.groundKindAt(g, li.x, li.y), 'worn')
  assert.equal(WG.groundKindAt(g, li.x - li.rx + 3, li.y), 'trodden')

  // from the boat to the near mark, and over it to the far one
  let v = structuredClone(w)
  const c = E.generateIdentity()
  E.addPlayer(v, c.playerId, q.x + 1, q.y)
  const walk = (dx, dy, steps) => {
    v = E.nextState(v, [sign(c, { tick: v.tick, type: 'walk', dx, dy, steps }, E.worldId(g))])
    for (let i = 1; i < steps; i++) v = E.nextState(v, [])
    return v.players[c.playerId]
  }
  walk(1, 1, 3)
  for (const [m, steps] of [[m1, 1], [m2, 4]]) {
    const p = walk(1, 0, steps)
    assert.deepEqual([p.x, p.y], [m.x, m.y], 'a citizen can walk from the boat and stand on the mark')
  }
})

test('stances: an input carrying a style is refused at the door', () => {
  assert.throws(() => E.normalizeInput({ type: 'attack', mobId: 'm1', style: 'aim' }), /unknown field style/)
})

test('the brand: striking first marks nobody', () => {
  const { s, a, b } = pair([6, 5])
  const t = E.nextState(s, [sign(a, { tick: s.tick, type: 'attackp', targetId: b.playerId })])
  assert.equal(t.players[a.playerId].action?.type, 'attackp')
  assert.equal(t.players[a.playerId].brandedUntil, undefined, 'there is no brand to wear')
  assert.equal(t.players[b.playerId].action?.targetId, a.playerId, 'and the struck still strike back')
})

test('nothing comes home from the Wilds, even from a beast', () => {
  const s = E.newWorld(G)
  const a = E.generateIdentity()
  E.addPlayer(s, a.playerId, 6, 5)
  const p = s.players[a.playerId]
  p.skills.mourning = E.XP_TABLE[100]
  p.inventory[0] = { item: 'quick-sword', qty: 1 }
  E.addMob(s, 'troll-1', 'troll', 7, 5)
  const whole = s.mobs['troll-1'].health
  let t = E.nextState(s, [])
  t = E.nextState(t, [sign(a, { tick: t.tick, type: 'attack', mobId: 'troll-1' })])
  for (let i = 0; i < 400 && t.players[a.playerId].deaths === undefined; i++) {
    t.players[a.playerId].health = Math.min(t.players[a.playerId].health, 1)
    // once in a while the citizen wins first, and the troll comes back with
    // nobody fighting it: so the fight is picked again until it is lost
    const m = t.mobs['troll-1']
    if (!(m.respawnAt > 0)) { m.health = whole; m.x = 7; m.y = 5 }
    t = E.nextState(t, i % 5 ? [] : [sign(a, { tick: t.tick, type: 'attack', mobId: 'troll-1' })])
  }
  assert.equal(t.players[a.playerId].deaths, 1, 'the troll killed them')
  assert.deepEqual(t.players[a.playerId].inventory.filter(Boolean), [], 'a master mourner kept nothing')
})

// a gambit on a beast, one interval to file and one to land
function gambitOn(weapon, mobType, { dist = 1, level = 60 } = {}) {
  let s = E.newWorld(G)
  const a = E.generateIdentity()
  E.addPlayer(s, a.playerId, 36, 25)
  E.addMob(s, 'm1', mobType, 36 + dist, 25)
  const p = s.players[a.playerId]
  p.equipment.weapon = { item: weapon, qty: 1 }
  p.inventory[0] = { item: 'arrows', qty: 200 }
  p.inventory[1] = { item: 'shot', qty: 50 }
  p.skills.prowess = E.XP_TABLE[level]; p.skills.marksmanship = E.XP_TABLE[level]
  const h0 = s.mobs.m1.health
  s = E.nextState(s, [sign(a, { tick: s.tick, type: 'gambit', targetId: 'm1' })])
  s = E.nextState(s, [])
  return { s, p: s.players[a.playerId], h0 }
}

test('gambits: a beast may take one, and dies the ordinary death', () => {
  const { s, h0 } = gambitOn('quick-dagger', 'goblin', { level: 90 })
  const m = s.mobs.m1
  assert.ok(m.health < h0, 'the goblin felt it')
  if (m.health <= 0) assert.ok((m.respawnAt ?? 0) > 0, 'and a dead one is due back, as any dead beast is')
})

test('gambits: the arm always pays more than an ordinary swing', () => {
  for (const [weapon, mob, dist] of [['great-mell', 'dummy', 1], ['handgonne', 'butt', 3], ['quick-dagger', 'dummy', 1]]) {
    const { s, p } = gambitOn(weapon, mob, { dist })
    const every = E.WEAPONS[weapon].every ?? 2
    // after an ordinary swing lastSwing is the interval it was thrown
    assert.ok(p.lastSwing > s.tick - 1, `${weapon}: the gambit spent the arm beyond a swing (lastSwing ${p.lastSwing}, tick ${s.tick})`)
    assert.ok(p.lastSwing + every - (s.tick - 1) > every, `${weapon}: the next blow waits longer than ${every}`)
  }
})

test('gambits: several blows cost as many swings, by the weight they carry', () => {
  for (const [weapon, w] of Object.entries(E.WEAPONS)) {
    if (!w.gambit || !(w.blows > 1)) continue
    assert.equal(w.rec, Math.round(w.blows * (w.bite ?? 1) * w.every), `${weapon}: ${w.blows} blows for ${w.rec} intervals of arm`)
  }
})

test('mourning: bones are laid to rest beside an ossuary and nowhere else', () => {
  const s = E.newWorld(G)
  const a = E.generateIdentity()
  E.addPlayer(s, a.playerId, 36, 25)
  s.players[a.playerId].inventory[0] = { item: 'bones', qty: 1 }
  s.players[a.playerId].inventory[1] = { item: 'bones', qty: 1 }
  let t = E.nextState(s, [sign(a, { tick: s.tick, type: 'bury', slot: 0 })])
  assert.ok(t.players[a.playerId].inventory[0], 'in an open field the bones stay in the pack')
  E.addNode(t, 'oss-1', 'ossuary', 36, 26)
  const before = t.players[a.playerId].skills.mourning ?? 0
  t = E.nextState(t, [sign(a, { tick: t.tick, type: 'bury', slot: 1 })])
  assert.equal(t.players[a.playerId].inventory[1], null, 'beside the ossuary they are laid down')
  assert.ok((t.players[a.playerId].skills.mourning ?? 0) > before, 'and it teaches mourning')
})

// Two people walking to Thornvale together were parted by the first hedge: the
// follower tried one tile, on the straight line, and stood still if it was shut.
const inFile = (s, a, b) => {
  s.players[a.playerId].following = b.playerId
  for (let i = 0; i < 9; i++) s = E.nextState(s, [])
  return s.players[a.playerId]
}
test('falling in: a follower walks round what stands in the way', () => {
  for (const [bx, by] of [[12, 5], [12, 7], [5, 12]]) {
    const s = E.newWorld(G)
    const a = E.generateIdentity(), b = E.generateIdentity()
    E.addPlayer(s, a.playerId, 5, 5); E.addPlayer(s, b.playerId, bx, by)
    const sx = Math.sign(bx - 5), sy = Math.sign(by - 5)
    E.addNode(s, 'post', 'tree', 5 + 2 * sx, 5 + 2 * sy)
    E.addNode(s, 'post-2', 'tree', 5 + 3 * sx, 5 + 3 * sy)
    const p = inFile(s, a, b)
    assert.ok(Math.max(Math.abs(p.x - bx), Math.abs(p.y - by)) <= 1, `led to ${bx},${by}, stopped at ${p.x},${p.y}`)
  }
})

// Whiting Isle is drawn on after its boat is seated, and on one island the
// Chalk Barrow's fence came down between the landing and everything else: one
// tile of shingle, a chest in plain sight, and no way on but back.
test('the boats: every landing leads somewhere', () => {
  const _q = console.warn; console.warn = () => {}
  const g = WG.makeExpanse7Genesis('stranger', RULES, 0)
  const w = WG.buildWorld(g)
  console.warn = _q
  const shut = new Set(Object.values(w.nodes).filter((n) => n.type !== 'ferry').map((n) => n.x + ',' + n.y))
  const quays = Object.entries(w.nodes).filter(([, n]) => n.type === 'ferry')
  assert.ok(quays.length >= 4, `${quays.length} quays`)
  for (const [id, n] of quays) {
    const seen = new Set([n.x + ',' + n.y]), q = [[n.x, n.y]]
    for (let i = 0; i < q.length && q.length < 60; i++)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = q[i][0] + dx, y = q[i][1] + dy, k = x + ',' + y
        if (seen.has(k) || shut.has(k) || WG.blockedAt(g, x, y) || WG.isWater(g, x, y)) continue
        seen.add(k); q.push([x, y])
      }
    assert.ok(q.length >= 60, `a citizen stepping off at ${id} can reach ${q.length} tiles`)
  }
})

// Everyone used to wake with twenty-five arrows: a hundred gold, unmade, at the time.
test('the newcomer: an empty pack, a tool and a staff in coin, and forgotten if untouched', () => {
  const g = { ...G, newcomerGold: 34 }
  const a = E.generateIdentity(), b = E.generateIdentity()
  let s = E.newWorld(g)
  s = E.nextState(s, [sign(a, { tick: s.tick, type: 'attend' }, E.worldId(g))])
  for (let i = 0; i < E.VIGIL_TICKS + 2; i++) s = E.nextState(s, [])
  s = E.nextState(s, [sign(a, { tick: s.tick, type: 'spawn' }, E.worldId(g))])
  const p = s.players[a.playerId]
  assert.deepEqual(p.inventory.filter(Boolean), [])
  assert.equal(p.gold, 34)
  E.addPlayer(s, b.playerId, 9, 5)
  s.players[b.playerId].inventory[0] = { item: 'bones', qty: 1 }
  s.tick += 21601
  const after = E.nextState(s, []).players
  assert.equal(after[a.playerId], undefined, 'a key never used is forgotten')
  assert.ok(after[b.playerId], 'and one bone is enough to be kept')
})

// Five goblins dropped five seeds and they stood in five slots: picking up
// pooled arrows and nothing else that stacks.
test('the pack: what stacks is picked up onto what is carried, full pack or not', () => {
  const s = E.newWorld(G)
  const a = E.generateIdentity()
  E.addPlayer(s, a.playerId, 5, 5)
  const inv = s.players[a.playerId].inventory
  for (let i = 0; i < inv.length; i++) inv[i] = { item: i === 0 ? 'seeds' : 'logs', qty: 1 }
  s.ground.g1 = { item: 'seeds', qty: 2, x: 5, y: 5, expiresAt: s.tick + 100 }
  s.ground.g2 = { item: 'bones', qty: 1, x: 5, y: 5, expiresAt: s.tick + 100 }
  let t = E.nextState(s, [sign(a, { tick: s.tick, type: 'pickup', groundId: 'g1', confirm: false })])
  assert.deepEqual(t.players[a.playerId].inventory[0], { item: 'seeds', qty: 3 })
  assert.equal(t.ground.g1, undefined, 'and nothing is left lying')
  t = E.nextState(t, [sign(a, { tick: t.tick, type: 'pickup', groundId: 'g2', confirm: false })])
  assert.ok(t.ground.g2, 'bones do not stack, so a full pack still refuses them')
})

// A crab stood in the one gap of a hut for the length of a fire's cooking, and
// the citizen inside could neither pass it nor strike it.
test('the corner: a harmless beast does not hold the only way out', () => {
  // Nine huts, because a crab that has noticed nobody yet may idle into the
  // gap by chance, about one time in twenty-five, and the rule is about closing.
  // Without the rule it is in the gap of very nearly every hut.
  const shut = [[19, 24], [20, 24], [21, 24], [19, 25], [21, 25], [19, 26], [20, 26]]
  let held = 0
  for (let hut = 0; hut < 9; hut++) {
    let s = E.newWorld(G)
    const a = E.generateIdentity()
    E.addPlayer(s, a.playerId, 20, 25)
    shut.forEach(([x, y], i) => E.addNode(s, 'w' + i, 'wall', x, y))
    E.addMob(s, 'c', 'shore-crab', 22, 26)
    let inGap = false
    for (let i = 0; i < 15; i++) {
      s = E.nextState(s, [sign(a, { tick: s.tick, type: 'stop' })])   // awake: nothing hunts a sleeper
      if (s.mobs.c.x === 21 && s.mobs.c.y === 26) inGap = true
    }
    if (inGap) held++
  }
  assert.ok(held < 5, `the crab came into the gap of ${held} huts of nine`)
})

// A bone is four gold unmade and makes five arrows, which paid four each.
test('transmuting: an arrow pays one, dipped or not, and anything else pays four', () => {
  for (const [item, pays] of [['arrows', 1], ['fire-arrows', 1], ['bones', 4], ['logs', 4], ['quick-sword', 4]]) {
    const s = E.newWorld(G)
    const a = E.generateIdentity()
    E.addPlayer(s, a.playerId, 5, 5)
    const p = s.players[a.playerId]
    p.inventory[0] = { item, qty: 2 }
    const before = p.gold ?? 0
    const q = E.nextState(s, [sign(a, { tick: s.tick, type: 'transmute', slot: 0 })]).players[a.playerId]
    assert.equal((q.gold ?? 0) - before, pays, item)
    assert.equal(q.inventory[0].qty, 1, `one of the ${item}, never the stack`)
  }
})

// The dearest thing at a stall was thirty gold, and there was nothing to save for.
test('the stalls: five keep one dear thing, dearer than a smith need ask', () => {
  const dear = { lumber: ['steel-hatchet', 250], delve: ['steel-pickaxe', 250], fisher: ['oak-rod', 200],
    armour: ['steel-helm', 450], arms: ['steel-sword', 600] }
  for (const [kind, [item, price]] of Object.entries(dear)) {
    assert.ok(price >= 5 * E.PRICES[item], `the ${kind} stall undercuts whoever makes a ${item}`)
    for (const [purse, had] of [[price - 1, false], [price, true]]) {
      const s = E.newWorld(G)
      const a = E.generateIdentity()
      E.addPlayer(s, a.playerId, 5, 5)
      E.addNode(s, 'st', 'stall', 6, 5)
      s.nodes.st.kind = kind
      s.players[a.playerId].gold = purse
      const q = E.nextState(s, [sign(a, { tick: s.tick, type: 'buy', item, from: '', most: price })]).players[a.playerId]
      assert.equal(q.inventory.some((i) => i?.item === item), had, `${item} for ${purse}`)
      assert.equal(q.gold, had ? 0 : purse)
    }
  }
})
