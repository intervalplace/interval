// remap-v7.mjs: move Tallyholm's hand-placed tables from the 896 by 512 island
// they were drawn on onto the half-size island (V7_W by V7_H).
//
//   node remap-v7.mjs            rewrite the tables in place, from FROM_REV
//
// Run once, when the island shrank. It reads every table as it stood at
// FROM_REV, so running it again gives the same files rather than shrinking
// them twice. Kept because "how did these numbers get here" deserves an
// answer that is not "somebody typed them".
//
// THE RULE. A thing inside a town, or within a few tiles of one, moves WITH
// that town: a resident stays in the same cottage, a lane leaves the same
// gate. A thing out in the country moves with the land, scaled toward the
// corner the way the terrain itself is. Between the two the move is blended,
// so nothing tears at the edge of a town. A cluster (a seam of rocks, a
// bridge's planks, a quay) moves as one piece, so it keeps its shape.
//
// The towns seat themselves against the terrain, and the terrain includes the
// waters this rewrites, so the new seats are asked for again after every
// rewrite until they stop moving.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const HERE = fileURLToPath(new URL('.', import.meta.url))
const FROM_REV = 'b32fbc1'          // the last commit with the 896 by 512 tables
const OW = 896, OH = 512, NW = 634, NH = 362
const SX = NW / OW, SY = NH / OH

const orig = (f) => execFileSync('git', ['show', FROM_REV + ':' + f], { cwd: HERE, encoding: 'utf8' })

// where the towns stood on the old island, as settlementsOf seated them
const OLD_TOWNS = {
  anchor: [466, 265, 52, 36], millbrook: [473, 199, 52, 36], oxenford: [344, 296, 36, 29],
  thornbury: [529, 219, 34, 30], hollybarrow: [352, 204, 36, 24], greenhollow: [376, 61, 32, 22],
  cragfoot: [772, 231, 28, 32], eastmere: [654, 379, 38, 24], fenmarch: [458, 419, 36, 22],
  norwick: [211, 241, 34, 24], eelmarsh: [419, 430, 17, 14], oxenlea: [305, 270, 17, 16],
  watersmeet: [446, 325, 17, 17], kingswood: [606, 74, 17, 16], bleakfell: [340, 133, 14, 14],
}

const RIGID = 4, BLEND = 16
let NEW_TOWNS = null

function nearestTown(x, y) {
  let best = null, bd = Infinity
  for (const [tag, [tx, ty, w, h]] of Object.entries(OLD_TOWNS)) {
    const x0 = tx - (w >> 1), x1 = tx + (w >> 1), y0 = ty - (h >> 1), y1 = ty + (h >> 1)
    const d = Math.max(0, x0 - x, x - x1, y0 - y, y - y1)
    if (d < bd) { bd = d; best = tag }
  }
  return { tag: best, d: bd }
}
// the move for one point, unrounded
function warpF(x, y) {
  const sx = x * SX, sy = y * SY
  const { tag, d } = nearestTown(x, y)
  const o = OLD_TOWNS[tag], n = NEW_TOWNS[tag] ?? [Math.round(o[0] * SX), Math.round(o[1] * SY)]
  const rx = x + (n[0] - o[0]), ry = y + (n[1] - o[1])
  const w = Math.min(1, Math.max(0, (d - RIGID) / BLEND))
  return [rx * (1 - w) + sx * w, ry * (1 - w) + sy * w]
}
// A COUNTRY THING DOES NOT STAND IN A TOWN. A town keeps its drawn size on a
// smaller island, so the open ground round it moved closer, and a wolf camp
// or a scene that was beside a town on the old island came out under its
// walls. Anything that did not move WITH a town is pushed out past the walls
// of any town it landed in, straight away from that town's middle.
const SHOVE = 3
function shove(x, y, reach = 0, own = null) {
  if (!NEW_TOWNS) return [x, y]
  const m = SHOVE + reach
  const rects = Object.entries(NEW_TOWNS).filter(([tag]) => tag !== own).map(([, [tx, ty, w, h]]) =>
    [tx - (w >> 1) - m, tx + (w >> 1) + m, ty - (h >> 1) - m, ty + (h >> 1) + m])
  const inAny = (px, py) => rects.some(([x0, x1, y0, y1]) => px >= x0 && px <= x1 && py >= y0 && py <= y1)
  if (!inAny(x, y)) return [x, y]
  // the nearest tile clear of every town, searched outward in rings
  for (let r = 1; r < 80; r++)
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue
      if (!inAny(x + dx, y + dy)) return [clampX(x + dx), clampY(y + dy)]
    }
  return [x, y]
}
// the town a point moves with, if it moves with one at all
const owner = (x, y) => { const { tag, d } = nearestTown(x, y); return d <= RIGID ? tag : null }
const clampX = (x) => Math.min(NW - 3, Math.max(2, x)), clampY = (y) => Math.min(NH - 3, Math.max(2, y))
const warpRaw = (x, y) => { const [a, b] = warpF(x, y); return [clampX(Math.round(a)), clampY(Math.round(b))] }
const warp = (x, y, reach = 0) => { const [a, b] = warpRaw(x, y); return shove(a, b, reach, owner(x, y)) }
// the water is terrain, and moves with the land alone. Carried with a town, a
// mere beside it landed exactly where the town wanted to sit, the town moved
// off, the mere followed it, and the seats never settled.
const land = (x, y) => [clampX(Math.round(x * SX)), clampY(Math.round(y * SY))]

// a set of points that move as one piece: each touching group by its middle
function warpClusters(pts, reach = 2, by = warpF) {
  const parent = pts.map((_, i) => i)
  const find = (i) => parent[i] === i ? i : (parent[i] = find(parent[i]))
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++)
    if (Math.max(Math.abs(pts[i][0] - pts[j][0]), Math.abs(pts[i][1] - pts[j][1])) <= reach) parent[find(i)] = find(j)
  const groups = new Map()
  pts.forEach((p, i) => { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i) })
  const out = new Array(pts.length)
  for (const ids of groups.values()) {
    const cx = ids.reduce((a, i) => a + pts[i][0], 0) / ids.length
    const cy = ids.reduce((a, i) => a + pts[i][1], 0) / ids.length
    const [nx0, ny0] = by(cx, cy)
    const reach = Math.max(...ids.map((i) => Math.max(Math.abs(pts[i][0] - cx), Math.abs(pts[i][1] - cy))))
    const [nx, ny] = by === warpF ? shove(Math.round(nx0), Math.round(ny0), Math.ceil(reach), owner(Math.round(cx), Math.round(cy))) : [nx0, ny0]
    const dx = Math.round(nx - cx), dy = Math.round(ny - cy)
    for (const i of ids) out[i] = [clampX(pts[i][0] + dx), clampY(pts[i][1] + dy)]
  }
  return out
}

// a walked path: rejoin it tile to tile after its corners moved
function walk(vs) {
  const out = []
  for (let i = 0; i < vs.length; i++) {
    if (i === 0) { out.push(vs[0]); continue }
    let [x, y] = out[out.length - 1]; const [tx, ty] = vs[i]
    while (x !== tx || y !== ty) {
      if (Math.abs(tx - x) >= Math.abs(ty - y)) x += Math.sign(tx - x)
      else y += Math.sign(ty - y)
      out.push([x, y])
    }
  }
  return out
}
// a lane: its first tile moves with the holding, its last with the land, and
// the tiles between share the move in proportion
function warpLane(lane, hx, hy) {
  const [hnx, hny] = warp(hx, hy, 4)
  const d0 = [hnx - hx, hny - hy]
  const last = lane[lane.length - 1], [lx, ly] = warpF(last[0], last[1])
  const d1 = [lx - last[0], ly - last[1]]
  const n = lane.length
  const vs = lane.map(([x, y], i) => {
    const t = n === 1 ? 0 : i / (n - 1)
    return [clampX(Math.round(x + d0[0] * (1 - t) + d1[0] * t)), clampY(Math.round(y + d0[1] * (1 - t) + d1[1] * t))]
  })
  return walk(vs)
}

// the text of one `export const NAME` up to the next top-level declaration
function span(text, name) {
  const m0 = text.match(new RegExp('\\n(export )?const ' + name + ' ='))
  if (!m0) throw new Error('no ' + name)
  const a = m0.index + 1
  const rest = text.slice(a + 1)
  const m = rest.search(/\n(export )?const [A-Za-z_]/)
  return [a, m < 0 ? text.length : a + 1 + m]
}
function inSpan(text, name, fn) {
  const [a, b] = span(text, name)
  return text.slice(0, a) + fn(text.slice(a, b)) + text.slice(b)
}
const PAIR = /\[(\d+),\s*(\d+)\]/g
const pairsIn = (s) => [...s.matchAll(PAIR)].map((m) => [+m[1], +m[2]])
// every `path: [ ... ]` in a span, however it is laid out over lines
function paths(s, fn) {
  let out = '', i = 0
  for (;;) {
    const a = s.indexOf('path: [', i)
    if (a < 0) return out + s.slice(i)
    let d = 0, b = a + 6
    for (; b < s.length; b++) { if (s[b] === '[') d++; else if (s[b] === ']' && --d === 0) break }
    out += s.slice(i, a) + 'path: ' + fmtPath(fn(pairsIn(s.slice(a, b + 1))))
    i = b + 1
  }
}
const fmtPath = (p) => '[' + p.map(([x, y]) => '[' + x + ',' + y + ']').join(',') + ']'

function rewrite() {
  const files = {}

  // CAMPS: a middle that moves with the land, and a spread that shrinks a little
  files['worldgen-camps-v7.mjs'] = inSpan(orig('worldgen-camps-v7.mjs'), 'CAMPS', (s) =>
    s.replace(/x: (\d+), y: (\d+), n: (\d+), r: (\d+)/g, (_, x, y, n, r) => {
      const [nx, ny] = warp(+x, +y, Math.round(+r * 0.8))
      return 'x: ' + nx + ', y: ' + ny + ', n: ' + n + ', r: ' + Math.max(1, Math.round(+r * 0.8))
    }))

  // SEAMS: clusters of rocks, each keeping its shape
  { const t = orig('worldgen-seams-v7.mjs')
    files['worldgen-seams-v7.mjs'] = inSpan(t, 'SEAMS', (s) => {
      const re = /x: (\d+), y: (\d+)/g
      const pts = [...s.matchAll(re)].map((m) => [+m[1], +m[2]])
      const to = warpClusters(pts); let i = 0
      return s.replace(re, () => { const [x, y] = to[i++]; return 'x: ' + x + ', y: ' + y })
    }) }

  // RESIDENTS and SCENE_SEATS: points
  const points = (f, name, reach) => inSpan(orig(f), name, (s) =>
    s.replace(/x: (\d+), y: (\d+)/g, (_, x, y) => { const [a, b] = warp(+x, +y, reach); return 'x: ' + a + ', y: ' + b }))
  files['worldgen-residents-v7.mjs'] = points('worldgen-residents-v7.mjs', 'RESIDENTS', 0)
  files['worldgen-scenes-v7.mjs'] = points('worldgen-scenes-v7.mjs', 'SCENE_SEATS', 3)

  // the Moorgrave is the one place with a written seat
  files['worldgen-places-v7.mjs'] = orig('worldgen-places-v7.mjs').replace(/at: \{ x: (\d+), y: (\d+) \}/g,
    (_, x, y) => { const [a, b] = warp(+x, +y); return 'at: { x: ' + a + ', y: ' + b + ' }' })

  // HOLDINGS: the farmhouse as a point, its lane walked again
  files['worldgen-holdings-v7.mjs'] = inSpan(orig('worldgen-holdings-v7.mjs'), 'HOLDING_SEATS', (s) =>
    s.replace(/x: (\d+), y: (\d+), lane: (\[\[[^\n]*?\]\])/g, (_, x, y, lane) => {
      const [a, b] = warp(+x, +y, 4)
      return 'x: ' + a + ', y: ' + b + ', lane: ' + fmtPath(warpLane(pairsIn(lane), +x, +y))
    }))

  // WATER: meres move with the land and shrink with it; the becks bend with
  // it; the planks over them keep their shape
  { let t = orig('worldgen-water-v7.mjs')
    t = inSpan(t, 'WATERS', (s) => s.replace(/x: (\d+), y: (\d+), rx: (\d+), ry: (\d+)/g, (_, x, y, rx, ry) => {
      const [a, b] = land(+x, +y)
      const k = (r) => (+r <= 4 ? +r : Math.max(4, Math.round(+r * 0.75)))
      return 'x: ' + a + ', y: ' + b + ', rx: ' + k(rx) + ', ry: ' + k(ry)
    }))
    t = inSpan(t, 'BECKS', (s) => paths(s, (p) =>
      p.map(([x, y]) => land(x, y)).filter((q, i, a) => i === 0 || q[0] !== a[i - 1][0] || q[1] !== a[i - 1][1])))
    t = inSpan(t, 'BECK_PLANKS', (s) => { const pts = pairsIn(s), to = warpClusters(pts, 2, (x, y) => [x * SX, y * SY]); let i = 0
      return s.replace(PAIR, () => { const [x, y] = to[i++]; return '[' + x + ',' + y + ']' }) })
    files['worldgen-water-v7.mjs'] = t }

  // THE COUNTRY: works as points, quays as one piece each, tracks bent
  { let t = orig('worldgen-country-v7.mjs')
    t = inSpan(t, 'COUNTRY_SEATS', (s) => s.replace(/x: (\d+), y: (\d+)/g, (_, x, y) => { const [a, b] = warp(+x, +y, 4); return 'x: ' + a + ', y: ' + b }))
    t = inSpan(t, 'QUAYS', (s) => paths(s, (p) => warpClusters(p, 99)))
    const bend = (s) => s.replace(PAIR, (_, x, y) => { const [a, b] = warp(+x, +y); return '[' + a + ',' + b + ']' })
    t = inSpan(t, 'TRACKS', bend)
    t = inSpan(t, 'DROVE', bend)
    files['worldgen-country-v7.mjs'] = t }

  // AND IN THE GENERATOR ITSELF: the locales' reach, the lock-up furniture in
  // Millbrook, and the span over the beck
  { let t = fs.readFileSync(HERE + 'worldgen-expanse7.mjs', 'utf8')
    const o = orig('worldgen-expanse7.mjs')
    const swap = (from, to) => { const [a, b] = span(o, from), [c, d] = span(t, from); t = t.slice(0, c) + to(o.slice(a, b)) + t.slice(d) }
    swap('LOCALES', (s) => s.replace(/rx: (\d+), ry: (\d+)/g, (_, rx, ry) =>
      'rx: ' + Math.max(4, Math.round(+rx * SX)) + ', ry: ' + Math.max(4, Math.round(+ry * SY))))
    // the span stands IN the Drowning Beck, at a narrows with dry ground to
    // its west: so it goes where the beck went, onto the nearest tile of it
    // that has its near bank where the old one had
    { const W = files['worldgen-water-v7.mjs']
      const beck = new Set()
      { const [a, b] = span(W, 'BECKS'); paths(W.slice(a, b), (p) => { for (const [x, y] of walk(p)) beck.add(x + ',' + y); return p }) }
      swap('SPAN_SITES', (s) => s.replace(/x: (\d+), y: (\d+)/g, (_, x, y) => {
        const [lx, ly] = land(+x, +y)
        let best = [lx, ly], bd = Infinity
        for (const k of beck) { const [bx, by] = k.split(',').map(Number)
          if (beck.has((bx - 1) + ',' + by) || beck.has((bx + 1) + ',' + by)) continue
          const d = Math.max(Math.abs(bx - lx), Math.abs(by - ly)); if (d < bd) { bd = d; best = [bx, by] } }
        return 'x: ' + best[0] + ', y: ' + best[1] })) }
    // the copses, mires and screes are ground, like the water
    swap('HANDMADE', (s) => s.replace(/x: (\d+), y: (\d+), rx: (\d+), +ry: (\d+)/g, (_, x, y, rx, ry) => {
      const [a, b] = land(+x, +y), k = (r) => Math.max(3, Math.round(+r * 0.8))
      return 'x: ' + a + ', y: ' + b + ', rx: ' + k(rx) + ', ry: ' + k(ry)
    }))
    // the goblin pound, hand-seated beside the Oxenford road
    { const pm = /const seat = \{ x: (\d+), y: (\d+) \}\n    let gp = 0/
      const [, x, y] = o.match(pm); const [a, b] = warp(+x, +y)
      t = t.replace(pm, 'const seat = { x: ' + a + ', y: ' + b + ' }\n    let gp = 0') }
    const lock = /const LOCKUPS = \[[\s\S]*?\n      \]/
    const ol = o.match(lock)[0]
    t = t.replace(lock, ol.replace(/\[(\d+), (\d+), '/g, (_, x, y) => { const [a, b] = warp(+x, +y); return '[' + a + ', ' + b + ", '" }))
    files['worldgen-expanse7.mjs'] = t }

  for (const [f, s] of Object.entries(files)) fs.writeFileSync(HERE + f, s)
}

function seats() {
  const out = execFileSync(process.execPath, ['-e', `
    import('${HERE}engine.js').then(async ({ default: E }) => {
      const WG = await import('${HERE}worldgen-expanse7.mjs')
      const g = E.makeGenesis(WG.TALLYHOLM_SEED, 'a'.repeat(64), 0, ${NW}, ${NH})
      g.worldGenerator = 'interval-expanse-v7'
      const o = {}; for (const t of WG.settlementsOf(g)) o[t.tag] = [t.x, t.y, t.w, t.h]
      console.log('SEATS' + JSON.stringify(o))
    })`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  return JSON.parse(out.split('SEATS')[1])
}

NEW_TOWNS = {}
for (let round = 1; round <= 6; round++) {
  rewrite()
  const got = seats()
  const moved = Object.keys(got).filter((k) => !NEW_TOWNS[k] || NEW_TOWNS[k][0] !== got[k][0] || NEW_TOWNS[k][1] !== got[k][1])
  console.log('round ' + round + ': ' + (moved.length ? 'moved ' + moved.join(' ') : 'the towns stood still'))
  NEW_TOWNS = got
  if (!moved.length) break
}
for (const [k, v] of Object.entries(NEW_TOWNS)) console.log('  ' + k.padEnd(12) + ' ' + OLD_TOWNS[k].slice(0, 2).join(',') + ' -> ' + v.slice(0, 2).join(','))

// AND THEN THE BUILD HAS THE LAST WORD. Arithmetic cannot know where the roads
// will be routed, so a few seams and scenes came out on a road or half in a
// mere, and the builder stepped each one aside to clear ground. Those settled
// spots are written back, so the tables say where things actually stand and
// the step-aside is a safety net rather than the placer.
{
  const out = execFileSync(process.execPath, ['-e', `
    Promise.all([import('${HERE}worldgen-expanse7.mjs'), import('${HERE}worldgen-scenes-v7.mjs')]).then(([WG, SC]) => {
      const g = WG.makeExpanse7Genesis('remap', 'a'.repeat(64), 0)
      const w = WG.buildWorld(g)
      const seams = {}, scenes = {}
      for (const [id, n] of Object.entries(w.nodes)) {
        let m = id.match(/^seam-(\\d+)$/); if (m) seams[m[1]] = [n.x, n.y]
        m = id.match(/^scene-(\\d+)-(.+)-(\\d+)-(\\d+)$/)
        if (m && !scenes[m[1]]) { const sc = SC.SCENES.find((q) => q.tag === m[2])
          scenes[m[1]] = [n.x - +m[3] + (sc.rows[0].length >> 1), n.y - +m[4] + (sc.rows.length >> 1)] }
      }
      console.log('SETTLED' + JSON.stringify({ seams, scenes }))
    })`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 })
  const { seams, scenes } = JSON.parse(out.split('SETTLED')[1])
  const settle = (f, name, at) => {
    const t = fs.readFileSync(HERE + f, 'utf8')
    let i = 0, moved = 0
    fs.writeFileSync(HERE + f, inSpan(t, name, (s) => s.replace(/x: (\d+), y: (\d+)/g, (m0, x, y) => {
      const p = at[i++]; if (!p || (p[0] === +x && p[1] === +y)) return m0
      moved++; return 'x: ' + p[0] + ', y: ' + p[1]
    })))
    console.log('settled ' + moved + ' ' + name.toLowerCase().replace('_', ' '))
  }
  settle('worldgen-seams-v7.mjs', 'SEAMS', seams)
  settle('worldgen-scenes-v7.mjs', 'SCENE_SEATS', scenes)
}

// AND THE FIELDS. They are drawn as offsets from their own town, so they moved
// with it, but the towns sit closer together now and some furlongs came out
// over a neighbour's walls or across a road. Each block that no longer lies on
// ground that takes it (the test's own rule in test/fields.test.mjs: clear of
// every town by two, off the water and the roads, three quarters of it at
// least) is moved to the nearest offset where all of it does, and no block
// takes ground another block already has.
{
  const out = execFileSync(process.execPath, ['-e', `
    Promise.all([import('${HERE}worldgen-expanse7.mjs'), import('data:text/javascript,' + encodeURIComponent(${JSON.stringify(orig('worldgen-fields-v7.mjs'))}))]).then(([WG, F]) => {
      const g = { genesisSeed: WG.TALLYHOLM_SEED, worldW: WG.V7_W, worldH: WG.V7_H, worldGenerator: 'interval-expanse-v7' }
      const ss = WG.settlementsOf(g), rects = ss.map(WG.rectOf), roads = WG.roadTilesOf(g)
      const inTown = (x, y) => rects.some((r) => x >= r.x0 - 2 && x <= r.x1 + 2 && y >= r.y0 - 2 && y <= r.y1 + 2)
      const claimed = new Set(), moved = {}
      const tiles = (s, blk, dx, dy) => { const t = []
        for (let ry = 0; ry < blk.rows.length; ry++) for (let rx = 0; rx < blk.rows[ry].length; rx++) {
          const ch = blk.rows[ry][rx]; if (ch === '~' || ch === ' ' || ch === '.' || ch === 'g') continue
          t.push([s.x + dx + rx, s.y + dy + ry]) }
        return t }
      const score = (t) => t.filter(([x, y]) => !inTown(x, y) && !WG.isWater(g, x, y) && !roads.has(x + ',' + y) && !claimed.has(x + ',' + y)).length / t.length
      for (const s of ss) {
        const blocks = F.FIELDS_V7[s.tag] || []
        moved[s.tag] = blocks.map((blk) => {
          let best = [blk.dx, blk.dy], bs = score(tiles(s, blk, blk.dx, blk.dy))
          for (let r = 1; r <= 30 && bs < 0.95; r++)
            for (let oy = -r; oy <= r; oy++) for (let ox = -r; ox <= r; ox++) {
              if (Math.max(Math.abs(ox), Math.abs(oy)) !== r) continue
              const sc = score(tiles(s, blk, blk.dx + ox, blk.dy + oy))
              if (sc > bs + 0.05) { bs = sc; best = [blk.dx + ox, blk.dy + oy] }
            }
          for (const [x, y] of tiles(s, blk, best[0], best[1])) claimed.add(x + ',' + y)
          return best
        })
      }
      console.log('FITTED' + JSON.stringify(moved))
    })`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 })
  const fitted = JSON.parse(out.split('FITTED')[1])
  let t = orig('worldgen-fields-v7.mjs'), n = 0
  for (const [tag, list] of Object.entries(fitted)) {
    const a = t.indexOf('\n  ' + tag + ': ['); if (a < 0) continue
    const b = t.indexOf('\n  ],', a)
    let i = 0
    const blk = t.slice(a, b).replace(/\{ dx: (-?\d+), dy: (-?\d+), rows:/g, (m0, dx, dy) => {
      const p = list[i++]; if (!p || (p[0] === +dx && p[1] === +dy)) return m0
      n++; return '{ dx: ' + p[0] + ', dy: ' + p[1] + ', rows:'
    })
    t = t.slice(0, a) + blk + t.slice(b)
  }
  fs.writeFileSync(HERE + 'worldgen-fields-v7.mjs', t)
  console.log('moved ' + n + ' field blocks')
}
