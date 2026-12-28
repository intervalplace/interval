// A hood is a key and a tick, and a player is told whose it was instead.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const src = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const at = src.indexOf('const say1 = (w) =>')
const say1 = new Function('givenNameOrName', src.slice(at, src.indexOf('\n}', at) + 2) + '; return say1')(() => 'bramble')

test('a hood and a fall stone are said by whose they were', () => {
  const key = 'a1'.repeat(32)
  assert.equal(say1('hood:' + key + ':300'), 'hood of bramble')
  assert.equal(say1('fallstone:' + key + ':300'), 'fall stone of bramble')
  assert.equal(say1('iron-sword'), 'iron sword')
  assert.equal(say1(undefined), '')
})

test('nothing in the window writes an item name but the one that knows them', () => {
  assert.equal([...src.matchAll(/replace\(\/-\/g, ?' '\)/g)].length, 1, 'say1 is where a name is made plain')
})

test('a hood is drawn on whoever wears it, and neither it nor a stone is a helm', () => {
  const a = src.indexOf('const isHoodWorn ='), b = src.indexOf('const EQUIP_SLOT_OF =')
  const [hood, helm] = new Function('isFallStoneId', src.slice(a, b) + '; return [isHoodWorn, isHelmWorn]')((v) => String(v).startsWith('fallstone:'))
  const on = (item) => ({ hooded: 300, equipment: { head: item && { item } } })
  assert.deepEqual(['hood:a:1', 'fallstone:a:1', 'iron-helm', null].map((i) => hood(on(i))), [true, false, false, false])
  assert.deepEqual(['hood:a:1', 'fallstone:a:1', 'iron-helm', null].map((i) => helm(on(i))), [false, false, true, false])
})

test('no thing the world can stand up is called lm anything', async () => {
  const { default: E } = await import('../engine.js')
  assert.equal(say1('old-oak-lm'), 'old oak')
  for (const k of [...E.LANDMARK_KINDS, ...E.NODE_TYPES]) assert.doesNotMatch(say1(k), /\blm\b/, k)
})
