// Somebody walking keeps their pace, whoever is watching.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const src = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const cut = (from, to) => { const a = src.indexOf(from), b = src.indexOf(to, a); assert.ok(a > 0 && b > a, from); return src.slice(a, b) }
const make = () => new Function("const myId = 'me', intent = null, lerp = (a, b, t) => a + (b - a) * t; "
  + cut('const teleported =', '// TURNING ROUND TAKES') + '; return { layGlide, lerpPos }')()
// one stranger, a tile at a time, and the action the world shows them with
const walk = (steps) => {
  const w = make(), states = steps.map(([x, y, action]) => ({ players: { them: { x, y, action } }, mobs: {} }))
  return states.slice(1).map((s, i) => {
    w.layGlide(states[i], s)
    return [0, .25, .5, .75, .99].map((t) => w.lerpPos(states[i].players.them, s.players.them, t).v)
  })
}
const on = (dx) => ({ type: 'walk', dx, dy: 0, remaining: 2 })

test('a stranger whose stretch has run out does not brake at the corner', () => {
  // the last step of a stretch carries no walk: the next stretch is not told yet
  const v = walk([[0, 0], [1, 0, on(1)], [2, 0, null], [2, 1, null], [2, 2, null]])
  assert.ok(Math.min(...v[1]) > 0.9, 'into the corner: ' + v[1])
  assert.ok(Math.min(...v[2]) > 0.4, 'round it: ' + v[2])
  assert.ok(Math.min(...v[3]) > 0.9, 'and away: ' + v[3])
})

test('a single step settles, and so does one who stops to do something', () => {
  assert.ok(walk([[0, 0], [1, 0, null]])[0].at(-1) < 0.1)
  assert.ok(walk([[0, 0], [1, 0, on(1)], [2, 0, { type: 'gather' }]])[1].at(-1) < 0.1)
})
