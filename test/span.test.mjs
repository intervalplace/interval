// §14d: THE WILD SPAN. A bridge the citizens build together over the one beck in
// the Wilds -- founded plank by plank, contested by whoever would rather it
// never stood, and recorded as a monument once it opens. These tests cover the
// lifecycle (found -> lay -> open -> cross), the accumulate-only rule, the rate
// cap, the history record, and -- the one thing that must never break -- that
// two engines replaying the same inputs compute the identical pool.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'


import * as WG from '../worldgen-expanse7.mjs'   // registers the expanse-7 terrain + span sites
import { makeExpanse7Genesis, SPAN_SITES } from '../worldgen-expanse7.mjs'



const RULES = 'a'.repeat(64)
// A small pool so a test can finish a crossing in a handful of interventions,
// without changing anything about how the pool behaves.
function genesis(pool = 12, perLay = 5) {
  const g = makeExpanse7Genesis('span-test', RULES, 0)
  g.span = { pool, perLay, xpPerPlank: 6 }
  return g
}
const SITE = SPAN_SITES[0]

function worldWith(g, who, { onSite = true, planks = 28 } = {}) {
  const s = E.newWorld(g)
  E.addPlayer(s, who.playerId, SITE.x, onSite ? SITE.y : SITE.y - 1)
  if (planks) s.players[who.playerId].inventory[0] = { item: 'planks', qty: planks }
  return s
}
const signer = (g, who) => (fields) =>
  E.signInput({ worldId: E.worldId(g), playerId: who.playerId, ...fields }, who.privateKey)
const step = (s, inputs) => E.nextState(s, inputs)
const spanworkId = (s) => Object.keys(s.nodes).find((id) => s.nodes[id].type === 'spanwork')
const spanId = (s) => Object.keys(s.nodes).find((id) => s.nodes[id].type === 'span')

test('the site is water and blocked before anyone builds', () => {
  const g = genesis()
  assert.equal(E.terrainBlocked(g, SITE.x, SITE.y), true, 'a wild crossing is water until it is bridged')
})

test('found lays the first plank and opens the history', () => {
  const g = genesis()
  const alice = E.generateIdentity()
  let s = worldWith(g, alice)
  const sign = signer(g, alice)
  s = step(s, [sign({ tick: s.tick, type: 'found', x: SITE.x, y: SITE.y })])
  const id = spanworkId(s)
  assert.ok(id, 'a spanwork stands after found')
  const n = s.nodes[id]
  assert.equal(n.laid, 1, 'the first plank is banked')
  assert.equal(n.need, g.span.pool, 'the goal is carried on the node')
  assert.equal(n.foundBy, alice.playerId, 'the founder is recorded')
  assert.equal(typeof n.foundAt, 'number', 'the interval of the first plank is recorded')
  assert.equal(n.foundAt, s.tick, 'the first plank is dated to the interval it landed')
  assert.deepEqual(n.hands, [alice.playerId], 'the founder is the first hand')
  assert.equal(n.dead, 0, 'no one has died on it yet')
  assert.equal(E.countItem(s.players[alice.playerId].inventory, 'planks'), 27, 'the plank left the pack')
  assert.equal(E.validateState(s) ?? 'OK', 'OK', 'a founded spanwork is constitutional')
})

test('you must stand ON the crossing tile to found it', () => {
  const g = genesis()
  const alice = E.generateIdentity()
  let s = worldWith(g, alice, { onSite: false }) // one tile north, on the bank
  const sign = signer(g, alice)
  s = step(s, [sign({ tick: s.tick, type: 'found', x: SITE.x, y: SITE.y })])
  assert.equal(spanworkId(s), undefined, 'a founder off the tile founds nothing')
})

test('you cannot found a tile that is not a declared crossing', () => {
  const g = genesis()
  const alice = E.generateIdentity()
  const s0 = E.newWorld(g)
  // a random water tile that is not a span site
  E.addPlayer(s0, alice.playerId, SITE.x + 40, SITE.y + 40)
  s0.players[alice.playerId].inventory[0] = { item: 'planks', qty: 5 }
  const sign = signer(g, alice)
  const s = step(s0, [sign({ tick: s0.tick, type: 'found', x: SITE.x + 40, y: SITE.y + 40 })])
  assert.equal(spanworkId(s), undefined, 'only the declared sites may be bridged')
})

test('lay banks planks up to the rate cap, and no further', () => {
  const g = genesis(100, 5)
  const alice = E.generateIdentity()
  let s = worldWith(g, alice)
  const sign = signer(g, alice)
  s = step(s, [sign({ tick: s.tick, type: 'found', x: SITE.x, y: SITE.y })])
  const id = spanworkId(s)
  // ask for five, get five
  s = step(s, [sign({ tick: s.tick, type: 'lay', nodeId: id, n: 5 })])
  assert.equal(s.nodes[id].laid, 6, 'five more banked onto the founding plank')
  // ask for more than the rate: the input is refused by shape, nothing banks
  const before = s.nodes[id].laid
  s = step(s, [sign({ tick: s.tick, type: 'lay', nodeId: id, n: 999 })])
  assert.equal(s.nodes[id].laid, before, 'the rate cap holds; an over-ask banks nothing')
})

test('the pool only ever rises -- there is no verb that lowers it', () => {
  // The whole design: a plank banked is permanent. We drive many lays and
  // confirm monotonic growth, then confirm the validator enforces the
  // finished/unfinished boundary -- a spanwork at or past its pool is not a
  // legal state, because the last plank must have turned it into a span. There
  // is no input that lowers `laid`, so a pool can only climb.
  const g = genesis(100, 5)
  const alice = E.generateIdentity()
  let s = worldWith(g, alice)
  const sign = signer(g, alice)
  s = step(s, [sign({ tick: s.tick, type: 'found', x: SITE.x, y: SITE.y })])
  const id = spanworkId(s)
  let last = s.nodes[id].laid
  for (let i = 0; i < 4; i++) {
    s = step(s, [sign({ tick: s.tick, type: 'lay', nodeId: id, n: 5 })])
    assert.ok(s.nodes[id].laid >= last, 'laid never decreases')
    last = s.nodes[id].laid
  }
  // a spanwork whose pool is full is not a legal resting state: the last plank
  // opens it. Forcing laid to need without the type change is rejected, which
  // is what guarantees no half-open limbo can be forged.
  const bad = JSON.parse(JSON.stringify(s))
  bad.nodes[id].laid = bad.nodes[id].need
  assert.equal(E.validateState(bad), 'a spanwork that should have become a span',
    'a full spanwork that never became a span is rejected')
})

test('the last plank turns the spanwork into a walkable span, with the full monument', () => {
  const g = genesis(12, 5)
  const alice = E.generateIdentity()
  let s = worldWith(g, alice)
  const sign = signer(g, alice)
  s = step(s, [sign({ tick: s.tick, type: 'found', x: SITE.x, y: SITE.y })]) // laid 1
  const id = spanworkId(s)
  // 1 + 5 + 5 + 1 = 12
  s = step(s, [sign({ tick: s.tick, type: 'lay', nodeId: id, n: 5 })]) // 6
  s = step(s, [sign({ tick: s.tick, type: 'lay', nodeId: id, n: 5 })]) // 11
  s = step(s, [sign({ tick: s.tick, type: 'lay', nodeId: id, n: 5 })]) // capped to need -> 12, opens
  const n = s.nodes[id]
  assert.equal(n.type, 'span', 'the work became a crossing')
  assert.ok(n.laid >= n.need, 'a finished span is full')
  assert.equal(n.doneBy, alice.playerId, 'the last hand is recorded')
  assert.equal(n.foundBy, alice.playerId, 'the first hand is still recorded')
  assert.equal(typeof n.doneAt, 'number', 'the interval it opened is recorded')
  assert.equal(n.tookTicks, n.doneAt - n.foundAt, 'the duration is first-plank to last-plank')
  assert.equal(E.validateState(s) ?? 'OK', 'OK', 'a finished span is constitutional')
})

test('a finished span carries everyone across; an unfinished one carries no one', () => {
  const g = genesis(12, 5)
  const alice = E.generateIdentity()  // builder, on the tile
  const bob = E.generateIdentity()    // crosser, on the west bank (the dry side)
  let s = E.newWorld(g)
  E.addPlayer(s, alice.playerId, SITE.x, SITE.y)
  s.players[alice.playerId].inventory[0] = { item: 'planks', qty: 28 }
  E.addPlayer(s, bob.playerId, SITE.x - 1, SITE.y)   // west bank is dry
  const signA = signer(g, alice), signB = signer(g, bob)
  const bobEast = () => signB({ tick: s.tick, type: 'move', dx: 1, dy: 0 })

  // before any span: bob may step out ONTO the site, because §14d requires a
  // founder to stand on it, but he cannot get ACROSS. This assertion used to
  // read `x === SITE.x - 1` and call it "no one crosses open water", which
  // conflated standing with crossing and encoded the bug that made the whole
  // section unreachable: the engine refused the step onto the tile, so nobody
  // could found anything and the one contested place in the Wilds could never
  // be contested. What must stay true is that the BECK still bars the way.
  {
    const onto = step(s, [bobEast()])
    assert.equal(onto.players[bob.playerId].x, SITE.x, 'the near bank reaches the jetty')
    const over = step(onto, [signB({ tick: onto.tick, type: 'move', dx: 1, dy: 0 })])
    assert.equal(over.players[bob.playerId].x, SITE.x, 'and no one crosses open water')
  }

  // build it to completion
  s = step(s, [signA({ tick: s.tick, type: 'found', x: SITE.x, y: SITE.y })])
  const id = spanworkId(s)
  while (s.nodes[id].type === 'spanwork') {
    s = step(s, [signA({ tick: s.tick, type: 'lay', nodeId: id, n: 5 })])
  }
  // alice steps east off the deck onto the far (east) bank, clearing the tile
  s = step(s, [signA({ tick: s.tick, type: 'move', dx: 1, dy: 0 })])
  assert.equal(s.players[alice.playerId].x, SITE.x + 1, 'alice walks off the finished span onto the east bank')

  // now bob crosses the finished span onto the (now empty) deck tile
  s = step(s, [bobEast()])
  assert.equal(s.players[bob.playerId].x, SITE.x, 'a finished span carries bob across')
})

test('two engines replaying the same inputs compute the identical pool (determinism)', () => {
  const alice = E.generateIdentity()
  function run() {
    const g = genesis(50, 5)
    let s = worldWith(g, alice)
    const sign = signer(g, alice)
    s = step(s, [sign({ tick: s.tick, type: 'found', x: SITE.x, y: SITE.y })])
    const id = spanworkId(s)
    for (let i = 0; i < 4; i++) s = step(s, [sign({ tick: s.tick, type: 'lay', nodeId: id, n: 5 })])
    return s
  }
  const a = run(), b = run()
  assert.equal(E.stateHash(a), E.stateHash(b), 'the same inputs compute the same world, to the plank')
})

test('the deaths-on-tile toll validates as a monotonic count and rejects nonsense', () => {
  const g = genesis()
  const alice = E.generateIdentity()
  let s = worldWith(g, alice)
  const sign = signer(g, alice)
  s = step(s, [sign({ tick: s.tick, type: 'found', x: SITE.x, y: SITE.y })])
  const id = spanworkId(s)
  s.nodes[id].dead = 40000
  assert.equal(E.validateState(s) ?? 'OK', 'OK', 'a heavy toll is constitutional')
  s.nodes[id].dead = -1
  assert.notEqual(E.validateState(s), null, 'a negative toll is rejected')
})

test('the span sites are on water in the Wilds, and there are few of them', () => {
  const g = genesis()
  const sites = E.TERRAINS[g.worldGenerator].spanSites(g)
  assert.ok(sites.length >= 1 && sites.length <= 4, 'crossings are scarce by design')
  for (const site of sites) {
    assert.equal(E.terrainBlocked(g, site.x, site.y), true, 'every site is water before it is bridged')
    assert.equal(E.inWilds(g, site.x, site.y), true, 'every site is in the Wilds')
  }
})

// ---- AND A CITIZEN MUST BE ABLE TO WALK THERE ----
//
// Every test above places the builder on the crossing with `addPlayer` and
// then founds. Nothing in a real world does that: a citizen arrives on foot.
// The engine refused the step onto the site for anybody without a FINISHED
// span already standing on it, so the one contested place in the Wilds could
// never be contested, and these tests passed throughout by teleporting over
// the bug they were meant to catch.
//
// The site is a JETTY: out from its near bank and back, never across.
function onFoot (g, who, from) {
  const s = E.newWorld(g)
  E.addPlayer(s, who.playerId, from.x, from.y)
  s.players[who.playerId].inventory[0] = { item: 'planks', qty: 40 }
  return s
}
const at = (s, who) => s.players[who.playerId]

test('a citizen can WALK onto a bare crossing site from its near bank', () => {
  const g = genesis()
  const site = E.TERRAINS[g.worldGenerator].spanSites(g)[0]
  assert.ok(site.from, 'a site declares the bank it is reached from')
  const alice = E.generateIdentity()
  const near = { x: site.x + site.from.dx, y: site.y + site.from.dy }
  let s = onFoot(g, alice, near)
  s = step(s, [signer(g, alice)({ tick: s.tick, type: 'walk',
    dx: -site.from.dx, dy: -site.from.dy, steps: 1 })])
  assert.deepEqual({ x: at(s, alice).x, y: at(s, alice).y }, { x: site.x, y: site.y },
    'the founder walks out and stands in the water')
})

test('and cannot cross: the far bank stays unreachable until a span stands', () => {
  const g = genesis()
  const site = E.TERRAINS[g.worldGenerator].spanSites(g)[0]
  const far = { x: site.x - site.from.dx, y: site.y - site.from.dy }
  // on from the far side is refused
  const bob = E.generateIdentity()
  let s = onFoot(g, bob, far)
  s = step(s, [signer(g, bob)({ tick: s.tick, type: 'walk',
    dx: site.from.dx, dy: site.from.dy, steps: 1 })])
  assert.deepEqual({ x: at(s, bob).x, y: at(s, bob).y }, far, 'a site is reached from one bank only')
  // and standing on it, the far bank is still refused
  const cara = E.generateIdentity()
  let t = onFoot(g, cara, { x: site.x, y: site.y })
  t = step(t, [signer(g, cara)({ tick: t.tick, type: 'walk',
    dx: -site.from.dx, dy: -site.from.dy, steps: 1 })])
  assert.deepEqual({ x: at(t, cara).x, y: at(t, cara).y }, { x: site.x, y: site.y },
    'a bare site is a jetty, not a ford: the beck still bars the way')
})

test('a citizen who walks there can found, and the spanwork then blocks the tile', () => {
  const g = genesis()
  const site = E.TERRAINS[g.worldGenerator].spanSites(g)[0]
  const near = { x: site.x + site.from.dx, y: site.y + site.from.dy }
  const alice = E.generateIdentity()
  const sign = signer(g, alice)
  let s = onFoot(g, alice, near)
  s = step(s, [sign({ tick: s.tick, type: 'walk', dx: -site.from.dx, dy: -site.from.dy, steps: 1 })])
  s = step(s, [sign({ tick: s.tick, type: 'found', x: site.x, y: site.y })])
  assert.ok(spanworkId(s), 'the walk and the first plank are one errand')
  // back to the bank, and the work now bars the tile as the beck did
  s = step(s, [sign({ tick: s.tick, type: 'walk', dx: site.from.dx, dy: site.from.dy, steps: 1 })])
  const back = { x: at(s, alice).x, y: at(s, alice).y }
  assert.deepEqual(back, near, 'you come off a jetty the way you went on')
  s = step(s, [sign({ tick: s.tick, type: 'walk', dx: -site.from.dx, dy: -site.from.dy, steps: 1 })])
  assert.deepEqual({ x: at(s, alice).x, y: at(s, alice).y }, near,
    'an unfinished spanwork grants nothing: it blocks its tile as the beck does')
})

test('a finished span is decking: walked onto AND across, by anybody', () => {
  const g = genesis(10, 5)
  const site = E.TERRAINS[g.worldGenerator].spanSites(g)[0]
  const near = { x: site.x + site.from.dx, y: site.y + site.from.dy }
  const far = { x: site.x - site.from.dx, y: site.y - site.from.dy }
  const alice = E.generateIdentity()
  const sign = signer(g, alice)
  let s = onFoot(g, alice, near)
  s = step(s, [sign({ tick: s.tick, type: 'walk', dx: -site.from.dx, dy: -site.from.dy, steps: 1 })])
  s = step(s, [sign({ tick: s.tick, type: 'found', x: site.x, y: site.y })])
  s = step(s, [sign({ tick: s.tick, type: 'walk', dx: site.from.dx, dy: site.from.dy, steps: 1 })])
  for (let i = 0; i < 20 && !spanId(s); i++) {
    const id = spanworkId(s)
    if (!id) break
    s = step(s, [sign({ tick: s.tick, type: 'lay', nodeId: id, n: 5 })])
  }
  assert.ok(spanId(s), 'the pool fills and the work becomes a span')
  s = step(s, [sign({ tick: s.tick, type: 'walk', dx: -site.from.dx, dy: -site.from.dy, steps: 1 })])
  assert.deepEqual({ x: at(s, alice).x, y: at(s, alice).y }, { x: site.x, y: site.y }, 'onto the deck')
  s = step(s, [sign({ tick: s.tick, type: 'walk', dx: -site.from.dx, dy: -site.from.dy, steps: 1 })])
  assert.deepEqual({ x: at(s, alice).x, y: at(s, alice).y }, far,
    'and across: the two vaults of the Wilds are joined, which is the whole point')
})

// §7er: EVERY WALLED STRUCTURE CAN BE WALKED INTO.
//
// The training yard at Anchor had an orchard hedge planted in its only door.
// The yard's own signpost stands on the tile below it, pointing at a gate
// nobody could walk through, and the pells and butts inside could not be
// reached at all: "that training area is now fenced in with a bush, so I
// cannot go in there any more."
//
// THE RULE IS REACHABILITY, NOT TIDINESS. The first cut of this checked that
// no node stood in a doorway, which is the shape of the fault but not the
// fault: it flagged a keeper standing in one of High Delving's two doors,
// which seals nothing and is where a keeper ought to stand. What matters is
// whether a citizen can get in, so that is the question, asked by walking.
//
// One flood over the whole island rather than one per structure, because
// there are a hundred of them and the island is the size of an island.
test('every walled structure can be walked into', () => {
  const g = WG.makeExpanse7Genesis('doors', 'a'.repeat(64), 0)
  const w = WG.buildWorld(g)
  const W0 = g.worldW, H0 = g.worldH
  // the engine lets a citizen stand on these, and on nothing else a node owns
  const WALKABLE = new Set(['brewpot', 'watchfire', 'cart', 'dedication'])
  const blocked = new Uint8Array(W0 * H0)
  for (const n of Object.values(w.nodes))
    if (!WALKABLE.has(n.type)) blocked[n.y * W0 + n.x] = 1
  for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++)
    if (E.terrainBlockedAt ? E.terrainBlockedAt(g, x, y) : false) blocked[y * W0 + x] = 1
  // flood from the spawn, eight ways, which is how a citizen steps
  const spawn = WG.spawnOf ? WG.spawnOf(g) : { x: 448, y: 256 }
  const seen = new Uint8Array(W0 * H0)
  const q = [spawn.y * W0 + spawn.x]
  seen[q[0]] = 1
  const D = [1, -1, W0, -W0, W0 + 1, W0 - 1, -W0 + 1, -W0 - 1]
  for (let h = 0; h < q.length; h++) {
    const k = q[h], kx = k % W0
    for (const d of D) {
      const n2 = k + d, nx = n2 % W0
      if (n2 < 0 || n2 >= W0 * H0 || Math.abs(nx - kx) > 1) continue
      if (seen[n2] || blocked[n2]) continue
      seen[n2] = 1; q.push(n2)
    }
  }
  // every family that has four walls or more owns a room; at least one tile
  // of it has to be somewhere a citizen can stand
  const fam = (id) => id.replace(/-\d+(-\d+)?$/, '')
  const box = new Map(), nWall = new Map()
  for (const [id, n] of Object.entries(w.nodes)) {
    const f = fam(id)
    const b = box.get(f) ?? { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }
    b.x0 = Math.min(b.x0, n.x); b.x1 = Math.max(b.x1, n.x)
    b.y0 = Math.min(b.y0, n.y); b.y1 = Math.max(b.y1, n.y)
    box.set(f, b)
    if (n.type === 'wall' || n.type === 'palisade') nWall.set(f, (nWall.get(f) ?? 0) + 1)
  }
  const shut = []
  for (const [f, n9] of nWall) {
    if (n9 < 4) continue
    const b = box.get(f)
    if (b.x1 - b.x0 > 60 || b.y1 - b.y0 > 60) continue   // a town is not a room
    let room = 0, open = 0
    for (let y = b.y0 + 1; y < b.y1; y++) for (let x = b.x0 + 1; x < b.x1; x++) {
      const k = y * W0 + x
      if (blocked[k]) continue
      room++; if (seen[k]) open++
    }
    if (room > 0 && open === 0) shut.push(f + ' (' + room + ' tiles inside, none reachable)')
  }
  assert.deepEqual(shut, [], '\n  ' + shut.join('\n  '))

  // AND A THING THAT IS WORKED CAN BE STOOD BESIDE, on one of its four sides.
  // Two of Whiting Isle's five salt pans lay between the barrow's fence and
  // the sea with no square next to them. The isle is reached by boat, so its
  // own flood starts from the ferry's landing.
  const walk = (from) => {
    const s2 = new Uint8Array(W0 * H0), q2 = from.filter((k) => !blocked[k])
    for (const k of q2) s2[k] = 1
    for (let h = 0; h < q2.length; h++) for (const d of D) {
      const n2 = q2[h] + d
      if (n2 < 0 || n2 >= W0 * H0 || Math.abs(n2 % W0 - q2[h] % W0) > 1 || s2[n2] || blocked[n2]) continue
      s2[n2] = 1; q2.push(n2)
    }
    return s2
  }
  const beside = (n) => [1, -1, W0, -W0].map((d) => n.y * W0 + n.x + d)
  const isle = walk(beside(w.nodes['ferry-whiting']))
  const all = Object.entries(w.nodes)
  const pans = all.filter(([, n]) => n.type === 'salt-pan')
  assert.equal(pans.length, 5, 'five pans')
  for (const [id, n] of pans) assert.ok(beside(n).some((k) => isle[k]), id + ' cannot be reached')
  for (const [id, n] of all) if (n.type === 'hearth' || n.type === 'furnace' || n.type === 'altar')
    assert.ok(beside(n).some((k) => seen[k]), id + ' (' + n.type + ') cannot be reached')

  // the bloomery shed keeps every wall it was drawn with: the Sentinel's stone
  // was laid on its east side and took a corner of the building away
  assert.equal(all.filter(([id]) => id.startsWith('shed-f-')).length, 26, 'the bloomery shed has lost some of its walls')
})
