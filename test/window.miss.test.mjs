// A citizen who swings and finds nothing is told so.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const src = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const at = src.indexOf('function citizensMissed(')
const missed = new Function(src.slice(at, src.indexOf('\n}', at) + 2) + '; return citizensMissed')()
const world = (tick, p, mobHp) => ({ tick, players: { me: { hp: 20, action: { type: 'attack', mobId: 'g' }, ...p } }, mobs: { g: { hp: mobHp } } })

test('an arm spent on a beast that was not hurt is a miss', () => {
  assert.deepEqual(missed(world(9, { lastSwing: 7 }, 5), world(10, { lastSwing: 10 }, 5)), [['mob', 'g']])
})

test('a hit, a rest between blows and a meal are not misses', () => {
  const before = world(9, { lastSwing: 7 }, 5)
  assert.deepEqual(missed(before, world(10, { lastSwing: 10 }, 3)), [])
  assert.deepEqual(missed(before, world(10, { lastSwing: 7 }, 5)), [])
  assert.deepEqual(missed(before, world(10, { lastSwing: 10, lastAte: 10 }, 5)), [])
  assert.deepEqual(missed(before, world(10, { lastSwing: 10, hp: 26 }, 5)), [])
})

test('what is in the hands goes with the arms', () => {
  assert.match(src, /dx9, hy = Y \+ 25\.3 \+ dy9/)
  assert.equal([...src.matchAll(/(?<!const )offHand9\(\)/g)].length, 1, 'the off hand is drawn only through the arm it is on')
})
