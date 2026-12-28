// CAN A CITIZEN REALLY GET IT. Every item, asked of the island as founded, and
// the deeds that once ended an interval for everybody in it.
//
// Charcoal had a rule, a handler, a row in the window and a fire to make it at,
// and could not be made: the founding carried its own older copy of
// `genesis.watch`, from before the clamp. Each part looked right by itself, so
// the question here is put to the whole of it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const src = fs.readFileSync(new URL('../engine.js', import.meta.url), 'utf8')
const RULES = 'a'.repeat(64)
const _w = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('possible', RULES, 0), W = WG.buildWorld(g)
console.warn = _w
const WID = E.worldId(g)
const sign = (who, fields) => E.signInput({ worldId: WID, playerId: who.playerId, ...fields }, who.privateKey)
const has = (p, item) => p.inventory.reduce((n, i) => n + (i?.item === item ? i.qty : 0), 0)
// a citizen beside a thing, on ground they could have walked to
function beside(s, n, pack = []) {
  const who = E.generateIdentity()
  const at = [[0, 1], [1, 0], [0, -1], [-1, 0]].map(([a, b]) => [n.x + a, n.y + b])
    .find(([x, y]) => !WG.blockedAt(g, x, y) && !WG.isWater(g, x, y))
  assert.ok(at, 'nowhere to stand beside it')
  E.addPlayer(s, who.playerId, ...at)
  const p = s.players[who.playerId]
  p.inventory.fill(null)
  pack.forEach(([item, qty], i) => { p.inventory[i] = { item, qty } })
  for (const k of Object.keys(p.skills)) p.skills[k] = E.XP_TABLE[50]
  return who
}
const first = (s, type, f = () => true) => Object.entries(s.nodes).find(([, n]) => n.type === type && f(n))

test('every item in the world can be got by a citizen of this founding', () => {
  const kinds = new Set(Object.values(W.nodes).map((n) => n.type))
  const beasts = new Set(Object.values(W.mobs).map((m) => m.type))
  const stallKinds = new Set(Object.values(W.nodes).filter((n) => n.type === 'stall').map((n) => n.kind))
  const T = E.GATHER_TOOLS, edges = []
  const add = (out, needs = {}, at = null, skills = {}, how = '') => edges.push({ out, needs, at, skills, how })
  for(const [k,y] of Object.entries(E.NODE_YIELD)){const gt=E.NODE_GATE[k]
  const tools=g.toolGated&&T[y.skill]?[...T[y.skill]]:[null]
  for(const t of tools) add(y.item,t&&k!=='eel-spot'?{['@'+t]:1}:{},k,gt?{[gt.skill]:gt.level}:{},'gather')}
  const face={woodwraith:1,gargoyle:1,drownling:1,'wilds-shade':1,haunt:1}
  for(const [k,m] of Object.entries(E.MOB_STATS)){
  for(const d of [].concat(m.drops??[]))add(d.item,{},(beasts.has(k)?'mob:':'event:')+k,{},'drop')}
  const fd=/const INCURSION_FACE_DROPS = \{([\s\S]*?)\n\};/.exec(src)[1]; for(const m of fd.matchAll(/item: '([^']+)'/g))add(m[1],{},'event',{},'incursion')
  for(const [k,l] of Object.entries(E.STALL_SELLS)) for(const it in l) add(it,{},'stall:'+k,{},'buy '+l[it])
  const smelt=new Set(E.SMELTED)
  for(const [it,r] of Object.entries(E.RECIPES)){const q={...E.SMITH_REQS[it],...(g.gearReqs?.smith?.[it]??{})}
  add(it,smelt.has(it)?{...r}:r,it==='quick-grit'?'stamp':smelt.has(it)?'furnace':'anvil',q,'forge')
  }
  const w='woodcraft',h='hearthcraft'
  add('torch',{logs:1},null,{[w]:1},'fletch')
  add('wooden-bow',{logs:1},null,{},'fletch')
  add('wand',{logs:1},null,{},'fletch')
  add('staff',{logs:1},null,{},'fletch')
  add('arrows',{bones:1},null,{},'fletch')
  add('fire-arrows',{arrows:4,brimstone:1},null,{[w]:24},'fletch')
  add('heartwood-bow',{heartwood:3,sigil:1},null,{[w]:90},'fletch')
  add('heartwood-staff',{heartwood:2,sigil:1},null,{[w]:90},'fletch')
  for(const [r,l,lv] of [['rod','logs',1],['oak-rod','oak-logs',10],['ironbark-rod','ironbark',30],['heartwood-rod','heartwood',70]])add(r,{[l]:2},null,{[w]:lv},'fletch')
  add('sigil',{'quick-stone':3},'altar',{},'invoke')
  if(g.watch?.charWood)add('charcoal',{ironbark:1,logs:1},'watchfire',{[w]:g.watch.charLevel},'char')
  add('gunpowder',{saltpetre:1,charcoal:1,brimstone:1},'brewpot',{},'brew')
  add('ale',{grain:1},'brewpot',{},'brew')
  add('broth',{'raw-fish':1},'brewpot',{},'brew')
  add('deep-broth',{'deep-fish':1},'brewpot',{},'brew')
  add('cooked-fish',{'raw-fish':1},'hearth',{},'cook')
  add('charred-fish',{'raw-fish':1},'hearth',{},'cook')
  add('cooked-eel',{eel:1},'hearth',{},'cook')
  add('charred-eel',{eel:1},'hearth',{},'cook')
  add('cooked-deep-fish',{'deep-fish':1},'hearth',{[h]:78},'cook')
  add('charred-deep-fish',{'deep-fish':1},'hearth',{[h]:78},'cook')
  add('bread',{flour:1},'hearth',{},'cook')
  add('charred-bread',{flour:1},'hearth',{},'cook')
  add('flour',{grain:1},'landmark:mill',{},'grind')
  add('grain',{seeds:1},'plot',{},'plant and harvest')
  add('salt-fish',{'raw-fish':1},'salt-pan',{},'salt')
  add('salt-deep-fish',{'deep-fish':1},'salt-pan',{},'salt')
  add('smoked-eel',{eel:1},'smokerack',{},'smoke')
  add('planks',{logs:1},'sawpit',{},'saw')
  add('holy-water',{bones:1},'ossuary',{},'bury')
  add('sapling',{'@iron-hatchet':1},'tree',{},'fell')
  add('chart',{},null,{wayfaring:70},'survey')
  add('charter',{chart:1},null,{wayfaring:90},'charter')
  add('ore',{},null,{},'survey find')
  add('seeds',{},null,{},'survey find')
  add('dragonbow',{},'mob:dragon',{},'left by the dragon')
  for(const m of Object.values(W.nodes).filter(n=>n.shelf))for(const x of Object.keys(m.shelf))add(x,{},'hoard',{},'hoard shelf')
  for(const k of E.KEEPSAKES)add(k,{},'midwinter-fire',{},'midwinter')

  const standing = (a) => !a || a === 'event' || a.startsWith('event:') || kinds.has(a)
    || (a.startsWith('mob:') && beasts.has(a.slice(4)))
    || (a.startsWith('stall:') && stallKinds.has(a.slice(6)))
    || (a.startsWith('landmark:') && Object.values(W.nodes).some((n) => n.type === 'landmark' && n.kind === a.slice(9)))
  // one craft may be mastered and no more, so a thing wanting two is out of reach
  const within = (sk) => Object.values(sk).filter((v) => v > E.CAP_OTHER).length <= 1
  const have = new Set()
  for (let grew = true; grew;) {
    grew = false
    for (const e of edges) if (!have.has(e.out) && standing(e.at) && within(e.skills)
      && Object.keys(e.needs).every((n) => have.has(n.replace('@', '')))) { have.add(e.out); grew = true }
  }
  assert.deepEqual([...E.ITEMS].filter((i) => !have.has(i)), [], 'these can never be had')
})

test('charcoal at the Greenhollow clamp, and powder from it', () => {
  let s = structuredClone(W)
  const [cid, clamp] = first(s, 'watchfire', (n) => n.by === undefined)
  const a = beside(s, clamp, [['logs', 1], ['logs', 1], ['logs', 1], ...Array(10).fill(['ironbark', 1])])
  s.players[a.playerId].calling = 'forester'   // the unsworn are held to fifty
  s.players[a.playerId].skills.woodcraft = E.XP_TABLE[60]
  for (let i = 0; i < 3; i++) s = E.nextState(s, [sign(a, { tick: s.tick, type: 'stoke', nodeId: cid, slot: i })])
  assert.ok(s.nodes[cid].fuelUntil > s.tick, 'the clamp would not light')
  s = E.nextState(s, [sign(a, { tick: s.tick, type: 'char', nodeId: cid })])
  assert.equal(has(s.players[a.playerId], 'charcoal'), 1)

  // milled in the inn's pot, and in one of their own, which the state must allow
  for (const own of [false, true]) {
    let t = structuredClone(W)
    const [pid, pot] = first(t, 'brewpot')
    const b = beside(t, pot, [['saltpetre', 3], ['charcoal', 1], ['brimstone', 1]])
    if (own) t.nodes[pid].by = b.playerId
    t = E.nextState(t, [sign(b, { tick: t.tick, type: 'brew', nodeId: pid, slot: 0 })])
    assert.equal((own ? t.nodes[pid].brewKind : t.players[b.playerId].brewing?.kind), 'gunpowder')
    assert.equal(E.validateState(t), null, 'a pot of powder is a lawful pot')
  }
})

test('what the world put there does not crumble for want of use', () => {
  const s = structuredClone(W)
  s.tick = 1 + Math.max(g.brew.decayTicks, g.watch.decayTicks)
  const who = E.generateIdentity()
  E.addPlayer(s, who.playerId, 5, 5)
  s.nodes.theirs = { type: 'brewpot', x: 6, y: 5, by: who.playerId, lastUsed: 0 }
  const t = E.nextState(s, [])
  const [pid] = first(W, 'brewpot'), [cid] = first(W, 'watchfire')
  assert.ok(t.nodes[pid], 'the inn lost its pot, and nobody can put it back')
  assert.ok(t.nodes[cid], 'the clamp is gone')
  assert.ok(!t.nodes.theirs, 'an abandoned pot of a citizen does crumble')
})

test('no one deed ends the interval for everybody else', () => {
  const [rid, rack] = first(W, 'smokerack')
  const [pid, pot] = first(W, 'brewpot')
  const mill = [['saltpetre', 3], ['charcoal', 1], ['brimstone', 1]]
  const cases = {
    gambit: (s) => { const [mid, m] = Object.entries(s.mobs).find(([, m]) => m.type === 'goblin')
      const a = beside(s, m); s.players[a.playerId].equipment.weapon = { item: 'quick-dagger', qty: 1 }
      return [a, { type: 'gambit', targetId: mid }] },
    'hang an eel': (s) => [beside(s, rack, [['eel', 1]]), { type: 'brew', nodeId: rid, slot: 0 }],
    'take an eel down': (s) => { const a = beside(s, rack)
      Object.assign(s.nodes[rid], { by: a.playerId, brewKind: 'smoked-eel', readyAt: 0, lastUsed: 0 })
      return [a, { type: 'collect', nodeId: rid }] },
    'mill powder': (s) => [beside(s, pot, mill), { type: 'brew', nodeId: pid, slot: 0 }],
  }
  for (const [name, set] of Object.entries(cases)) {
    const s = structuredClone(W)
    const [a, deed] = set(s)
    const others = [0, 1, 2, 3].map(() => beside(s, pot))
    const t = E.nextState(s, [sign(a, { tick: s.tick, ...deed }),
      ...others.map((o) => sign(o, { tick: s.tick, type: 'follow', targetId: a.playerId }))])
    assert.equal(t.tick, s.tick + 1, `${name}: the world's clock stopped`)
    for (const o of others) assert.equal(t.players[o.playerId].following, a.playerId, `${name}: somebody else's deed was lost`)
  }
})

test('the boat goes out to the dragon, and the dragon is there', () => {
  let s = structuredClone(W)
  const d = s.mobs['the-dragon'], far = s.nodes['ferry-dragon']
  const a = beside(s, s.nodes['ferry-wilds'])
  s = E.nextState(s, [sign(a, { tick: s.tick, type: 'sail' })])
  let p = s.players[a.playerId]
  assert.ok(Math.abs(p.x - far.x) + Math.abs(p.y - far.y) === 1, 'they landed at the far quay')
  // and it can be walked to from there, without a boat
  const seen = new Set([p.x + ',' + p.y]), q = [[p.x, p.y]]
  for (const [x, y] of q) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const k = (x + i) + ',' + (y + j)
    if (seen.has(k) || WG.blockedAt(g, x + i, y + j) || WG.isWater(g, x + i, y + j)) continue
    seen.add(k); q.push([x + i, y + j])
  }
  assert.ok([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => seen.has((d.x + i) + ',' + (d.y + j))),
    `the dragon at ${d.x},${d.y} is not on the ground they landed on`)
  s = E.nextState(s, [sign(a, { tick: s.tick, type: 'sail' })])
  p = s.players[a.playerId]
  assert.ok(Math.abs(p.x - s.nodes['ferry-wilds'].x) + Math.abs(p.y - s.nodes['ferry-wilds'].y) === 1, 'and home again')
})
