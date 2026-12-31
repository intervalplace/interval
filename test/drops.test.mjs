// WHAT A BEAST CARRIED IS COUNTED AND THE COUNT IS UNEVEN (SPEC 60g-ii). The
// rate is the promised one, a wait is between half and one and a half of the
// even one, and nothing about the moment of the kill decides it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createHash } from 'node:crypto'
import E from '../engine.js'

const src = fs.readFileSync(new URL('../engine.js', import.meta.url), 'utf8')
const who = (i) => createHash('sha256').update('citizen' + i).digest('hex')
const falls = (pid, q, n, tally = 'troll:3', seed = 'seed') => {
  const at = []
  for (let k = 1; k <= n; k++) if (E.dropDue(seed, pid, tally, k, q)) at.push(k)
  return at
}
const rates = [...new Set([...src.matchAll(/\bitem: '[^']+',\s+chance: (\w+)/g)]
  .map((m) => /^\d/.test(m[1]) ? +m[1] : +src.match(new RegExp('const ' + m[1] + ' = (\\d+)'))[1]))]

test('every rate the world drops at is one the rule can keep', () => {
  assert.ok(rates.length > 10)
  for (const q of rates) assert.ok(Number.isInteger(q) && q > 0 && q <= E.DROP_DEN / 2, 'rate ' + q)
})

test('the rate is kept, and a wait is between half and one and a half of the even one', () => {
  for (const q of rates.filter((q) => q >= 60)) for (let i = 0; i < 6; i++) {
    const even = E.DROP_DEN / q, n = Math.ceil(even * 60), at = falls(who(i), q, n)
    assert.ok(Math.abs(at.length - n / even) <= 1.5, q + ': ' + at.length + ' in ' + n)
    for (let k = 0; k < at.length; k++) {
      const wait = at[k] - (at[k - 1] ?? 0)
      assert.ok(wait > even / 2 - 1 && wait < even * 1.5 + 1, q + ' waited ' + wait)
    }
  }
})

test('it is uneven, and each citizen, beast and founding has its own', () => {
  const at = falls(who(1), 655, 3000), waits = new Set(at.map((k, i) => k - (at[i - 1] ?? 0)))
  assert.ok(waits.size > at.length / 2, 'the waits differ')
  for (const other of [falls(who(2), 655, 3000), falls(who(1), 655, 3000, 'wolf:1'), falls(who(1), 655, 3000, 'troll:3', 'other')])
    assert.notDeepEqual(at, other)
  // and first waits are spread over the whole range between them
  const first = Array.from({ length: 400 }, (_, i) => falls(who(i), 655, 151)[0])
  assert.ok(Math.min(...first) < 65 && Math.max(...first) > 135, Math.min(...first) + ' to ' + Math.max(...first))
  const mean = first.reduce((a, b) => a + b) / first.length
  assert.ok(Math.abs(mean - 100) < 4, 'averaging ' + mean)
})

test('the spec says the sum the engine does', () => {
  const by = (seed, pid, tally, k) => createHash('sha256').update([seed, 'drop', pid, tally, k].join('|')).digest().readUInt16BE(0) % 32768 - 16384
  const pid = who(7), q = 2048, own = []
  for (let k = 1; k <= 40; k++) own.push(Math.ceil((k * 65536 + by('seed', pid, 'dragon:12', 0) + by('seed', pid, 'dragon:12', k)) / q))
  assert.deepEqual(falls(pid, q, own.at(-1), 'dragon:12'), own)
})

test('the moment of the kill decides nothing', () => {
  const fn = src.slice(src.indexOf('function dropShift('), src.indexOf('function roll('))
  assert.doesNotMatch(fn, /beacon|tick/)
  const spill = src.slice(src.indexOf('function spillDrops('), src.indexOf('function fellBeast('))
  assert.match(spill, /dropDue\(s\.genesis\.genesisSeed, pid, tally, p\.slain\[tally\], d\.chance\)/)
  assert.doesNotMatch(spill, /roll/)
})
