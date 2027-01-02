// THE SANDBOX SETS THE SCENE AND THE ENGINE ANSWERS. Every gambit and every
// spell is readied with one word and then pressed as a citizen would press it,
// so a weapon or a spell added to the world and not reachable here fails here.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import * as WG from '../worldgen-expanse7.mjs'
import { makeNought, FACES, WORK } from '../nought-run.mjs'
const E = createRequire(import.meta.url)('../engine.js')

const quiet = console.log; console.log = () => {}
const g = WG.makeExpanse7Genesis('sandbox', 'a'.repeat(64), 0)
const W = WG.buildWorld(g)
console.log = quiet
delete W._composition
W.tick = 5000
const win = readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const at = win.indexOf('const SPELLBOOK = {')
const BOOK = new Function(win.slice(at, win.indexOf('\n}\n', at) + 3) + 'return SPELLBOOK')()
const SPELLS = Object.entries(BOOK).flatMap(([book, l]) => l.map((sp) => ({ ...sp, book })))
const GAMBITS = Object.keys(E.WEAPONS).filter((w) => E.WEAPONS[w].gambit)

function sit (sandbox = true) {
  const state = structuredClone(W), key = E.generateIdentity(), sp = E.spawnOf(g), heard = []
  E.addPlayer(state, key.playerId, sp.x, sp.y)
  const n = makeNought({ E, state, key, sandbox, post: (m) => heard.push(m) })
  const say = (op, m = {}) => n.set({ t: 'sandbox', op, ...m })
  const good = (what) => {
    // levels past a ceiling are what the sandbox is for, so they are put back
    // under it before the engine is asked about everything else
    const s = { ...n.state, players: {} }
    for (const [id, p] of Object.entries(n.state.players)) {
      s.players[id] = { ...p, skills: { ...p.skills } }
      for (const k of E.SKILLS) s.players[id].skills[k] = Math.min(p.skills[k], E.xpCeiling(p, k))
    }
    assert.equal(E.validateState(s) ?? null, null, what + ' leaves a world the engine will have')
    assert.deepEqual(heard.filter((m) => m.t === 'err'), [], what)
  }
  return { n, say, good, heard, key, me: () => n.state.players[n.me], mate: () => n.state.players[n.mate] }
}
const newest = (s, kind) => Object.keys(s.n.state[kind]).filter((k) => kind === 'ground' ? /-s\d+$/.test(k) : k.startsWith('5a5a')).at(-1)

test('outside the sandbox there is no hand at all', () => {
  const s = sit(false), was = s.n.state
  s.say('level', { skill: 'all', lvl: 100 })
  assert.equal(s.n.state, was)
})

for (const weapon of GAMBITS) for (const on of ['dummy', 'goblin', 'mate'])
  test(`the ${weapon} gambit is ready to press on ${on}`, () => {
    const s = sit(); s.say('gambit', { weapon, on }); s.good('readying it')
    const target = on === 'mate' ? s.n.mate : newest(s, 'mobs')
    s.n.deed({ type: 'gambit', targetId: target })
    const tick = s.n.state.tick; s.n.tick(); s.good('throwing it')
    assert.ok(s.me().lastSwing >= tick, 'the arm was spent')
  })

for (const weapon of GAMBITS) test(`the companion throws the ${weapon} gambit at you`, () => {
  const s = sit(); s.say('gambit', { weapon, who: 'mate' }); s.good('readying it')
  const tick = s.n.state.tick; s.n.tick(); s.good('throwing it')
  assert.ok(s.mate().lastSwing >= tick, 'the arm was spent')
})

const cast = (sp, target, me) => sp.on === 'self' ? { type: 'cast', spell: sp.v }
  : sp.on === 'pile' ? { type: sp.v, groundId: target }
  : sp.on === 'item' ? { type: 'transmute', slot: me.inventory.findIndex((x) => x?.item === 'iron-sword') }
  : sp.v === 'still' || sp.v === 'mendp' ? { type: sp.v, target } : { type: sp.v, targetId: target }

for (const sp of SPELLS) {
  const ons = sp.on === 'any' ? (sp.v === 'still' ? ['mate', 'goblin'] : ['dummy', 'goblin', 'mate']) : ['dummy']
  for (const on of ons) test(`${sp.v} is ready to cast on ${on}`, () => {
    const s = sit(); s.say('spell', { sp, on }); s.good('readying it')
    const target = sp.on === 'pile' ? newest(s, 'ground') : sp.on === 'citizen' || on === 'mate' ? s.n.mate : newest(s, 'mobs')
    const f = cast(sp, target, s.me())
    const input = E.signInput({ worldId: E.worldId(g), playerId: s.n.me, tick: s.n.state.tick, ...f }, s.key.privateKey)
    assert.ok(E._phase2Testing.validInput(s.n.state, input), 'the engine takes it')
    s.n.deed(f); s.n.tick(); s.good('casting it')
  })
  test(`the companion casts ${sp.v}`, () => {
    const s = sit(); s.say('spell', { sp, who: 'mate' }); s.good('readying it')
    const pack = E.countItem(s.mate().inventory, 'sigil') + E.countItem(s.mate().inventory, 'iron-sword')
    s.n.tick(); s.good('casting it')
    assert.ok(E.countItem(s.mate().inventory, 'sigil') + E.countItem(s.mate().inventory, 'iron-sword') < pack, 'it was spent on')
  })
}

test('levels asked for stay, past the ceiling of a craft not sworn to', () => {
  const s = sit(); s.say('level', { skill: 'all', lvl: 100 }); s.good('raising them')
  for (let i = 0; i < 5; i++) s.n.tick()
  for (const k of E.SKILLS) assert.equal(E.levelForXp(s.me().skills[k]), 100, k)
  s.say('level', { skill: 'woodcraft', lvl: 1 }); s.n.tick()
  assert.equal(s.me().skills.woodcraft, 0, 'and a level put down stays down')
  s.say('level', { skill: 'woodcraft', edge: true })
  assert.equal(s.me().skills.woodcraft, E.XP_TABLE[2] - 1)
})

test('every calling, every beast and every place', () => {
  const s = sit()
  for (const to of Object.keys(E.SWORN)) { s.say('calling', { to }); s.good(to); s.n.tick(); assert.equal(s.me().calling, to) }
  s.say('calling', { to: null }); s.good('no calling'); assert.equal(s.me().calling, undefined)
  for (const type of Object.keys(E.MOB_STATS)) {
    s.say('beast', { type }); s.good(type)
    assert.equal(s.n.state.mobs[newest(s, 'mobs')].type, type); s.n.tick(); s.good(type); s.say('clear')
  }
  assert.equal(newest(s, 'mobs'), undefined, 'cleared away')
  for (const type of new Set(Object.values(s.n.state.nodes).map((n) => n.type))) { s.say('kind', { type }); s.good(type) }
  s.say('wilds'); assert.ok(E.inWilds(g, s.me().x, s.me().y))
  s.say('go', { x: 359, y: 125 }); s.good('Millbrook')
})

test('each of the five incursions stands up as the world would have sent it', () => {
  const eng = readFileSync(new URL('../engine.js', import.meta.url), 'utf8')
  const drops = eng.match(/const INCURSION_FACE_DROPS = \{([\s\S]*?)\n\};/)[1]
  assert.deepEqual([...drops.matchAll(/^\s{2}'?([a-z-]+)'?:/gm)].map((m) => m[1]).sort(), [...FACES].sort())
  for (const lvl of [1, 70]) {
    // one the engine itself sends, in a world where one always comes
    const w = sit(); w.say('wilds'); w.say('level', { skill: 'prowess', lvl })
    w.n.state.genesis.events.oneInPerCitizen = 1; w.n.tick()
    const own = Object.entries(w.n.state.mobs).find(([id]) => id.startsWith('incursion-'))?.[1]
    assert.ok(own, 'one came')
    for (const face of FACES) {
      const s = sit(); s.say('wilds'); s.say('level', { skill: 'prowess', lvl }); s.say('beast', { type: face }); s.good(face)
      const m = s.n.state.mobs[newest(s, 'mobs')]
      for (const k of ['type', 'maxHealth', 'def', 'leash']) assert.equal(m[k], own[k], face + ' ' + k)
      assert.equal(m.goneBy - s.n.state.tick, own.goneBy - w.n.state.tick, 'and stays as long')
      assert.equal(m.face, face); assert.equal(m.mad, s.n.me); assert.equal(own.mad, w.n.me)
      const hp = s.me().health
      s.say('flag', { name: 'deathless', on: false })
      for (let i = 0; i < 40 && s.me()?.health >= hp; i++) s.n.tick()
      assert.ok(s.me().health < hp, face + ' strikes'); s.good(face)
    }
  }
})

test('dying is off until it is turned on, and nothing need be waited for', () => {
  const s = sit()
  s.say('flag', { name: 'restless', on: true })
  s.say('gambit', { weapon: 'quick-dagger' })
  for (let i = 0; i < 3; i++) {
    s.n.deed({ type: 'gambit', targetId: newest(s, 'mobs') })
    const t = s.n.state.tick; s.n.tick(); assert.ok(s.me().lastSwing >= t, 'again at once')
  }
  const beset = () => { for (let i = 0; i < 5; i++) s.say('beast', { type: 'dragon', d: 2 }) }
  s.say('wilds'); beset()
  for (let i = 0; i < 120; i++) { s.n.tick(); assert.ok(s.me().health > 0) }
  s.good('a long fight')
  assert.ok(s.heard.some((m) => m.t === 'said' && /killed you/.test(m.text)), 'and it is said')
  s.say('flag', { name: 'deathless', on: false }); beset()
  let died = false
  for (let i = 0; i < 120 && !died; i++) { s.n.tick(); died = s.me().deaths > 0 || s.me().health <= 0 }
  assert.ok(died, 'and with dying on it kills')
})

test('the clock moves on, the companion trades and goes away, the pack takes what is given', () => {
  const s = sit(), t = s.n.state.tick
  s.say('time', { n: 3600 }); s.n.tick(); s.good('an hour'); assert.equal(s.n.state.tick, t + 3601)
  s.say('mate', { what: 'come' }); s.good('the companion')
  s.n.deed({ type: 'trade', with: s.n.mate, slots: [], gold: 0 }); s.n.tick(); s.n.tick(); s.n.tick()
  assert.equal(s.mate().trade?.with, s.n.me)
  const gold = s.me().gold
  s.n.deed({ type: 'settle', items: s.mate().trade.items, gold: s.mate().trade.gold }); for (let i = 0; i < 4; i++) s.n.tick()
  s.good('a trade'); assert.equal(s.me().gold, gold + 100)
  s.say('mate', { what: 'strike' }); s.n.tick(); s.good('struck')
  s.say('mate', { what: 'away' }); s.good('gone'); assert.equal(s.mate(), undefined)
  s.say('give', { item: 'logs', qty: 5 }); s.good('logs'); assert.equal(E.countItem(s.me().inventory, 'logs'), 5)
  s.say('give', { item: 'arrows', qty: 100 }); s.good('arrows'); assert.equal(E.countItem(s.me().inventory, 'arrows'), 100)
  for (const op of ['empty', 'strip', 'hurt', 'heal']) { s.say(op); s.good(op) }
  s.say('gold', { n: 1e6 }); s.say('walked', { countries: ['moor', 'fens'] }); s.good('gold and roads')
})

test('the companion goes on moving while they are shot at, and stops when told', () => {
  for (const what of ['pace', 'run']) {
    const s = sit(); s.say('mate', { what }); s.good(what)
    assert.ok(E.inWilds(g, s.me().x, s.me().y), 'where one citizen may strike another')
    s.say('gambit', { weapon: 'horn-bow', on: 'mate' }); s.good('a bow in hand')
    let steps = 0, shots = 0
    for (let i = 0; i < 60; i++) {
      const was = s.mate(), tick = s.n.state.tick
      if (i % 5 === 0) s.n.deed({ type: 'attackp', targetId: s.n.mate })
      s.n.tick()
      if (s.mate().x !== was.x || s.mate().y !== was.y) steps++
      if (s.me().lastSwing >= tick) shots++
      assert.ok(s.mate().health > 0 && E.inWilds(g, s.mate().x, s.mate().y))
    }
    s.good('shot at ' + what)
    assert.ok(steps > 30, what + ' took ' + steps + ' steps')
    assert.ok(shots > (what === 'pace' ? 3 : 0), what + ' was shot at ' + shots + ' times')
    s.say('mate', { what: 'stop' }); s.n.tick()
    const { x, y } = s.mate(); for (let i = 0; i < 5; i++) s.n.tick()
    assert.deepEqual([s.mate().x, s.mate().y], [x, y], 'stopped')
  }
})

const duelling = (s, mine, o, drive, most = 400) => {
  if (mine) s.n.kit({ wear: { weapon: { item: mine, qty: 1 }, body: { item: 'steel-plate', qty: 1 } } })
  s.say('duel', o); s.good('standing ready')
  let t = 0
  for (; t < most && !s.heard.some((m) => m.t === 'duel'); t++) { drive?.(s, t); s.n.tick() }
  s.good('the duel'); return s.heard.find((m) => m.t === 'duel')
}
const apart = (s) => Math.max(Math.abs(s.me().x - s.mate().x), Math.abs(s.me().y - s.mate().y))
const rush = (s) => {
  const a = s.me(), b = s.mate()
  if (apart(s) > 1) s.n.deed({ type: 'move', dx: Math.sign(b.x - a.x), dy: Math.sign(b.y - a.y) })
  else if (a.action?.targetId !== s.n.mate) s.n.deed({ type: 'attackp', targetId: s.n.mate })
}

test('a duel is begun by the player and fought to a finish', () => {
  const s = sit(); s.say('level', { skill: 'all', lvl: 100 })
  s.n.kit({ wear: { weapon: { item: 'quick-sword', qty: 1 }, body: { item: 'steel-plate', qty: 1 } } })
  s.say('duel', { weapon: 'horn-bow', apart: 7 }); s.good('ready'); assert.equal(apart(s), 7)
  assert.equal(s.mate().equipment.body.item, 'steel-plate', 'dressed alike')
  const { x, y } = s.mate(), hp = s.me().health
  for (let i = 0; i < 12; i++) s.n.tick()
  assert.deepEqual([s.mate().x, s.mate().y, s.me().health], [x, y, hp], 'nothing until you do')
  let m; for (let i = 0; i < 400 && !(m = s.heard.find((q) => q.t === 'duel')); i++) { rush(s); s.n.tick() }
  s.good('fought'); assert.ok(m && m.took > 5); assert.ok(m.left > 0 || m.won === 'both')
  assert.equal(s.me().health, E.maxHealth(s.me())); assert.equal(s.mate().health, E.maxHealth(s.mate()))
  assert.equal(s.me().equipment.weapon.item, 'quick-sword', 'and nobody has lost anything')
  const at = s.mate(); for (let i = 0; i < 5; i++) s.n.tick()
  assert.equal(s.me().health, E.maxHealth(s.me()), 'and it is over'); assert.equal(s.mate().x, at.x)
})

test('whoever walks in comes, whoever stands stays, and whoever backs away goes', () => {
  const s = sit(); s.say('level', { skill: 'all', lvl: 1 })
  const stand = (q, t) => { if (!t) q.n.deed({ type: 'stop' }) }
  let m = duelling(s, 'iron-sword', { weapon: 'quick-sword', how: 'close', apart: 9 }, stand)
  assert.equal(m?.won, 'mate', 'they came, and dying being off is no help here')
  assert.equal(s.me().equipment.weapon.item, 'iron-sword')
  const z = sit(); z.say('level', { skill: 'all', lvl: 1 })
  m = duelling(z, 'quick-sword', { weapon: 'horn-bow', how: 'stand', apart: 5 }, rush)
  assert.equal(m?.won, 'mate'); assert.equal(z.me().equipment.weapon?.item, 'quick-sword', 'and whoever struck first keeps theirs too')
  assert.equal(z.me().equipment.body?.item, 'steel-plate')
  const b = sit(), was = []
  duelling(b, 'iron-sword', { weapon: 'horn-bow', how: 'stand', apart: 5, lvl: 1 }, (q, t) => { stand(q, t); was.push(q.mate().x + ',' + q.mate().y) }, 30)
  assert.equal(new Set(was).size, 1, 'never moved')
  const c = sit(), at = new Set()
  duelling(c, 'iron-sword', { weapon: 'horn-bow', how: 'away', apart: 3 }, (q) => { rush(q); at.add(q.mate().x + ',' + q.mate().y) }, 40)
  assert.ok(at.size > 6, 'kept moving: ' + at.size)
  c.say('undo'); const h = c.me().health; for (let i = 0; i < 6; i++) c.n.tick()
  assert.ok(c.me().health >= h, 'called off')
})

test('the companion can duel with every weapon and with the barrow book', () => {
  const s = sit()
  for (const weapon of [...Object.keys(E.WEAPONS), null]) for (const how of ['close', 'away']) {
    s.heard.length = 0; s.say('level', { skill: 'all', lvl: 50 })
    const o = weapon ? { weapon, how } : { spells: true, how }
    let low = 1e9
    const m = duelling(s, 'iron-sword', { ...o, apart: 5 }, (q, t) => { if (!t) q.n.deed({ type: 'stop' }); low = Math.min(low, q.me().health) }, 60)
    assert.ok(m || low < E.maxHealth(s.me()), (weapon ?? 'the barrow book') + ' never struck, ' + how)
  }
})

test('the skill guide has a word for everything the engine opens, at the level it opens', () => {
  const cut = (a, b) => { const i = win.indexOf(a); assert.ok(i > 0, a); return win.slice(i, win.indexOf(b, i) + b.length) }
  const rows = new Function('say1', cut('const SKILL_UNLOCKS = ', '\n}\n') + cut('const GUIDE_WORD = {', '\n}\n')
    + cut('const GUIDE_MORE = {', '\n}\n') + cut('function guideRows(', '\n}\n') + 'return guideRows')((w) => w.replace(/-/g, ' '))
  const src = readFileSync(new URL('../engine.js', import.meta.url), 'utf8')
  const said = (k) => Number(new RegExp('\\b' + k + ' = (\\d+)').exec(src)[1])
  for (const skill of E.SKILLS) {
    const l = rows(skill)
    assert.ok(l.length, skill + ' opens nothing')
    assert.deepEqual(l.filter((r) => r.kind === 'other').map((r) => r.name), [], skill)
  }
  const at = (skill, name) => rows(skill).find((r) => r.name === name)?.lvl
  assert.equal(at('hearthcraft', 'plant a grove'), E.GROVE_PLANT_LEVEL)
  assert.equal(at('sorcery', 'mend another'), said('MENDP_REQ'))
  assert.equal(at('wayfaring', 'charter'), said('CHARTER_LEVEL'))
})

test('a level is seen on whoever gained it', () => {
  const i = win.indexOf('function levelSeen ('), fn = win.slice(i, win.indexOf('\n}\n', i) + 3)
  const rose = {}, loud = []
  const seen = new Function('rose', 'loud', 'XP_TO_LVL', `const curState = { players: { me: { x: 0, y: 0 } } }, myId = 'me',
    SFX = {}, heard = (k) => loud.push(k); ${fn}; return levelSeen`)(rose, loud, E.levelOf ?? ((x) => E.XP_TABLE.findLastIndex((v) => v <= x)))
  const xp = (n) => ({ skills: { woodcraft: n } }), at = { x: 7, y: 0 }
  seen('them', xp(E.XP_TABLE[9]), { ...at, ...xp(E.XP_TABLE[9] + 1) })
  assert.deepEqual(rose, {}, 'a little experience is not a level')
  seen('them', xp(E.XP_TABLE[9]), { ...at, ...xp(E.XP_TABLE[10]) })
  assert.equal(rose.them.skill, 'woodcraft'); assert.ok(loud[0] > 0 && loud[0] < 0.6, 'fainter from further off')
  seen('me', xp(E.XP_TABLE[9]), { ...at, ...xp(E.XP_TABLE[10]) })
  assert.equal(rose.me.skill, 'woodcraft'); assert.equal(loud.length, 1, 'your own is played with the banner')
})

// EVERY OTHER DEED. The scene is set with one word, and the deed is then sent
// as a press sends it: the engine must take it, and the world must move.
const slot = (s, item) => s.me().inventory.findIndex((x) => x?.item === item)
const nodeBy = (s, type, right = () => true) => Object.entries(s.n.state.nodes)
  .find(([, n]) => n.type === type && Math.abs(n.x - s.me().x) + Math.abs(n.y - s.me().y) <= 1 && right(n))?.[0]
const put = (item, type = 'deposit') => (s) => ({ type, slot: slot(s, item) })
const on = (type, node, more = {}) => (s) => ({ type, nodeId: nodeBy(s, node), ...more })
const DEEDS = {
  sigil: [() => ({ type: 'invoke' })], stamp: [put('quick-stone', 'stamp')], turn: [() => ({ type: 'turn' })],
  stoke: [(s) => ({ type: 'stoke', nodeId: nodeBy(s, 'furnace'), slot: slot(s, 'coal') })],
  saw: [() => ({ type: 'saw' })],
  fletch: [['logs', 'bow'], ['logs', 'staff'], ['logs', 'torch'], ['logs', 'rod'], ['oak-logs', 'oak-rod'], ['ironbark', 'ironbark-rod'], ['heartwood', 'heartwood-rod'],
    ['heartwood', 'heartwood-bow'], ['heartwood', 'heartwood-staff'], ['logs', 'wand']].map(([i, make]) => (s) => ({ type: 'fletch', slot: slot(s, i), make })),
  arrows: [(s) => ({ type: 'fletch', slot: slot(s, 'bones'), make: 'arrows' }), (s) => ({ type: 'fletch', slot: slot(s, 'arrows'), make: 'fire-arrows' })],
  nock: [put('fire-arrows', 'nock')],
  light: ['logs', 'oak-logs', 'ironbark', 'heartwood'].map((i) => put(i, 'light')), kindle: [() => ({ type: 'kindle' })],
  watch: [(s) => ({ type: 'stoke', nodeId: nodeBy(s, 'watchfire'), slot: slot(s, 'logs') }), put('raw-fish', 'cook')],
  char: [on('char', 'watchfire')],
  cook: ['raw-fish', 'eel', 'deep-fish', 'flour'].map((i) => put(i, 'cook')), hearth: ['raw-fish', 'eel', 'deep-fish', 'flour'].map((i) => put(i, 'cook')),
  salt: ['raw-fish', 'eel', 'deep-fish'].map((i) => put(i, 'cook')),
  grind: [put('grain', 'grind')], pot: [() => ({ type: 'build_brewpot' })],
  brew: ['grain', 'raw-fish', 'deep-fish', 'saltpetre'].map((i) => (s) => ({ type: 'brew', nodeId: nodeBy(s, 'brewpot'), slot: slot(s, i) })).concat(on('dismantle', 'brewpot')),
  collect: [on('collect', 'brewpot')], smoke: [(s) => ({ type: 'brew', nodeId: nodeBy(s, 'smokerack'), slot: slot(s, 'eel') })], smoked: [on('collect', 'smokerack')],
  sow: [put('seeds', 'plant')], reap: [on('harvest', 'plot')], sapling: [on('sapling', 'grove-plot')],
  setbuck: [() => ({ type: 'setbuck' })], lift: [on('lift', 'eel-buck')],
  bury: [put('bones', 'bury'), put('dragon-bones', 'bury')], offer: [put('gold-bar', 'offer')],
  hoard: [(s) => { const nodeId = nodeBy(s, 'hoard'); return { type: 'rifle', nodeId, item: Object.keys(s.n.state.nodes[nodeId].shelf)[0] } }],
  grave: [(s) => ({ type: 'grave', nodeId: nodeBy(s, 'landmark'), target: s.n.mate })],
  vault: [put('logs'), () => ({ type: 'deposit_all' })],
  raise: [() => ({ type: 'raise_market' })],
  market: [(s) => ({ type: 'stock_market', slot: slot(s, 'logs') }), () => ({ type: 'price_market', ask: 9 }), () => ({ type: 'take_market' })],
  theirs: [(s) => ({ type: 'buy', item: 'logs', from: nodeBy(s, 'market'), most: 5 })],
  consign: [(s) => ({ type: 'consign', slots: [slot(s, 'logs')] })], deliver: [() => ({ type: 'deliver', slot: 0 })],
  cart: [on('unload', 'cart')], trade: [(s) => ({ type: 'trade', with: s.n.mate, slots: [slot(s, 'logs')], gold: 0 })],
  ferry: [() => ({ type: 'sail' })], toll: [() => ({ type: 'pay' })], charter: [put('chart', 'charter')],
  survey: [() => ({ type: 'survey' })],
  found: [(s) => ({ type: 'found', x: s.me().x, y: s.me().y })], lay: [on('lay', 'spanwork', { n: 5 })],
  well: [() => ({ type: 'drink' })], spring: [() => ({ type: 'drink' })], bell: [on('haul', 'bellwork')],
  dedicate: [on('dedicate', 'dedication', { pay: 1e6 })], glass: [() => ({ type: 'set_look', look: 7 })],
  midwinter: [on('keepsake', 'midwinter-fire')], horn: [() => ({ type: 'sound' })], talk: [on('talk', 'keeper')],
  swear: [() => ({ type: 'swear', calling: 'smith', attester: '' })], teach: [(s) => ({ type: 'teach', to: s.n.mate })],
}
const COUNTRIES = [...new Set(Object.values(W.nodes).map((n) => E.countryOf?.(g, n.x, n.y)).filter(Boolean))]
const works = (key, make, first) => test(`the sandbox sets up: ${key.recipe ?? key.k}`, () => {
  for (const f of make) {
    const s = sit(); first?.(s)
    s.say('work', { ...key, sites: E.TERRAINS[g.worldGenerator].spanSites(g), countries: COUNTRIES.length ? COUNTRIES : ['a', 'b', 'c', 'd', 'e'] }); s.good('setting it')
    if (key.k === 'survey') { const m = s.n.state.markers.slice().sort((a, b) => Math.hypot(a.x - s.me().x, a.y - s.me().y) - Math.hypot(b.x - s.me().x, b.y - s.me().y))[0]; s.say('go', m) }
    const deed = f(s), was = JSON.stringify(s.n.state)
    const input = E.signInput({ worldId: E.worldId(g), playerId: s.n.me, tick: s.n.state.tick, ...deed }, s.key.privateKey)
    assert.ok(E._phase2Testing.validInput(s.n.state, input), 'the engine takes ' + JSON.stringify(deed) + ' after: ' + s.heard.map((m) => m.text).filter(Boolean).at(-1))
    s.n.deed(deed); s.n.tick(); s.good('doing it')
    assert.ok(JSON.stringify(s.n.state) !== was)
  }
})
for (const w of WORK) works({ k: w.k }, w.recipe ? [() => ({ type: 'smelt', recipe: w.recipe })]
  : w.head === 'Gather' ? [on('gather', w.go)]
  : w.kind && w.go === 'stall' ? [() => ({ type: 'buy', item: Object.keys(E.STALL_SELLS[w.kind])[0], from: '', most: 1e4 })] : DEEDS[w.k] ?? [], w.k === 'survey' ? (s) => { for (let i = 0; i < 3; i++) s.n.tick() } : undefined)
for (const recipe of Object.keys(E.RECIPES)) if (!E.SMELTED.has(recipe) && recipe !== 'quick-grit') works({ k: 'smith', recipe }, [() => ({ type: 'smith', recipe })])

test('the practice island is told where the water is, or no buck could be set on it', () => {
  const at = E.TERRAINS[g.worldGenerator], had = at.water
  try {
    at.water = undefined
    const s = sit(), { x, y } = s.me()
    assert.ok(!E.isWaterAt(s.n.state, x + 1, y))
    const tiles = new Uint8Array(g.worldW * g.worldH); tiles[y * g.worldW + x + 1] = 1
    s.n.wet(tiles)
    assert.ok(E.isWaterAt(s.n.state, x + 1, y)); assert.ok(!E.isWaterAt(s.n.state, x, y))
  } finally { at.water = had }
  // and the window tells it, whichever of the two is ready last
  assert.equal(win.match(/^\s+noughtWet\(\)$/gm)?.length, 2)
})

test('no beast dies as one stiff piece unless it is one, and each way down is drawn', () => {
  const from = win.indexOf('const FALL_OF = {'), falls = new Function(win.slice(from, win.indexOf('\n}\n', from) + 3) + 'return FALL_OF')()
  for (const k of Object.keys(falls)) assert.ok(E.MOB_STATS[k] || k === 'dummy' || k === 'butt', k)
  const body = win.slice(win.indexOf('function layFallen('), win.indexOf('function drawCitizen('))
  // or the beast's own drawing bends it, and then that has to read how far down it is
  const itself = new Set(win.match(/FALLS_ITSELF = new Set\(\[(.*?)\]/)[1].match(/\w+/g)), dragon = win.slice(win.indexOf("m.type === 'dragon'"))
  assert.match(dragon.slice(0, 9000), /\bdown\b/)
  for (const how of new Set(Object.values(falls))) assert.ok(how === 'gone' || itself.has(how) || body.includes(`kind === '${how}'`), how)
  // a citizen's two ways end flat and come to rest
  const a = win.indexOf('const FALL_POSE = ['), pose = new Function(win.slice(a, win.indexOf('\n]\n', a) + 3) + 'return FALL_POSE')()
  for (const way of pose) {
    assert.ok(Math.abs(Math.abs(way.tilt.at(-1)[1]) - Math.PI / 2) < 0.1)
    for (const row of Object.values(way)) if (Array.isArray(row)) {
      assert.ok(row.every((r, i) => !i || r[0] > row[i - 1][0])); assert.ok(row.at(-1)[0] <= 2)
    }
  }
})

test('no work is left out: every seam, every smelting, every stall, and every verb', () => {
  for (const w of WORK) if (!w.recipe && w.head !== 'Gather' && w.go !== 'stall') assert.ok(DEEDS[w.k], w.k + ' is tried')
  const here = new Set(Object.values(W.nodes).map((n) => n.type))
  const seams = new Set(WORK.filter((w) => w.head === 'Gather').map((w) => w.go))
  for (const k of Object.keys(E.NODE_YIELD)) if (here.has(k)) assert.ok(seams.has(k), 'a ' + k + ' to work')
  for (const r of E.SMELTED) assert.ok(WORK.some((w) => w.recipe === r), r)
  for (const k of new Set(Object.values(W.nodes).filter((n) => n.type === 'stall').map((n) => n.kind))) assert.ok(WORK.some((w) => w.go === 'stall' && w.kind === k), k)
  const src = readFileSync(new URL('../engine.js', import.meta.url), 'utf8'), from = src.indexOf('const INPUT_SCHEMAS = {')
  const SHAPES = src.slice(from, src.indexOf('\n};', from))
  const pages = new Set([...'move walk gather harvest attack attackp gambit smith smelt wield unwield release drop pickup eat cast mendp still rot taking waking withering transmute unmake seal trade settle untrade follow unfollow befriend unfriend buy withdraw part stop chat say halt'.split(' '),
    // refused always, sworn from the character page, or the other half of one above
    // or sent by a node rather than by a hand
    'restore', 'archive', 'attend', 'spawn', 'claim_name',
    'recall', 'read_chart', 'stint', 'dismantle_market', 'deposit_all'])
  const tried = new Set(Object.values(DEEDS).flat().map((f) => { try { return f({ me: () => ({ inventory: [], x: 0, y: 0 }), n: { state: { nodes: {} } } }).type } catch { return 'rifle' } }))
  assert.ok(SHAPES.length > 1000)
  const left = [...SHAPES.matchAll(/^  ([a-z_]+): \{|(?<=\}, )([a-z_]+): \{/gm)].map((m) => m[1] ?? m[2]).filter((v) => !pages.has(v) && !tried.has(v))
  assert.deepEqual(left, [])
})

test('the rock is called what it gives', () => assert.doesNotMatch(win, /magic[ -]stone/i))
