// THE SANDBOX SETS THE SCENE AND THE ENGINE ANSWERS. Every gambit and every
// spell is readied with one word and then pressed as a citizen would press it,
// so a weapon or a spell added to the world and not reachable here fails here.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import * as WG from '../worldgen-expanse7.mjs'
import { makeNought, FACES } from '../nought-run.mjs'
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
