// A citizen turning round is a body turning, and not a card being flipped.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const src = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const turnSrc = src.slice(src.indexOf('const TURN_MS'), src.indexOf('// AND SO DOES CHANGING WHAT YOU ARE DOING'))
const fresh = () => new Function(turnSrc + '; return turnOf')()

test('a turn runs from one side to the other and is never nought', () => {
  const turnOf = fresh()
  assert.equal(turnOf('a', 1, 0), 1)
  let last = 1
  for (let now = 1000; now <= 1200; now += 5) {
    const f = turnOf('a', -1, now)
    assert.ok(f <= last + 0.13 && Math.abs(f) >= 0.05, `${now}: ${f} after ${last}`)
    last = f
  }
  assert.equal(last, -1)
})

test('turning back half way goes from where they had got to', () => {
  const turnOf = fresh()
  turnOf('a', 1, 0); turnOf('a', -1, 1000)
  const mid = turnOf('a', -1, 1050)
  assert.ok(Math.abs(turnOf('a', 1, 1050) - mid) < 0.13)
})

test('no part of a citizen jumps from one side to the other', () => {
  const at = src.indexOf('function drawCitizen(')
  const body = src.slice(at, src.indexOf('\nfunction ', at + 10))
  const picked = body.split('\n').filter((l) => /\b[A-Z]?F > 0 \?/.test(l) && !/const b9 =|GF =/.test(l))
  assert.deepEqual(picked, [])
  assert.doesNotMatch(src, /cx\.scale\(tn\.k/)
})
