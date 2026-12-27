// The site calls a citizen what the game calls them, never by a piece of key.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as Eng from '../engine.js'
const E = Eng.default ?? Eng
const src = fs.readFileSync(new URL('../serve.mjs', import.meta.url), 'utf8')

test('the standings show a chosen name, or the one the key gives', () => {
  const fn = /function hiscores\(\) \{[\s\S]*?\n\}/.exec(src)[0]
  const a = 'a'.repeat(64), b = 'b'.repeat(64)
  const skills = Object.fromEntries(E.SKILLS.map((s) => [s, 0]))
  const node = { state: { players: { [a]: { name: 'wulfric', skills }, [b]: { skills } } } }
  const rows = new Function('node', 'E', 'lvl', fn + '; return hiscores()')(node, E, E.levelForXp)
  const by = Object.fromEntries(rows.map((r) => [r.playerId, r.name]))
  assert.equal(by[a], 'wulfric')
  assert.equal(by[b], E.givenName(b))
})

test('nothing the node tells the site names a citizen by their key', () => {
  assert.doesNotMatch(src, /name \?\? pid\.slice/)
  assert.equal([...src.matchAll(/name: E\.callName\(|E\.callName\(node\.state\.players/g)].length >= 4, true)
})
