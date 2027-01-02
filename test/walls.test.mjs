// EVERY WALL IS WHOLE, AND NOTHING IS SHUT IN BEHIND ONE.
//
// A sweep of the island found houses with a corner missing, hedges that did not
// meet, and roads laid through front rooms. They were drawn that way, or laid
// that way, and nothing looked. Closing them then shut up five places and an
// ironbark stand that had only ever been reached through the gaps. So both
// halves are asked here, of the one world.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import E from '../engine.js'
import * as WG from '../worldgen-expanse7.mjs'
import { COUNTRY_SEATS, COUNTRY_WORKS } from '../worldgen-country-v7.mjs'
import { FIELDS_V7 } from '../worldgen-fields-v7.mjs'
import { PLANS5_V6, PLAN_ROOMS } from '../worldgen-shire-v6.mjs'
import { VILLAGE_PLANS, VILLAGE_ROOMS } from '../worldgen-villages-v7.mjs'

const _warn = console.warn; console.warn = () => {}
const g = WG.makeExpanse7Genesis('expanse7', 'a'.repeat(64), 0)
const nodes = WG.buildWorld(g).nodes
console.warn = _warn
const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const k = (x, y) => x + ',' + y
const at = new Map(Object.entries(nodes).map(([id, n]) => [k(n.x, n.y), { id, ...n }]))
const PLANS = { ...PLANS5_V6, ...VILLAGE_PLANS }
const ROOMS = { ...PLAN_ROOMS, ...VILLAGE_ROOMS }
const BARRIER = new Set(['wall', 'palisade', 'fence', 'railing', 'hedge'])
const WALKS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]

test('every wall, fence and hedge that was drawn is standing', () => {
  const drawn = []
  for (const h of WG.holdingsOf(g)) drawn.push([h.id + '-', h.rows, h.x0, h.y0])
  COUNTRY_SEATS.forEach((s, i) => {
    const r = COUNTRY_WORKS[s.kind]
    drawn.push(['work-' + i + '-', r, s.x - (r[0].length >> 1), s.y - (r.length >> 1)])
  })
  for (const s of WG.settlementsOf(g)) {
    for (const b of FIELDS_V7[s.tag] ?? []) drawn.push(['field-' + s.tag + '-', b.rows, s.x + b.dx, s.y + b.dy])
    const r = PLANS[s.tag]
    if (r) drawn.push(['plan-' + s.tag + '-', r, s.x - (r[0].length >> 1), s.y - (r.length >> 1)])
  }
  for (const p of WG.placeSeatsOf(g)) drawn.push(['place-' + p.tag + '-', p.rows, p.x0, p.y0])
  const gone = []
  for (const [pre, rows, x0, y0] of drawn) rows.forEach((r, ry) => [...r].forEach((c, rx) => {
    if ('#%"^fR'.includes(c) && !at.get(k(x0 + rx, y0 + ry))?.id.startsWith(pre)) gone.push(pre + k(x0 + rx, y0 + ry))
  }))
  assert.deepEqual(gone, [])
})

test('no wall is open at a corner, but for what is a ruin', () => {
  // two pieces that touch only at their corners are a hole to look at
  const open = []
  for (const q of at.values()) if (BARRIER.has(q.type)) for (const d of [1, -1]) {
    const o = at.get(k(q.x + d, q.y + 1))
    const shut = (x, y) => BARRIER.has(at.get(k(x, y))?.type)
    const same = o && o.id.split('-').slice(0, 2).join() === q.id.split('-').slice(0, 2).join()
    if (same && BARRIER.has(o.type) && !shut(q.x + d, q.y) && !shut(q.x, q.y + 1)) open.push(q.id)
  }
  const ruin = /^(place-(boneyard|deadreach|cragscar)-|brand)/
  // the two beside Kingswood's pair of houses are each a whole house's corner
  assert.deepEqual(open.filter((id) => !ruin.test(id) && !/^plan-kingswood-/.test(id)), [])
  assert.ok(open.filter((id) => /^plan-kingswood-/.test(id)).length <= 1)
})

test('a room has walls all round it, every corner shut, and a door', () => {
  const bad = []
  for (const [tag, rooms] of Object.entries(ROOMS)) for (const [x, y, w, h] of rooms) {
    let gaps = 0, joined = false
    for (let j = y - 1; j <= y + h; j++) for (let i = x - 1; i <= x + w; i++) {
      const ex = i < x || i >= x + w, ey = j < y || j >= y + h
      if ((!ex && !ey) || '#%'.includes(PLANS[tag][j]?.[i] ?? ' ')) continue
      if (rooms.some(([a, b, c, d]) => i >= a && i < a + c && j >= b && j < b + d)) { joined = true; continue }
      gaps += ex && ey ? 100 : 1
    }
    if ((gaps < 1 && !joined) || gaps > 3) bad.push(tag + ' ' + [x, y, w, h])
  }
  assert.deepEqual(bad, [])
})

test('no wall, hedge, fence or ridge stands on a road or a lane', () => {
  const on = Object.entries(nodes).filter(([, n]) => (BARRIER.has(n.type) || n.type === 'plot')
    && (WG.onRoad(g, n.x, n.y) || WG.onLane(g, n.x, n.y))).map(([id]) => id)
  assert.deepEqual(on, [])
})

test('nothing a citizen walks to is shut in', () => {
  const open = (x, y) => x > 0 && y > 0 && x < g.worldW && y < g.worldH && !WG.blockedAt(g, x, y) && !at.has(k(x, y))
  const sp = WG.spawnDry(g)
  const start = WALKS.concat([[0, 0]]).map(([a, b]) => [sp.x + a, sp.y + b]).find(([x, y]) => open(x, y))
  const seen = new Set([k(...start)]), q = [start]
  while (q.length) {
    const [x, y] = q.pop()
    for (const [a, b] of WALKS) if (!seen.has(k(x + a, y + b)) && open(x + a, y + b)) { seen.add(k(x + a, y + b)); q.push([x + a, y + b]) }
  }
  // three islands are reached by their ferries, and the keeper of the Arms
  // serves across the counter
  const ferried = (n) => (n.x < 120 && n.y < 60) || (n.x > 490 && n.y > 255 && n.x < 540) || (n.x > 195 && n.x < 235 && n.y > 300)
  const shut = Object.entries(nodes).filter(([id, n]) => !BARRIER.has(n.type) && !['landmark', 'rockfall'].includes(n.type)
    && id !== 'keeper-millbrook-arms' && !ferried(n)
    && !WALKS.slice(0, 4).some(([a, b]) => seen.has(k(n.x + a, n.y + b)))).map(([id]) => id)
  assert.deepEqual(shut, [])
  assert.equal(Object.keys(nodes).filter((id) => id.startsWith('grove-ironbark-')).length, 8, 'the ironbark has its ring of plots')
})

test('every town and village flies its arms by the road', () => {
  for (const s of WG.settlementsOf(g)) assert.ok(nodes['banner-' + s.tag + '0'], s.tag)
})

test('Anchor is walled all round but for its three gates, and paved', () => {
  const rows = PLANS.anchor, last = rows.length - 1
  const gaps = (line) => line.match(/[^%]+/g) ?? []
  const col = (i) => rows.map((r) => r[i]).join('')
  for (const side of [rows[0], rows[last], col(rows[0].length - 1)]) assert.deepEqual(gaps(side).map((s) => s.length), [2])
  assert.deepEqual(gaps(col(0)), [], 'west of it is the river, and a gate there opens on water')
  const c = WG.settlementsOf(g).find((s) => s.tag === 'anchor')
  const x0 = c.x - (rows[0].length >> 1), y0 = c.y - (rows.length >> 1)
  const dirt = []
  for (let y = y0; y <= y0 + last; y++) for (let x = x0; x < x0 + rows[0].length; x++)
    if (/^(trail|worn|gravel|dirt)$/.test(WG.groundKindAt(g, x, y))) dirt.push(k(x, y))
  assert.deepEqual(dirt, [])
  for (const t of ['midwinter-fire', 'looking-glass']) assert.ok(Object.values(nodes).some((n) => n.type === t
    && n.x > x0 && n.x < x0 + rows[0].length && n.y > y0 && n.y < y0 + last), t + ' stands inside the walls')
})

test('the window draws the towns the world builds', () => {
  const held = (name) => JSON.parse(win.match(new RegExp('^const ' + name + ' = (.*?);?$', 'm'))[1])
  for (const [name, want] of [['PLANS6_W', PLANS], ['PLAN_ROOMS6_W', ROOMS]])
    for (const [tag, v] of Object.entries(held(name))) assert.deepEqual(v, want[tag], name + ' ' + tag)
})

test('the window finds a dew pond and a mill by their ids, and the world names them so', () => {
  const ponds = Object.entries(nodes).filter(([id]) => id.startsWith('dewpond-') && nodes[id].type === 'well')
  assert.ok(ponds.length > 0)
  for (const [, n] of ponds) assert.equal(Object.values(nodes).filter((o) => o.type === 'well'
    && Math.abs(o.x - n.x) <= 2 && Math.abs(o.y - n.y) <= 2).length, 1, 'one pool to a hedge')
  const src = win.slice(win.indexOf('function millFloorAt'), win.indexOf('\n}', win.indexOf('function millFloorAt')) + 2)
  const floorAt = new Function('world', 'GEN', 'let _millFloor = null, _millFor = null\n' + src + '\nreturn millFloorAt')({ nodes, genesis: g }, 'x')
  const mills = Object.entries(nodes).filter(([id]) => /^millhouse-[a-z]+-0-0$/.test(id))
  assert.ok(mills.length > 0)
  for (const [, n] of mills) {
    assert.ok(floorAt(n.x + 2, n.y + 2), 'boards inside')
    assert.ok(!floorAt(n.x, n.y) && !floorAt(n.x + 4, n.y + 2), 'and none under or outside its walls')
  }
})

test('both tiles of a road change what they are laid with in the same place', () => {
  // cobble on one side and trail on the other is a seam nobody would lay. A
  // bridge deck is its own ground and may begin where it likes.
  const uneven = new Set(), kind = (x, y) => WG.isWater(g, x, y) ? null : WG.groundKindAt(g, x, y)
  for (const r of WG.routedPathsOf(g)) r.path.forEach(([x, y], i) => {
    if (![r.path[i - 1], r.path[i + 1]].filter(Boolean).every((q) => q[0] === x)) return
    const a = kind(x, y), b = kind(x + 1, y)
    if (a && b && a !== b && (a === 'cobble' || b === 'cobble') && a !== 'bridge' && b !== 'bridge') uneven.add(k(x, y))
  })
  assert.deepEqual([...uneven], [])
})

test('every ferry is at the water', () => {
  for (const [id, n] of Object.entries(nodes)) if (n.type === 'ferry') {
    let wet = false
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) wet ||= WG.isWater(g, n.x + dx, n.y + dy)
    assert.ok(wet, id + ' is a plank with no water in sight of it')
  }
})
