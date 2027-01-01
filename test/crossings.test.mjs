// EVERY NAMED CROSSING CAN BE WALKED, BANK TO BANK.
//
// A farmhouse was seated on the north end of the Oxenford and its walls closed
// it: you could walk out from the south bank and stand on the deck, and that was
// as far as it went. The deck was right and the house was right, and nothing had
// ever tried to cross. So this does, in the finished world, with the engine's own
// answer to each step.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'

const _w = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('crossings', 'a'.repeat(64), 0), W = WG.buildWorld(g)
console.warn = _w
const BEYOND = 5                  // how far past the last board counts as ashore

test('every crossing can be walked from bank to bank', () => {
  const who = E.generateIdentity(), worldId = E.worldId(g)
  const shut = []
  for (const b of WG.bridgesOf(g)) {
    const s = { ...W, mobs: {}, players: {}, ground: {},
      nodes: Object.fromEntries(Object.entries(W.nodes).filter(([, n]) => Math.abs(n.x - b.x) < 40 && Math.abs(n.y - b.y) < 40)) }
    E.addPlayer(s, who.playerId, b.x, b.y)
    const p = s.players[who.playerId]
    p.paidUntil = s.tick + 1000                              // a toll is a price, not a wall
    const [ax, ay] = b.tag === 'brm' ? [0, 1] : [1, 0]        // the way the deck runs
    const end = (d) => { let n = 0; while (WG.onBridge(g, b.x + ax * d * (n + 1), b.y + ay * d * (n + 1))) n++; return n }
    const far = { [-1]: end(-1) + BEYOND, 1: end(1) + BEYOND }, got = {}
    const seen = new Set([b.x + ',' + b.y]), todo = [[b.x, b.y]]
    // kept to the crossing itself, so that the next bridge along cannot answer for it
    while (todo.length && !(got[-1] && got[1])) {
      const [x, y] = todo.shift()
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, along = (nx - b.x) * ax + (ny - b.y) * ay, off = (nx - b.x) * ay + (ny - b.y) * ax
        if (seen.has(nx + ',' + ny) || Math.abs(off) > 6) continue
        p.x = x; p.y = y
        const to = E.nextState(s, [E.signInput({ worldId, playerId: who.playerId, tick: s.tick, type: 'move', dx, dy }, who.privateKey)]).players[who.playerId]
        if (to.x !== nx || to.y !== ny) continue
        seen.add(nx + ',' + ny); todo.push([nx, ny])
        if (along <= -far[-1]) got[-1] = true
        if (along >= far[1]) got[1] = true
      }
    }
    for (const d of [-1, 1]) if (!got[d]) shut.push(b.name + (ay ? (d < 0 ? ' north' : ' south') : (d < 0 ? ' west' : ' east')))
  }
  assert.deepEqual(shut, [], 'no way ashore: ' + shut.join(', '))
})

test('no farm is seated on a crossing', () => {
  const on = []
  for (const h of WG.holdingsOf(g)) for (let y = h.y0; y < h.y0 + h.h; y++) for (let x = h.x0; x < h.x0 + h.w; x++)
    if (WG.onBridge(g, x, y)) on.push(h.name + ' at ' + x + ',' + y)
  assert.deepEqual(on, [])
})
