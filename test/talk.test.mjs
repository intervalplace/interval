// §63: TALK. The townsfolk's replies are the world's, written into the asker's
// record, so every client hears the same words. Asked of a founded island
// through nextState, the way a citizen asks.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const _quiet = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('talk-test', 'a'.repeat(64), 0)
const W0 = WG.buildWorld(g)
console.warn = _quiet

const sign = (who, fields) =>
  E.signInput({ worldId: E.worldId(g), playerId: who.playerId, ...fields }, who.privateKey)
const nodeOf = (pred) => Object.entries(W0.nodes).find(([, n]) => pred(n))

// a fresh citizen standing beside a node, in a copy of the founded world
function beside(id, dx = 1) {
  const s = structuredClone(W0)
  const who = E.generateIdentity()
  const n = s.nodes[id]
  E.addPlayer(s, who.playerId, n.x + dx, n.y)
  return { s, who }
}
const ask = (s, who, id) => E.nextState(s, [sign(who, { tick: s.tick, type: 'talk', nodeId: id })])

test('a merchant points a newcomer at the nearest survey flag', () => {
  const [id, n] = nodeOf((q) => q.type === 'keeper' && q.kind === 'merchant')
  const { s, who } = beside(id)
  const dry = (dx) => { for (let i = 1; i < Math.abs(dx); i++) if (WG.isWater(g, n.x + Math.sign(dx) * i, n.y)) return false; return true }
  // the world tops its flags up from the asker's own arrival, so fill the rest
  // far away or one of them lands nearer than either now and then
  s.markers = [{ x: n.x + 60, y: n.y, kind: 'ord', bornAt: 1 }, { x: n.x - 20, y: n.y, kind: 'ord', bornAt: 1 },
    ...Array.from({ length: (g.survey?.k ?? 8) - 2 }, () => ({ x: n.x + 200, y: n.y, kind: 'ord', bornAt: 1 }))]
  // the nearer one is over the river, so the farther is the one named
  assert.ok(dry(60) && !dry(-20), 'the river still runs west of the market')
  const said = ask(s, who, id).players[who.playerId].heard.said
  assert.match(said, /^A survey flag stands east of here, (at|in) .+\. Walk to it and stand on it, and it is counted to your wayfaring\. /)
  s.markers = []
  assert.doesNotMatch(ask(s, who, id).players[who.playerId].heard.said, /no survey|undefined/)
})

test('a newcomer about to spend their last coin is told to keep a staff\'s price', () => {
  for (const [kind, type] of [['delver', 'keeper'], ['seed', 'keeper'], ['arms', 'keeper']]) {
    const stalls = Object.values(W0.nodes).filter((q) => q.type === 'stall' && q.kind === kind)
    const [id] = nodeOf((q) => q.type === type && q.kind === kind
      && (kind === 'delver' || stalls.some((t) => Math.max(Math.abs(t.x - q.x), Math.abs(t.y - q.y)) <= 3)))
    const said = (gold, staff) => {
      const { s, who } = beside(id)
      s.players[who.playerId].gold = gold
      if (staff) s.players[who.playerId].inventory[5] = { item: 'staff', qty: 1 }
      return ask(s, who, id).players[who.playerId].heard.said
    }
    assert.match(said(22), /Keep 12 gold for a staff first/, kind + ' warns')
    assert.doesNotMatch(said(2), /Keep 12/, 'too late to say it')
    assert.doesNotMatch(said(200), /Keep 12/, 'enough for both')
    assert.doesNotMatch(said(22, true), /Keep 12/, 'the staff is already bought')
  }
})

test('a newcomer sent for an axe is told the first log can be the staff', () => {
  for (const kind of ['drover', 'lumber']) {
    const [id] = nodeOf((q) => q.type === 'keeper' && q.kind === kind)
    const { s, who } = beside(id)
    const said = () => ask(s, who, id).players[who.playerId].heard.said
    assert.match(said(), / A log can be shaped into a staff, and a staff in hand turns a thing into coin\.$/, kind)
    assert.doesNotMatch(said(), /Keep 12/, kind)
    s.players[who.playerId].inventory[5] = { item: 'staff', qty: 1 }
    assert.doesNotMatch(said(), /shaped/, kind + ', who has one')
  }
})

// Played as somebody with a hatchet in the pack, sent to the axe man for one.
test('a newcomer who has the tool hears of the next trade, not where to buy it again', () => {
  const [id] = nodeOf((q) => q.type === 'keeper' && q.kind === 'shepherd')
  const { s, who } = beside(id)
  const inv = s.players[who.playerId].inventory
  const said = () => ask(s, who, id).players[who.playerId].heard.said
  assert.match(said(), /^Trees an axe will take/)
  inv[5] = { item: 'iron-hatchet', qty: 1 }
  assert.match(said(), /^Trees an axe will take: [^.]+\. A log can be shaped/, 'an axe and no staff: the log comes first')
  inv[8] = { item: 'staff', qty: 1 }
  assert.match(said(), /^There is iron .+ It wants a pickaxe\. The delver sells/)
  inv[6] = { item: 'steel-pickaxe', qty: 1 }
  assert.match(said(), /^The fish rise .+ It wants a rod\. The fisher sells/)
  inv[7] = { item: 'rod', qty: 1 }
  assert.match(said(), /^Trees an axe will take: [^.]+\.$/)
})

test('a keeper answers, and the answer is in the asker\'s record', () => {
  const [id] = nodeOf((n) => n.type === 'keeper' && n.kind === 'banker')
  const { s, who } = beside(id)
  const t = ask(s, who, id)
  const h = t.players[who.playerId].heard
  assert.ok(h, 'nothing was heard')
  assert.equal(h.by, id)
  assert.equal(h.at, t.tick, 'stamped with the interval it was said in')
})

test('a newcomer is told the staff comes first, and where', () => {
  const [id] = nodeOf((n) => n.type === 'keeper' && n.kind === 'banker')
  const { s, who } = beside(id)
  const said = ask(s, who, id).players[who.playerId].heard.said
  assert.match(said, /^You carry \d+ gold\. The fletcher sells a staff for 12 gold, (north|south|east|west)/)
  assert.match(said, /, in any town but Anchor and in the wilds\. Even a goblin's bones have a price\.$/)
})

test('a newcomer who spent their coin on an axe is told a staff is still the way', () => {
  const [id] = nodeOf((n) => n.type === 'keeper' && n.kind === 'banker')
  const { s, who } = beside(id)
  s.players[who.playerId].gold = 2
  s.players[who.playerId].inventory[0] = { item: 'iron-hatchet', qty: 1 }
  const said = ask(s, who, id).players[who.playerId].heard.said
  assert.ok(said.startsWith('You carry 2 gold. Until you hold a staff, what you gather is worth what another citizen will give for it. The fletcher sells a staff for 12 gold, '), said)
  assert.ok(said.endsWith(' Or a log can be shaped into one.'), said)
})

test('a newcomer who carries a staff is told where it works', () => {
  const [id] = nodeOf((n) => n.type === 'keeper' && n.kind === 'banker')
  const { s, who } = beside(id)
  s.players[who.playerId].inventory[0] = { item: 'staff', qty: 1 }
  const said = ask(s, who, id).players[who.playerId].heard.said
  assert.match(said, /^You carry \d+ gold\. With a staff in hand, anything with a price can be turned into coin, in any town but Anchor and in the wilds\.$/)
})

test('a stall keeper names the shelf straight off the stall\'s own table', () => {
  const [id] = nodeOf((n) => n.type === 'keeper' && n.kind === 'bows')
  const { s, who } = beside(id)
  const said = ask(s, who, id).players[who.playerId].heard.said
  assert.ok(said.startsWith('A wooden bow for 16 gold, a staff for 12 gold, a wand for 12 gold.'), said)
})

test('the keeper of the axe stall does not tell you where the axe man is', () => {
  const [sid, st] = nodeOf((n) => n.type === 'stall' && n.kind === 'lumber')
  const [id] = Object.entries(W0.nodes).find(([, n]) => n.type === 'keeper' && n.kind === 'lumber'
    && Math.max(Math.abs(n.x - st.x), Math.abs(n.y - st.y)) <= 3)
  const { s, who } = beside(id)
  const said = ask(s, who, id).players[who.playerId].heard.said
  assert.ok(said.startsWith('An iron hatchet for 20 gold, a steel hatchet for 250 gold. Trees an axe will take: '), said)
  assert.ok(!said.includes('The axe man sells'), said)
  assert.ok(sid)
})

test('never how far and never how many', () => {
  // every number said is a price or the asker's own gold
  for (const [id, n] of Object.entries(W0.nodes)) {
    if (!['keeper', 'guard', 'smith'].includes(n.type)) continue
    const { s, who } = beside(id)
    const said = ask(s, who, id).players[who.playerId].heard?.said ?? ''
    for (const m of said.matchAll(/\d+/g)) {
      const after = said.slice(m.index + m[0].length, m.index + m[0].length + 5)
      assert.equal(after, ' gold', `"${said}" says a number that is not a price`)
    }
  }
})

test('out of reach is refused, and nothing is heard', () => {
  const [id] = nodeOf((n) => n.type === 'keeper' && n.kind === 'banker')
  const { s, who } = beside(id, 3)
  assert.equal(ask(s, who, id).players[who.playerId].heard, undefined)
})

test('only somebody who talks can be talked to', () => {
  const [id] = nodeOf((n) => n.type === 'tree')
  const { s, who } = beside(id)
  assert.equal(ask(s, who, id).players[who.playerId].heard, undefined)
})

test('a reply fades after thirty intervals', () => {
  const [id] = nodeOf((n) => n.type === 'guard')
  let { s, who } = beside(id)
  s = ask(s, who, id)
  const at = s.players[who.playerId].heard.at
  while (s.tick < at + 29) s = E.nextState(s, [])
  assert.ok(s.players[who.playerId].heard, 'still heard twenty-nine intervals on')
  const before = s
  s = E.nextState(s, [])
  assert.equal(s.players[who.playerId].heard, undefined, 'gone thirty intervals on')
  assert.ok(before.players[who.playerId].heard, 'and the state before was not touched')
})

test('a citizen of standing hears the old words, not directions', () => {
  const [id, n] = nodeOf((q) => q.type === 'keeper' && q.kind === 'drover')
  const { s, who } = beside(id)
  const p = s.players[who.playerId]
  for (const k of Object.keys(p.skills)) p.skills[k] = Math.max(p.skills[k], 2000)
  const said = ask(s, who, id).players[who.playerId].heard.said
  assert.ok(['Keep well.', 'Mind the step.',
    'Been here since the founding, and I will be here after you.'].includes(said), said)
  assert.ok(n)
})

test('two engines write the same words', () => {
  const [id] = nodeOf((n) => n.type === 'keeper' && n.kind === 'innkeeper')
  const { s, who } = beside(id)
  const a = ask(s, who, id), b = ask(structuredClone(s), who, id)
  assert.equal(a.players[who.playerId].heard.said, b.players[who.playerId].heard.said)
})

// "The anvil wants iron" was all the smith said to somebody standing there with
// a pack of ore, and the furnace is a long walk in one direction.
test('the smith tells somebody carrying ore where the furnace is', () => {
  const [id] = nodeOf((n) => n.type === 'smith')
  const { s, who } = beside(id)
  const plain = ask(s, who, id).players[who.playerId].heard.said
  assert.doesNotMatch(plain, /ore/)
  s.players[who.playerId].inventory[0] = { item: 'iron-ore', qty: 1 }
  const said = ask(s, who, id).players[who.playerId].heard.said
  assert.match(said, /ore.*furnace.*(north|south|east|west).*coal.*earthcraft of 20/)
})

// And the collier beside the cold furnace said to mind the step.
test('a collier tells somebody carrying ore what the furnace burns, and where', () => {
  const [id] = nodeOf((n) => n.kind === 'collier')
  const { s, who } = beside(id)
  s.players[who.playerId].inventory[0] = { item: 'iron-ore', qty: 1 }
  assert.match(ask(s, who, id).players[who.playerId].heard.said, /Coal lights it.*(north|south|east|west).*earthcraft of 20/)
  s.players[who.playerId].skills.earthcraft = E.XP_TABLE[20]
  assert.doesNotMatch(ask(s, who, id).players[who.playerId].heard.said, /earthcraft of/)
})

// The one thing a hurt newcomer needs, which ninety minutes of play never said.
test('the hurt are told about the well, whoever they ask, and the whole are not', () => {
  for (const type of ['keeper', 'guard', 'smith']) {
    const [id] = nodeOf((n) => n.type === type)
    const { s, who } = beside(id)
    s.players[who.playerId].health = 32
    assert.match(ask(s, who, id).players[who.playerId].heard.said, /^You are hurt, and waiting will not mend it\. The well will, and it asks nothing: /)
    s.players[who.playerId].health = 33
    assert.doesNotMatch(ask(s, who, id).players[who.playerId].heard.said, /You are hurt/)
  }
})

test('a mourner tells a newcomer where bones are laid to rest', () => {
  const [id] = nodeOf((q) => q.type === 'keeper' && q.kind === 'mourner')
  const { s, who } = beside(id)
  assert.match(ask(s, who, id).players[who.playerId].heard.said,
    /^Goblins, .+ Bones can be laid to rest beside an ossuary, and that is mourning: .+ of here.*\.$/)
})

// The first thing anybody sees of the island was bare stone, with every keeper
// and the fountain just off the edge of the glass.
test('a newcomer wakes beside the fountain, with somebody to talk to in sight', () => {
  const at = WG.spawnDry(g)
  const near = (pred, d) => nodeOf((q) => pred(q) && Math.abs(q.x - at.x) <= d && Math.abs(q.y - at.y) <= d)
  assert.ok(near((q) => q.type === 'fountain', 2), 'the fountain')
  assert.ok(near((q) => q.type === 'keeper', 4), 'a keeper')
})

// §66: OBERON'S STAFF.
const OB = 'kpr-wizard-oberon'
function lostAt(id, edit = () => {}) {
  const { s, who } = beside(id)
  const p = s.players[who.playerId]
  p.gold = 0; p.inventory.fill(null); edit(p, s)
  return { s, who }
}
const staves = (p) => p.inventory.filter((q) => q?.item === 'staff').length

test('Oberon gives a staff to somebody with nothing, and once a day', () => {
  let { s, who } = lostAt(OB)
  s = ask(s, who, OB)
  let p = s.players[who.playerId]
  assert.equal(staves(p), 1); assert.match(p.heard.said, /Take this staff/)
  assert.equal(E.validateState(s) ?? null, null)
  // put down and asked for again
  const again = (later) => {
    const t = structuredClone(s), q = t.players[who.playerId]
    q.inventory.fill(null); t.tick += later
    const r = ask(t, who, OB).players[who.playerId]
    return [staves(r), r.heard.said]
  }
  assert.deepEqual(again(60)[0], 0); assert.match(again(60)[1], /not a day ago/)
  assert.equal(again(86398)[0], 0)
  assert.equal(again(86400)[0], 1)
})

test('Oberon gives nothing to somebody who has a staff, the coin for one, or no room', () => {
  const vault = Object.entries(W0.nodes).find(([, n]) => n.type === 'vault')[0]
  for (const [why, edit, words] of [
    ['a staff in the pack', (p) => { p.inventory[3] = { item: 'staff', qty: 1 } }, /You have a staff/],
    ['a wand in hand', (p) => { p.equipment.weapon = { item: 'wand', qty: 1 } }, /You have a staff/],
    ['a staff in a vault', (p) => { p.vaults[vault] = { staff: 1 } }, /not one of them/],
    ['twelve gold', (p) => { p.gold = 12 }, /not one of them/],
    ['twelve gold in all', (p) => { p.gold = 5; p.vaults[vault] = { gold: 7 } }, /not one of them/],
    ['a full pack', (p) => { p.inventory.fill(null).forEach((_, i) => { p.inventory[i] = { item: 'bones', qty: 1 } }) }, /pack is full/],
  ]) {
    const { s, who } = lostAt(OB, edit)
    const had = staves(s.players[who.playerId]), p = ask(s, who, OB).players[who.playerId]
    assert.equal(staves(p), had, why); assert.match(p.heard.said, words, why); assert.equal(p.staffAt, undefined, why)
  }
  // and nothing from across the Ring
  const far = lostAt(OB); far.s.players[far.who.playerId].x += 3
  assert.equal(staves(ask(far.s, far.who, OB).players[far.who.playerId]), 0)
})

test('dying does not bring the next staff sooner', () => {
  let { s, who } = lostAt(OB)
  s = structuredClone(ask(s, who, OB))
  const at = s.players[who.playerId].staffAt
  s.nodes = { [OB]: s.nodes[OB] }; s.mobs = {}
  Object.assign(s.players[who.playerId], { health: 0, deadUntil: s.tick + 5 })
  for (let i = 0; i < 40; i++) s = E.nextState(s, [])
  assert.ok(s.players[who.playerId].health > 0, 'they never woke')
  assert.equal(s.players[who.playerId].staffAt, at)
})

test('everybody sends somebody with nothing to Oberon, except a citizen with an axe', () => {
  for (const pred of [(q) => q.type === 'guard', (q) => q.kind === 'banker', (q) => q.kind === 'merchant', (q) => q.type === 'keeper' && q.kind === 'arms']) {
    const [id] = nodeOf(pred), said = (edit) => { const { s, who } = lostAt(id, edit); return ask(s, who, id).players[who.playerId].heard.said }
    assert.match(said(), /Oberon, at the Ring of stones, gives one to anybody in your state and asks nothing: .+ of here/)
    assert.doesNotMatch(said((p) => { p.inventory[0] = { item: 'iron-hatchet', qty: 1 } }), /Oberon/)
    assert.doesNotMatch(said((p) => { p.gold = 30 }), /Oberon/)
  }
})
