// Whatever a citizen does is seen on them, by whoever is watching.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const src = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const cut = (from, to) => { const a = src.indexOf(from), b = src.indexOf(to, a); assert.ok(a > 0 && b > a, from); return src.slice(a, b) }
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
