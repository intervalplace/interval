// Whatever a citizen does is seen on them, by whoever is watching.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const src = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const cut = (from, to) => { const a = src.indexOf(from), b = src.indexOf(to, a); assert.ok(a > 0 && b > a, from); return src.slice(a, b) }
// a gambit by its weapon, a crossing by the boat, and forage as the pickup it came in as
const SHOWN_ELSEWHERE = new Set(['gambit', 'sail', 'forage'])
const make = (world) => new Function('world', "let at = 1000; const myId = 'me', facing = {}, spellOf = (v) => v === 'mend' ? v : null, performance = { now: () => at }; "
  + cut('const DOING_MS =', 'const send = a =>')
  + '; return { doingSeen, doingOf, doingNow, facing, DOING_ANIM, DEED_PROP, wait: (ms) => { at += ms } }')(world)

test('somebody else at an anvil is seen to hammer, and turned to it', () => {
  const w = make({ players: { them: { x: 5, y: 5 } }, nodes: { a: { type: 'anvil', x: 4, y: 5 }, b: { type: 'furnace', x: 6, y: 5 } } })
  w.doingSeen('smith', 'them')
  assert.equal(w.DOING_ANIM[w.doingOf('them').verb], 'forge')
  assert.equal(w.facing.them, -1)
  assert.equal(w.doingNow(), null)
  w.wait(1000); const from = w.doingOf('them').from
  w.doingSeen('smith', 'them')
  assert.equal(w.doingOf('them').from, from, 'a second bar carries the swing on')
  w.wait(1400)
  assert.equal(w.doingOf('them'), null)
})

test('a deed is seen before there is a world to look in', () => {
  const w = make(null)
  w.doingSeen('fletch')
  assert.equal(w.doingNow(), 'craft')
})

test('every tool in a hand has a drawing', () => {
  const w = make(null), body = cut('function workProp', 'function heldWeapon')
  for (const [verb, props] of Object.entries(w.DEED_PROP)) for (const k of props) if (k) assert.ok(body.includes("kind === '" + k + "'"), verb + ': ' + k)
})

test('and the player layer reads everybody, not only the one playing', () => {
  assert.match(src, /const doing9 = doingOf\(pid\)/)
  assert.match(src, /doingSeen\(verb, pid2\)/)
})

test('a deed that goes out and comes back is started again each time', () => {
  const w = make({ players: { me: { x: 5, y: 5 } }, nodes: { o: { type: 'ossuary', x: 6, y: 5 } } })
  w.doingSeen('offer'); const first = w.doingOf('me').from
  w.wait(1000); w.doingSeen('offer')
  assert.equal(w.doingOf('me').from, first + 1000)
})

test('salting a fish and hanging an eel are not cooking and brewing', () => {
  const at = (type) => make({ players: { me: { x: 5, y: 5 } }, nodes: { n: { type, x: 6, y: 5 } } })
  const seen = (type, verb) => { const w = at(type); w.doingSeen(verb); return w.doingOf('me').verb }
  assert.equal(seen('salt-pan', 'cook'), 'salt')
  assert.equal(seen('hearth', 'cook'), 'cook')
  assert.equal(seen('smokerack', 'brew'), 'hang')
  assert.equal(seen('smokerack', 'collect'), 'unhang')
  assert.equal(seen('brewpot', 'brew'), 'brew')
})

test('the boat lies with all of her in water, clear of the fish, or is not drawn', () => {
  const berth = (sea, nodes) => new Function('world', 'terrainOf', cut('const berths = new Map()', 'let _ferriesFor') + '; return boatBerth(world.nodes.f)')({ nodes }, (x, y) => sea(x, y) ? 'sea' : 'meadow')
  const sea = (x) => x >= 13, f = { type: 'ferry', x: 10, y: 10 }
  const nodes = { f, a: { type: 'fishing-spot', x: 13, y: 10 }, b: { type: 'fishing-spot', x: 13, y: 11 } }
  const b = berth(sea, nodes)
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const x = 10 + b.dx + i, y = 10 + b.dy + j
    assert.ok(sea(x), 'aground at ' + x + ',' + y)
    assert.ok(!Object.values(nodes).some((n) => n.x === x && n.y === y), 'on the fish')
  }
  assert.equal(berth(() => false, { f }), null)
})

test('every deed the world records has a way of being drawn', () => {
  const engine = fs.readFileSync(new URL('../engine.js', import.meta.url), 'utf8'), at = engine.indexOf('const DEEDS = [')
  const body = engine.slice(at, engine.indexOf('];', at)).replace(/\/\/.*/g, '')
  const w = make(null), drawn = (d) => w.DOING_ANIM[d] || SHOWN_ELSEWHERE.has(d)
  assert.deepEqual([...body.matchAll(/'([a-z_]+)'/g)].map((m) => m[1]).filter((d) => !drawn(d)), [])
})

test('whoever raises a stall is walked off it once it stands', () => {
  const me = { x: 5, y: 5, action: { type: 'raise' } }, s = { tick: 1, nodes: {} }
  const go = new Function('wetTile', 'blockedAt', "let intent = null; const nudgeIntent = () => {}; "
    + cut('const LEFT_STANDING', 'const send = a =>')
    + "; stepOff = { x: 5, y: 5, type: LEFT_STANDING.raise_market, till: 6 }; return (s, me) => { stepAside(s, me); return intent }")(() => false, () => false)
  for (; s.tick < 25; s.tick++) assert.equal(go(s, me), null)
  me.action = null; s.nodes.m = { type: 'market', x: 5, y: 5 }
  assert.deepEqual(go(s, me), { kind: 'walk', x: 4, y: 5 })
})

test('whoever stands in the beck is walked out by the near bank, begun or not', () => {
  const site = { x: 10, y: 10, from: { dx: -1, dy: 0 } }, W = 21, H = 21
  const told = new Uint8Array(W * H); for (let y = 0; y < H; y++) told[y * W + 10] = 1
  const { nextStep, nearestReachable } = new Function('W', 'H', '_blockedTold', 'spanSiteAt4',
    cut('const groundWalled =', 'function inTheWay') + cut('function nearestReachable', '\n}\n') + '\n}; return { nextStep, nearestReachable }')(
    W, H, told, (x, y) => x === site.x && y === site.y ? site : null)
  const me = { x: 10, y: 10 }, to = (s, x, y) => { const r = nextStep(s, me, new Set([x + ',' + y])); return r && [r.dx, r.dy] }
  for (const nodes of [{}, { w: { type: 'spanwork', x: 10, y: 10 } }]) {
    for (const [x, y] of [[9, 9], [9, 11], [5, 10], [8, 15]]) assert.deepEqual(to({ nodes, mobs: {} }, x, y), [-1, 0])
    assert.equal(to({ nodes, mobs: {} }, 11, 10), null)
    assert.ok(nearestReachable({ nodes, mobs: {} }, me, 15, 10).x <= 10)
  }
  assert.deepEqual(to({ nodes: { w: { type: 'span', x: 10, y: 10 } }, mobs: {} }, 11, 10), [1, 0])
})

test('a hat rides on the head it is drawn over', () => {
  const bob = new Function(cut('const idleBreath =', '\nfunction drawCitizen') + '; return { idleBreath, idleShift, idleBob }')()
  for (let now = 0; now < 9000; now += 370) assert.equal(bob.idleBob(now, 300), bob.idleBreath(now) + bob.idleShift(now, 300))
  // the body rises by the two, every figure with something drawn over it by their sum, and nobody keeps a copy
  const body = cut('function drawCitizen(', '\n}\n')
  assert.match(body, /idleBreath\(now\)/); assert.match(body, /idleShift\(o\.now, X\)/)
  assert.equal(src.split('const B = Y + idleBob(now, X)').length - 1, 2)
  assert.equal(src.split('now / 800 + X * 0.1').length - 1, 1)
})
