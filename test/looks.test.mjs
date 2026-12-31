// looks.test.mjs: EVERYTHING THAT CAN BE LOOKED AT HAS WORDS OF ITS OWN.
//
// Seven kinds of landmark had a sentence and the other ninety shared one, so a
// barrel, a grave and a windmill all answered a press with the same line. Read
// from the island itself and from the window's own list of what it draws.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as WG from '../worldgen-expanse7.mjs'
import * as ENG from '../engine.js'

const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const cut = (a, b) => { const i = win.indexOf(a), j = win.indexOf(b, i); assert.ok(i > 0 && j > i, a); return win.slice(i, j) }
const { LANDMARK_LOOK, NODE_LOOK, landmarkSays, LM18 } = new Function(`
  const say1 = (x) => String(x).replace(/-/g, ' ')
  ${cut('const NODE_LOOK = {', 'function workLine(')}
  ${cut('const LANDMARK_LOOK = {', 'function lookAtNode(')}
  ${cut('const LM18 = new Set(', '])')}])
  return { LANDMARK_LOOK, NODE_LOOK, landmarkSays, LM18 }`)()

const _w = console.warn; console.warn = () => {}
const world = WG.buildWorld(WG.makeExpanse7Genesis('looks', 'a'.repeat(64), 0))
console.warn = _w
const stood = Object.values(world.nodes)

test('every landmark on the island, and every one the window draws, has a sentence', () => {
  const kinds = new Set([...LM18, ...stood.filter((n) => n.type === 'landmark' && !n.text).map((n) => n.kind)])
  assert.ok(kinds.size > 80, 'found ' + kinds.size)
  kinds.delete('tally-half')            // it reads out the founder's key instead
  assert.deepEqual([...kinds].filter((k) => !LANDMARK_LOOK[k]).sort(), [])
})

test('so has every other kind of thing standing on it', () => {
  const types = new Set(stood.map((n) => n.type)); types.delete('landmark')
  assert.deepEqual([...types].filter((t) => !NODE_LOOK[t]).sort(), [])
})

test('no two of them share a sentence', () => {
  const seen = new Map()
  for (const [k, v] of Object.entries(LANDMARK_LOOK)) {
    assert.ok(!seen.has(v), k + ' and ' + seen.get(v)); seen.set(v, k)
    assert.ok(/[.!?]$/.test(v) && v.length > 20, k)
  }
  assert.doesNotMatch(win, /has always stood/)
  assert.doesNotMatch(win, /'that is all'/)
})

test('and so has every thing that can be carried', () => {
  const E = ENG.default ?? ENG
  const { USED_FOR, usedFor } = new Function(cut('const USED_FOR = {', '// engine.js SHIELD_DIV') + '; return { USED_FOR, usedFor }')()
  assert.deepEqual([...E.ITEMS].filter((it) => !usedFor(it)).sort(), [])
  assert.deepEqual(Object.keys(USED_FOR).filter((it) => !E.ITEMS.has(it)), [], 'words for a thing that is not in the world')
  const kinds = [...(E.LANDMARK_KINDS.keys?.() ?? Object.keys(E.LANDMARK_KINDS))]
  assert.deepEqual(kinds.filter((k) => k !== 'tally-half' && !LANDMARK_LOOK[k]), [], 'every kind the engine allows')
})

test('a stone with words cut in it says them', () => {
  assert.equal(landmarkSays({ kind: 'standing-stone', text: 'gone west' }), 'gone west')
})
