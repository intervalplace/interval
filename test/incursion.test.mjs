// §6ao: the incursion is one body wearing faces. The things worth pinning are
// that no face is stronger than another, and that it cannot be seated in a town.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import E from '../engine.js'

// Suites live beside engine.js in the repo. In this archive they are in
// test/, so root walks up one. Delete this line when you drop them in.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = fs.readFileSync(path.join(root, 'engine.js'), 'utf8')

const grab = (name) => {
  const i = src.indexOf(`function ${name}(`)
  assert.ok(i !== -1, `engine defines ${name}`)
  let d = 0
  for (let k = src.indexOf('{', i); k < src.length; k++) {
    if (src[k] === '{') d++
    else if (src[k] === '}' && --d === 0) return src.slice(i, k + 1)
  }
  throw new Error(`unbalanced ${name}`)
}
const api = new Function(`${grab('inTown')}
  const TOWN_RADIUS = ${src.match(/const TOWN_RADIUS = (\d+)/)[1]};
  return { inTown, TOWN_RADIUS }`)()

test('every face is the same body', () => {
  // The faces choose DROPS and nothing else. If one ever carried stats, the
  // event would stop being "a thing walks out of the dark" and start being a
  // bestiary a citizen has to learn before deciding whether to answer a call.
  const faces = src.match(/const INCURSION_FACE_DROPS = \{([\s\S]*?)\n\};/)[1]
  for (const bad of ['maxHealth', 'atk', 'def', 'maxHit', 'aggro']) {
    assert.ok(!faces.includes(bad), `a face must not carry ${bad}`)
  }
  const named = [...faces.matchAll(/^\s{2}'?([a-z-]+)'?:/gm)].map((m) => m[1])
  assert.deepEqual(named.sort(),
    ['drownling', 'gargoyle', 'haunt', 'wilds-shade', 'woodwraith'],
    'five faces, one incursion')
})

test('the fallback face is the biome, not a weaker mob', () => {
  const pick = src.match(/CONTEXTUAL[\s\S]*?m\.face = face;/)[0]
  assert.match(pick, /b === 'wilds' \? 'wilds-shade' : 'haunt'/,
    "unclassified country wears the haunt; it is a fallback FACE, not a fallback body")
})

test('an incursion is not seated in a town', () => {
  const state = { nodes: {
    foldvault: { type: 'vault', x: 100, y: 100 },
    tree:     { type: 'tree', x: 300, y: 300 },
  } }
  assert.equal(api.inTown(state, null, 100, 100), true, 'at the counter')
  assert.equal(api.inTown(state, null, 100 + api.TOWN_RADIUS, 100), true, 'at the edge')
  assert.equal(api.inTown(state, null, 100 + api.TOWN_RADIUS + 1, 100), false, 'one tile out')
  assert.equal(api.inTown(state, null, 300, 300), false, 'a tree is not a town')
})

test('the seat is what is tested, not the target', () => {
  // A citizen just outside a town may still be answered. One inside it is
  // simply not seated, and the roll passes with nothing spawned -- which costs
  // that citizen nothing, since an unanswered incursion is already a story.
  const seat = src.match(/for \(const \[dx, dy\] of \[\[1,0\][\s\S]*?seated = true; break;/)[0]
  assert.match(seat, /inTown\(s, _ctx, nx, ny\)/, 'the candidate tile is tested')
  assert.ok(!/inTown\(s, _ctx, t\.x, t\.y\)/.test(seat), 'the target is not')
})

test('one definition of where a town is', () => {
  // §6dc asked this question inline first. Two functions deciding separately
  // would eventually disagree, which is this codebase's recurring fault.
  assert.equal([...src.matchAll(/function inTown\(/g)].length, 1)
  assert.ok(src.includes('const TOWN_RADIUS'), 'the radius is named, not repeated')
})

// Real fights, in the real engine, on empty ground: one citizen, one incursion.
// `does` is what the citizen presses while it stands there.
function meet (seed, { level = 1, weapon = 'iron-sword', armour = {}, does }) {
  const g = E.makeGenesis('inc', String(seed).repeat(64), 0, 160, 48)
  g.events = { oneInPerCitizen: 1, maxAtOnce: 1, lifetimeTicks: 900, leashTiles: 40, hpPerCombat: 3, defPerCombat: 0.4 }
  let s = E.newWorld(g)
  const worldId = E.worldId(s.genesis ?? g), who = E.generateIdentity()
  E.addPlayer(s, who.playerId, 100, 28)
  const p = s.players[who.playerId]
  for (const k in p.skills) p.skills[k] = 0
  if (level > 1) p.skills.prowess = E.XP_TABLE[level]
  if (weapon) p.equipment.weapon = { item: weapon, qty: 1 }
  for (const k in armour) p.equipment[k] = { item: armour[k], qty: 1 }
  for (const id in s.mobs) delete s.mobs[id]
  s.tick = 600
  let id = null, first = null
  for (let i = 0; i < 1500; i++) {
    const me = s.players[who.playerId]
    if (!id) { const e = Object.entries(s.mobs).find(([, m]) => m.type === 'incursion'); if (e) { id = e[0]; first = { ...e[1] } } }
    if (me.deadUntil) return { end: 'died', first, health: 0 }
    if (id && !s.mobs[id]) return { end: s.tick >= first.goneBy ? 'gone' : 'killed', first, health: me.health }
    const send = []
    const press = (o) => send.push(E.signInput({ worldId, playerId: who.playerId, tick: s.tick, ...o }, who.privateKey))
    if (!id) { if (i % 60 === 0) press({ type: 'move', dx: (i / 60) % 2 ? -1 : 1, dy: 0 }) }
    else if (does === 'fight') { if (me.action?.type !== 'attack') press({ type: 'attack', mobId: id }) }
    else if (does === 'run') { if (Math.abs(me.x - first.spawnX) < 70) press({ type: 'move', dx: -1, dy: 0 }) }
    else if (me.action) press({ type: 'stop' })
    s = E.nextState(s, send)
  }
  return { end: 'never', first, health: 0 }
}
const STEEL = { body: 'steel-body', head: 'steel-helm', legs: 'steel-legs' }

test('whoever stands up to it wins, at every level, with no food and no help', () => {
  for (const seed of [1, 2]) {
    for (const who of [{ level: 1 }, { level: 30 }, { level: 60, armour: STEEL }, { level: 99, weapon: 'quick-sword', armour: STEEL }]) {
      const r = meet(seed, { ...who, does: 'fight' })
      assert.equal(r.end, 'killed', `level ${who.level}, seed ${seed}: ${r.end}`)
    }
  }
})

test('whoever carries on as if it were not there dies', () => {
  for (const seed of [1]) {
    for (const who of [{ level: 1 }, { level: 60, armour: STEEL }]) {
      assert.equal(meet(seed, { ...who, does: 'nothing' }).end, 'died', `level ${who.level}, seed ${seed}`)
    }
  }
})

test('whoever runs gets away', () => {
  for (const seed of [1]) {
    const r = meet(seed, { does: 'run' })
    assert.equal(r.end, 'gone', `seed ${seed}: ${r.end}`)
    assert.ok(r.health > 40, `hurt on the way: ${r.health}`)
  }
})

test('Tallyholm sends about one a week, and no more than two at once', async () => {
  const w = fs.readFileSync(path.join(root, 'worldgen-expanse7.mjs'), 'utf8')
  const per = +w.match(/oneInPerCitizen: (\d+)/)[1]
  assert.equal(per, 7 * 90 * 60, 'seven days of a citizen\'s ninety minutes')
  assert.match(w, /maxAtOnce: 2/)
})
