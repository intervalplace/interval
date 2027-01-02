// EVERY SPOT ANYBODY WORKS CAN BE STOOD BESIDE.
//
// A deed is done square to a thing and never across a corner, so a shoal one
// tile out from the shore looks like the others and can never be fished. Three
// of the four gibbet shoals were like that, two of the four deep-fish spots, an
// ironbark and one plot of its grove. The founding's own sweep had passed them
// because they were laid after it ran. This asks the finished island.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'
import { QUAYS } from '../worldgen-country-v7.mjs'

const _w = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('spots', 'a'.repeat(64), 0), w = WG.buildWorld(g)
console.warn = _w

const WORKED = new Set(['tree', 'oak-tree', 'ironbark-tree', 'heartwood-tree', 'gallows-oak', 'rock',
  'iron-rock', 'coal-rock', 'gold-rock', 'quick-rock', 'mother-lode', 'brimstone-vent', 'fishing-spot',
  'eel-spot', 'deep-fish-spot', 'gibbet-shoal', 'muck-heap', 'salt-pan', 'grove-plot'])
const WALKED_OVER = new Set(['brewpot', 'watchfire', 'fire'])

test('every spot on the island can be stood beside', () => {
  const nodes = Object.entries(w.nodes)
  const solid = new Set(nodes.filter(([, n]) => !WALKED_OVER.has(n.type)).map(([, n]) => n.x + ',' + n.y))
  const open = (x, y) => x >= 0 && y >= 0 && x < g.worldW && y < g.worldH
    && !E.terrainBlocked(g, x, y) && !solid.has(x + ',' + y)
  // from the spawn, and from the landing on Whiting Isle, which is a boat away
  const landing = w.nodes['whiting-sign']
  const from = [WG.spawnDry(g)]
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++)
    if (open(landing.x + dx, landing.y + dy)) from.push({ x: landing.x + dx, y: landing.y + dy })
  const seen = new Set(from.map((q) => q.x + ',' + q.y)), q = from.map((p) => [p.x, p.y])
  while (q.length) {
    const [x, y] = q.pop()
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const k = (x + dx) + ',' + (y + dy)
      if (!seen.has(k) && open(x + dx, y + dy)) { seen.add(k); q.push([x + dx, y + dy]) }
    }
  }
  const spots = nodes.filter(([, n]) => WORKED.has(n.type))
  assert.ok(spots.length > 90, `only ${spots.length} spots were found to ask about`)
  const shut = spots.filter(([, n]) => ![[1, 0], [-1, 0], [0, 1], [0, -1]]
    .some(([dx, dy]) => seen.has((n.x + dx) + ',' + (n.y + dy))))
  assert.deepEqual(shut.map(([id, n]) => `${id} (${n.type}) at ${n.x},${n.y}`), [])
  const count = (t) => spots.filter(([, n]) => n.type === t).length
  assert.deepEqual([count('gibbet-shoal'), count('deep-fish-spot'), count('ironbark-tree')], [4, 4, 6])
})

test('no spot anybody works stands on a deck, and the quays can be walked from the shore', () => {
  const quays = WG.quayTilesOf(g), deck = (x, y) => quays.has(x + ',' + y) || WG.onBridge(g, x, y)
  const nodes = Object.entries(w.nodes)
  assert.deepEqual(nodes.filter(([, n]) => WORKED.has(n.type) && deck(n.x, n.y))
    .map(([id, n]) => `${id} at ${n.x},${n.y}`), [])
  const port = nodes.filter(([, n]) => n.type === 'fishing-spot' && Math.abs(n.x - 476) + Math.abs(n.y - 253) < 20)
  assert.equal(port.length, 8, 'Eastmere keeps its eight')
  // every tile of every quay, a step at a time from its first
  const solid = new Set(nodes.map(([, n]) => n.x + ',' + n.y))
  for (const q of QUAYS) {
    const [x0, y0] = q.path[0], seen = new Set([x0 + ',' + y0]), go = [[x0, y0]]
    assert.ok(!E.terrainBlocked(g, x0, y0) && !solid.has(x0 + ',' + y0), q.name + ' starts on open ground')
    while (go.length) {
      const [x, y] = go.pop()
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const k = (x + dx) + ',' + (y + dy)
        if (!seen.has(k) && WG.onBridge(g, x + dx, y + dy) && !solid.has(k)) { seen.add(k); go.push([x + dx, y + dy]) }
      }
    }
    for (const [x, y] of q.path) assert.ok(seen.has(x + ',' + y), `${q.name} cannot be walked to ${x},${y}`)
    // one end or the other steps off onto the shore
    assert.ok([q.path[0], q.path.at(-1)].some(([ex, ey]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) =>
      !WG.onBridge(g, ex + dx, ey + dy) && !E.terrainBlocked(g, ex + dx, ey + dy)
      && !solid.has((ex + dx) + ',' + (ey + dy)))), q.name + ' has no way on from the land')
  }
})
